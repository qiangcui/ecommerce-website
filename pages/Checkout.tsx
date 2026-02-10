import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, CreditCard, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<'details' | 'success'>('details');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep('success');
      clearCart();
    }, 1500);
  };

  if (cart.length === 0 && step === 'details') {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-4">
            <h2 className="text-2xl font-bold text-primary font-display mb-4">Your cart is empty</h2>
            <Link to="/shop" className="text-accent font-bold hover:underline flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" /> Go Shopping
            </Link>
        </div>
    )
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 shadow-sm">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-black text-primary font-display mb-4">Order Confirmed!</h2>
          <p className="text-slate-500 mb-10 text-lg">
            Thank you for your purchase. We have sent a confirmation email with your order details.
          </p>
          <Link
            to="/"
            className="block w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Return Home
          </Link>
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
          {/* Checkout Form */}
          <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h1 className="text-3xl font-black text-primary font-display mb-8">Checkout</h1>
            
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Info */}
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">First Name</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold text-slate-700">Last Name</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email Address</label>
                    <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Shipping Address</h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Street Address</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">City</label>
                        <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">State / ZIP</label>
                        <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white text-slate-900" />
                     </div>
                  </div>
                </div>
              </div>

              {/* Fake Payment */}
              <div>
                 <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Payment Details</h2>
                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <div className="flex items-center gap-3 mb-6 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                        <Lock className="h-5 w-5 text-green-500" />
                        <p className="text-sm text-slate-600 font-medium">Payments are secure and encrypted.</p>
                    </div>

                    <div className="space-y-4 opacity-60 pointer-events-none select-none">
                       <div className="relative">
                          <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-white border border-slate-300 rounded-xl p-3.5 pl-12" />
                          <CreditCard className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <input type="text" placeholder="MM / YY" className="w-full bg-white border border-slate-300 rounded-xl p-3.5" />
                          <input type="text" placeholder="CVC" className="w-full bg-white border border-slate-300 rounded-xl p-3.5" />
                       </div>
                    </div>
                    <p className="text-xs text-slate-400 text-center mt-4 italic">(Payment integration is in demo mode)</p>
                 </div>
              </div>
            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-96 shrink-0">
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-28">
                <h2 className="text-xl font-bold text-primary font-display mb-6">Order Summary</h2>
                <div className="space-y-4 mb-8 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                   {cart.map(item => (
                      <div key={item.id} className="flex gap-4">
                         <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-50 border border-gray-100 shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                            <p className="text-xs text-slate-500 mt-1">Qty: {item.quantity}</p>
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

                <button
                   type="submit"
                   form="checkout-form"
                   className="w-full mt-8 bg-accent text-white py-4 rounded-xl font-bold hover:bg-sky-500 transition-all shadow-lg shadow-sky-100 hover:shadow-sky-200 hover:-translate-y-0.5"
                >
                   Pay ${cartTotal.toFixed(2)}
                </button>
                
                <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
                  <Lock className="h-3 w-3" /> Secure SSL Encryption
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;