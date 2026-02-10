import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Lock } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

function PaymentForm({
  customerName,
  onError,
  onBeforeSubmit,
}: {
  customerName: string;
  onError: (msg: string) => void;
  onBeforeSubmit?: () => Promise<boolean>;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);

  const returnUrl = `${window.location.origin}/checkout?payment=success`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    onError('');
    try {
      if (onBeforeSubmit) {
        const ok = await onBeforeSubmit();
        if (!ok) {
          setSubmitting(false);
          return;
        }
      }
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: returnUrl,
          receipt_email: undefined,
          payment_method_data: {
            billing_details: {
              name: customerName,
            },
          },
        },
      });
      if (error) {
        onError(error.message || 'Payment failed');
      }
    } catch (err) {
      onError('Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-3 mb-4">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg" alt="Apple Pay" className="h-6 opacity-90" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Pay_Logo_%282020%29.svg" alt="Google Pay" className="h-6 opacity-90" />
        <span className="text-sm font-bold text-slate-500">Card, Apple Pay, Google Pay</span>
      </div>
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || !elements || submitting}
        className="w-full bg-accent text-white py-4 rounded-xl font-bold hover:bg-sky-500 transition-all shadow-lg disabled:opacity-70 disabled:pointer-events-none"
      >
        {submitting ? 'Processing…' : 'Pay Now'}
      </button>
    </form>
  );
}

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, signup } = useAuth();
  const [searchParams] = useSearchParams();
  const paymentSuccess = searchParams.get('payment') === 'success';

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [details, setDetails] = useState({ firstName: '', lastName: '', email: '', phone: '' });
  const [createAccount, setCreateAccount] = useState(false);
  const [accountPassword, setAccountPassword] = useState('');
  const intentCreatedRef = useRef(false);

  useEffect(() => {
    if (paymentSuccess) {
      clearCart();
    }
  }, [paymentSuccess, clearCart]);


  // Create payment intent when required contact fields are filled (single page flow)
  useEffect(() => {
    const hasRequired = details.email?.trim() && details.firstName?.trim() && details.lastName?.trim();
    if (!hasRequired || cart.length === 0 || intentCreatedRef.current || loading || clientSecret) return;
    if (!stripePromise) return;

    intentCreatedRef.current = true;
    setLoading(true);
    setError('');
    const amountCents = Math.round(cartTotal * 100);
    const line_items = cart.map(item => ({
      id: (item.cartItemId ?? String(item.id)),
      name: item.name,
      quantity: item.quantity,
      unit_price: Math.round(item.price * 100),
      total: Math.round(item.price * item.quantity * 100),
    }));
    const firstBooking = cart.find(item => item.bookingType);
    fetch('/api/store/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        amount: amountCents,
        currency: 'usd',
        line_items,
        customer_email: details.email,
        customer_name: `${details.firstName} ${details.lastName}`.trim() || details.email,
        customer_phone: details.phone || undefined,
        ...(firstBooking && {
          booking_type: firstBooking.bookingType,
          booking_date: firstBooking.bookingDate ?? undefined,
          booking_time_slot: firstBooking.bookingTimeSlot ?? undefined,
        }),
      }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error);
          intentCreatedRef.current = false;
        } else if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          setError('No client secret returned');
          intentCreatedRef.current = false;
        }
      })
      .catch(() => {
        setError('Failed to start payment');
        intentCreatedRef.current = false;
      })
      .finally(() => setLoading(false));
  }, [details.email, details.firstName, details.lastName, cart, cartTotal, loading, clientSecret]);

  if (cart.length === 0 && !paymentSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-4">
        <h2 className="text-2xl font-bold text-primary font-display mb-4">Your cart is empty</h2>
        <Link to="/shop" className="text-accent font-bold hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Go Shopping
        </Link>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative z-[9999]">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full text-center relative z-[9999]">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 shadow-sm">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-black text-primary font-display mb-4">Order Confirmed!</h2>
          <p className="text-slate-500 mb-10 text-lg">
            Thank you for your purchase. We have sent a confirmation email with your order details.
          </p>
          <button
            type="button"
            onClick={() => { window.location.href = window.location.origin + '/'; }}
            className="block w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-slate-500 hover:text-accent mb-8 font-medium transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Cart
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h1 className="text-3xl font-black text-primary font-display mb-8">Checkout</h1>

            <div className="space-y-8">
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">First Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900"
                      value={details.firstName}
                      onChange={e => setDetails(d => ({ ...d, firstName: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Last Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900"
                      value={details.lastName}
                      onChange={e => setDetails(d => ({ ...d, lastName: e.target.value }))}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900"
                      value={details.email}
                      onChange={e => setDetails(d => ({ ...d, email: e.target.value }))}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone (optional)</label>
                    <input
                      type="tel"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900"
                      value={details.phone}
                      onChange={e => setDetails(d => ({ ...d, phone: e.target.value }))}
                    />
                  </div>
                  {!user && (
                    <div className="md:col-span-2 space-y-3 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={createAccount}
                          onChange={e => setCreateAccount(e.target.checked)}
                          className="h-4 w-4 text-accent focus:ring-accent border-gray-300 rounded cursor-pointer"
                        />
                        <span className="text-sm font-bold text-slate-700">Create an account with this email</span>
                      </label>
                      {createAccount && (
                        <div className="space-y-2 pl-6">
                          <label className="text-sm font-bold text-slate-700">Password</label>
                          <input
                            type="password"
                            minLength={6}
                            placeholder="••••••••"
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900"
                            value={accountPassword}
                            onChange={e => setAccountPassword(e.target.value)}
                          />
                          <p className="text-xs text-slate-500">At least 6 characters. You&apos;ll be able to track orders.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Payment</h2>
                {error && <p className="text-red-500 text-sm font-bold mb-4">{error}</p>}
                {!stripePromise ? (
                  <p className="text-slate-500">Stripe is not configured. Set VITE_STRIPE_PUBLISHABLE_KEY.</p>
                ) : loading ? (
                  <p className="text-slate-500">Loading payment form…</p>
                ) : !clientSecret ? (
                  <p className="text-slate-500">Fill in your contact info above to continue.</p>
                ) : (
                  <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' as const } }}>
                    <PaymentForm
                      customerName={`${details.firstName} ${details.lastName}`.trim() || details.email}
                      onError={setError}
                      onBeforeSubmit={
                        !user && createAccount
                          ? async () => {
                              if (accountPassword.length < 6) {
                                setError('Enter a password (6+ characters) to create an account');
                                return false;
                              }
                              const result = await signup(details.email, accountPassword, `${details.firstName} ${details.lastName}`.trim() || details.email);
                              if (!result.success) {
                                setError(result.error || 'Could not create account');
                                return false;
                              }
                              return true;
                            }
                          : undefined
                      }
                    />
                  </Elements>
                )}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
              <h2 className="text-xl font-bold text-primary font-display mb-6">Order Summary</h2>
              <div className="space-y-4 mb-8 max-h-80 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={item.cartItemId ?? item.slug ?? item.id} className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-50 border border-gray-100 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500 mt-1">Qty: {item.quantity}</p>
                      {(item.bookingDate || item.bookingTimeSlot) && (
                        <p className="text-xs text-slate-600 mt-0.5">
                          {[item.bookingDate, item.bookingTimeSlot].filter(Boolean).join(' • ')}
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-6 space-y-3">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-bold">Free</span>
                </div>
                <div className="flex justify-between text-lg font-black text-primary pt-3 border-t border-gray-100 mt-3">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <p className="text-center text-xs text-slate-400 mt-6 flex items-center justify-center gap-1">
                <Lock className="h-3 w-3" /> Secure payment by Stripe. Card, Apple Pay, and Google Pay accepted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
