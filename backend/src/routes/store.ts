import { Application } from 'express';
import Stripe from 'stripe';
import * as db from '../db';
import * as clover from '../clover-client';
import { runCloverSync } from '../clover-sync';

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: '2023-10-16' }) : null;

// Default time slots per day (can be made configurable)
const DEFAULT_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export function setupStoreRoutes(app: Application): void {
  // GET /api/store/items – read from DB (if empty and Clover configured, run sync once then return)
  app.get('/api/store/items', async (_req, res) => {
    try {
      const limit = Math.min(parseInt(_req.query.limit as string) || 20, 100);
      const offset = parseInt(_req.query.offset as string) || 0;
      let dbProducts = await db.listProducts(limit, offset);
      if (offset === 0 && dbProducts.length === 0 && clover.isCloverConfigured()) {
        await runCloverSync();
        dbProducts = await db.listProducts(limit, offset);
      }
      const items = dbProducts.map((p) => ({
        id: p.clover_id ?? String(p.id),
        name: p.name,
        price: p.price,
      }));
      res.json({ items, total: items.length });
    } catch (e: unknown) {
      console.error('GET /api/store/items', e);
      res.status(500).json({ error: 'Failed to fetch items' });
    }
  });

  // GET /api/store/categories – from DB product_categories, with Clover fallback
  app.get('/api/store/categories', async (_req, res) => {
    try {
      const dbCategories = await db.listProductCategories();
      if (dbCategories.length > 0) {
        return res.json({
          categories: dbCategories.map((c) => ({ id: String(c.id), name: c.name })),
        });
      }
      if (clover.isCloverConfigured()) {
        const { elements } = await clover.getCategories();
        const categories = (elements || []).map((c: { id?: string; name?: string; sortOrder?: number }) => ({
          id: c.id,
          name: c.name,
          sort_order: c.sortOrder,
        }));
        return res.json({ categories });
      }
      res.json({ categories: [] });
    } catch (e: unknown) {
      console.error('GET /api/store/categories', e);
      res.status(500).json({ error: 'Failed to fetch categories' });
    }
  });

  // POST /api/store/create-payment-intent
  app.post('/api/store/create-payment-intent', async (req, res) => {
    try {
      if (!stripe) return res.status(503).json({ error: 'Stripe not configured' });
      const {
        amount,
        currency = 'usd',
        line_items = [],
        customer_email,
        customer_name,
        customer_phone,
        booking_type,
        booking_date,
        booking_time_slot,
      } = req.body;
      if (!amount || !customer_email) {
        return res.status(400).json({ error: 'amount and customer_email are required' });
      }
      const metadata: Record<string, string> = {
        customer_email: String(customer_email),
        customer_name: customer_name != null ? String(customer_name) : '',
        customer_phone: customer_phone != null ? String(customer_phone) : '',
      };
      if (booking_type) metadata.booking_type = String(booking_type);
      if (booking_date) metadata.booking_date = String(booking_date);
      if (booking_time_slot) metadata.booking_time_slot = String(booking_time_slot);
      metadata.line_items = JSON.stringify(Array.isArray(line_items) ? line_items : []);

      const pi = await stripe.paymentIntents.create({
        amount: Math.round(Number(amount)),
        currency: (currency || 'usd').toLowerCase(),
        automatic_payment_methods: { enabled: true },
        metadata,
      });
      res.json({ clientSecret: pi.client_secret });
    } catch (e: unknown) {
      console.error('POST /api/store/create-payment-intent', e);
      res.status(500).json({ error: 'Failed to create payment intent' });
    }
  });

  // GET /api/store/booking/availability?date=YYYY-MM-DD
  app.get('/api/store/booking/availability', async (req, res) => {
    try {
      const date = req.query.date as string;
      if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ error: 'Query date=YYYY-MM-DD is required' });
      }
      const [booked, blocked] = await Promise.all([
        db.getBookedSlotsForDate(date),
        db.getBlockedSlotsForDate(date),
      ]);
      if (blocked.fullDay) return res.json({ available_slots: [] });
      const available = DEFAULT_SLOTS.filter(
        (slot) => !booked.has(slot) && !blocked.slots.has(slot)
      );
      res.json({ date, available_slots: available });
    } catch (e: unknown) {
      console.error('GET /api/store/booking/availability', e);
      res.status(500).json({ error: 'Failed to get availability' });
    }
  });
}
