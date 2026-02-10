import express, { Request, Response } from 'express';
import Stripe from 'stripe';
import * as db from '../../db';
import * as clover from '../../clover-client';
import { syncOrderToEzRentOut } from '../../ezrentout-client';

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: '2023-10-16' }) : null;

export function setupStripeWebhook(app: express.Application): void {
  app.post(
    '/api/webhooks/stripe',
    express.raw({ type: 'application/json' }),
    async (req: Request, res: Response) => {
      if (!stripe || !webhookSecret) {
        return res.status(503).send('Webhook not configured');
      }
      const sig = req.headers['stripe-signature'] as string;
      let event: Stripe.Event;
      try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Unknown';
        console.error('Stripe webhook signature verification failed:', msg);
        return res.status(400).send(`Webhook Error: ${msg}`);
      }

      if (event.type !== 'payment_intent.succeeded') {
        return res.status(200).send();
      }

      const pi = event.data.object as Stripe.PaymentIntent;
      const paymentIntentId = pi.id;

      try {
        const existing = await db.getOrderByStripePaymentIntentId(paymentIntentId);
        if (existing) {
          return res.status(200).send();
        }

        const meta = pi.metadata || {};
        const customerEmail = meta.customer_email || '';
        const customerName = meta.customer_name || null;
        const customerPhone = meta.customer_phone || null;
        let lineItems: Array<{ id?: string; name?: string; quantity?: number; unit_price?: number; total?: number }> = [];
        try {
          lineItems = JSON.parse(meta.line_items || '[]');
        } catch (_e) {
          /**/
        }
        const subtotal = pi.amount ?? 0;
        const tax = 0;
        const total = subtotal;
        const currency = (pi.currency || 'usd').toLowerCase();
        const orderNumber = await db.getNextOrderNumber();

        await db.insertOrder({
          order_number: orderNumber,
          stripe_payment_intent_id: paymentIntentId,
          stripe_customer_id: pi.customer ? String(pi.customer) : null,
          customer_email: customerEmail,
          customer_name: customerName,
          customer_phone: customerPhone,
          subtotal,
          tax,
          total,
          currency,
          line_items: lineItems,
          booking_type: meta.booking_type || null,
          booking_date: meta.booking_date || null,
          booking_time_slot: meta.booking_time_slot || null,
          status: 'paid',
        });

        // Confirmation email (order + booking): add nodemailer/sendgrid here if configured
        if (customerEmail) {
          console.log(`Order ${orderNumber} paid; confirmation email would be sent to ${customerEmail}`);
        }

        // Optional: create Clover order (shop items only; exclude trail tickets, lessons, rentals)
        const shopLineItems = lineItems.filter((li) => !String(li.id ?? '').startsWith('booking-'));
        if (clover.isCloverConfigured() && shopLineItems.length > 0) {
          try {
            await clover.createAtomicOrder({
              lineItems: shopLineItems.map((li) => ({
                name: li.name,
                unitQuantity: li.quantity ?? 1,
                unitPrice: li.unit_price ?? 0,
              })),
            });
          } catch (cloverErr) {
            console.error('Clover order creation failed (non-fatal):', cloverErr);
          }
        }

        // EZRentOut: send customer and order (do not fail webhook on error)
        if (process.env.EZRENTOUT_ENABLED === 'true') {
          try {
            await syncOrderToEzRentOut({
              order_number: orderNumber,
              customer_email: customerEmail,
              customer_name: customerName,
              customer_phone: customerPhone,
              booking_date: meta.booking_date || null,
              booking_time_slot: meta.booking_time_slot || null,
              line_items: lineItems,
            });
          } catch (ezErr) {
            console.error('EZRentOut sync failed (non-fatal):', ezErr);
          }
        }
      } catch (err: unknown) {
        console.error('Stripe webhook handler error:', err);
        return res.status(500).send('Webhook handler error');
      }
      res.status(200).send();
    }
  );
}
