import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Check, Calendar, Clock, MapPin, 
  AlertCircle, CheckCircle, Info 
} from 'lucide-react';
import { TICKET_PRODUCTS } from '../ticketsData';
import { useCart } from '../context/CartContext';

const TicketDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addBookingToCart } = useCart();
  const ticket = TICKET_PRODUCTS.find(t => t.id === id);
  const [selectedQuantities, setSelectedQuantities] = useState<{[key: string]: number}>({});
  const [date, setDate] = useState('');
  const [formData, setFormData] = useState({
    location: '', // SSTC or Haymaker
    fullName: '',
    emergencyName: '',
    emergencyPhone: '',
    timeAgreement: false,
    waiverConfirmed: false
  });

  if (!ticket) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="text-2xl font-bold text-[#534C3B] mb-4">Ticket not found</h2>
        <Link to="/booking/tickets" className="text-[#AC4154] hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Tickets
        </Link>
      </div>
    );
  }

  const handleQuantityChange = (label: string, delta: number) => {
    setSelectedQuantities(prev => {
      const current = prev[label] || 0;
      const next = Math.max(0, Math.min(30, current + delta)); 
      return { ...prev, [label]: next };
    });
  };

  const calculateTotal = () => {
    return ticket.prices.reduce((total, price) => {
      return total + (price.price * (selectedQuantities[price.label] || 0));
    }, 0);
  };

  const total = calculateTotal();
  const hasParticipants = total > 0;
  
  // Specific validation for Daily Ticket vs others (simplified for demo to focus on Daily)
  const isDaily = ticket.category === 'Daily';
  
  const isFormValid = hasParticipants && 
                      (isDaily ? (date && formData.location && formData.fullName && formData.emergencyName && formData.emergencyPhone && formData.timeAgreement && formData.waiverConfirmed) : true);

  const handleBookNow = () => {
    if (!isFormValid) return;
    ticket.prices.forEach(price => {
      const qty = selectedQuantities[price.label] || 0;
      if (qty > 0) {
        addBookingToCart({
          id: parseInt(ticket.id.replace(/\D/g, '0') || '1', 10) || 1,
          name: `${ticket.name} — ${price.label}`,
          category: ticket.category,
          price: price.price,
          image: 'https://picsum.photos/400/300?random=ticket',
          description: ticket.description,
          rating: 0,
          reviews: 0,
          quantity: qty,
          bookingDate: isDaily ? date : undefined,
          bookingType: 'tickets',
        });
      }
    });
    navigate('/cart');
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-[#F9F8F6] border-b border-slate-100 py-4">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/booking/tickets" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#AC4154] transition-colors">
               <ArrowLeft className="h-4 w-4" /> Back to Tickets
            </Link>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#AC4154]/10 text-[#AC4154] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                     {ticket.category}
                  </span>
                  {ticket.highlight && (
                     <span className="bg-[#534C3B] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                        {ticket.highlight}
                     </span>
                  )}
               </div>
               <h1 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-6 leading-tight">{ticket.name}</h1>
               <div className="prose prose-lg text-slate-600 mb-8">
                  <p>{ticket.description}</p>
               </div>
               
               <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h3 className="font-bold text-[#534C3B] mb-6 uppercase tracking-wider text-sm border-b border-slate-200 pb-2">Included</h3>
                  <ul className="space-y-4">
                     {ticket.includes.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                           <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#AC4154] shadow-sm">
                              <Check className="h-3 w-3" />
                           </div>
                           {item}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>

            {/* Pricing Section */}
            <div>
               <h3 className="text-2xl font-bold text-[#534C3B] font-display mb-6">Pricing</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ticket.prices.map((price, i) => (
                     <div key={i} className="flex justify-between items-center p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <span className="font-bold text-slate-700">{price.label}</span>
                        <span className="font-black text-xl text-[#AC4154]">${price.price}</span>
                     </div>
                  ))}
               </div>
            </div>

            {/* Policies */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-[#534C3B] font-display">Ticket Policies</h3>
                <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100 space-y-4">
                   <div className="flex gap-3 text-sm text-slate-600">
                       <Clock className="h-5 w-5 text-[#AC4154] shrink-0" />
                       <p>Full day access to groomed trails. Parking included.</p>
                   </div>
                   <div className="flex gap-3 text-sm text-slate-600">
                       <MapPin className="h-5 w-5 text-[#AC4154] shrink-0" />
                       <p>Valid at one of the locations (SSTC or Haymaker) per day.</p>
                   </div>
                   <div className="flex gap-3 text-sm text-slate-600">
                       <AlertCircle className="h-5 w-5 text-[#AC4154] shrink-0" />
                       <p>Full refund if canceled 48+ hours in advance. No refund within 24 hours.</p>
                   </div>
                </div>
            </div>

          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden sticky top-24">
                <div className="bg-[#534C3B] p-6 text-white text-center">
                   <h3 className="text-xl font-bold font-display">Purchase Tickets</h3>
                </div>

                <div className="p-6 space-y-8">
                   
                   {/* Date Selection */}
                   {isDaily && (
                       <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Date</label>
                          <div className="relative">
                             <input 
                               type="date" 
                               className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-[#AC4154] focus:border-[#AC4154] outline-none font-medium"
                               value={date}
                               onChange={(e) => setDate(e.target.value)}
                             />
                             <Calendar className="absolute right-3 top-3 h-5 w-5 text-slate-400 pointer-events-none" />
                          </div>
                       </div>
                   )}

                   {/* Participant Selection */}
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Participants</label>
                      <div className="space-y-3">
                         {ticket.prices.map((price, i) => (
                            <div key={i} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                               <div>
                                  <div className="font-bold text-[#534C3B] text-sm">{price.label}</div>
                                  <div className="text-[#AC4154] font-bold text-xs">${price.price}</div>
                               </div>
                               <div className="flex items-center gap-3">
                                  <button 
                                    onClick={() => handleQuantityChange(price.label, -1)}
                                    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600 disabled:opacity-50"
                                    disabled={!selectedQuantities[price.label]}
                                  >
                                    -
                                  </button>
                                  <span className="font-bold text-slate-900 w-4 text-center">{selectedQuantities[price.label] || 0}</span>
                                  <button 
                                    onClick={() => handleQuantityChange(price.label, 1)}
                                    className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-600"
                                  >
                                    +
                                  </button>
                               </div>
                            </div>
                         ))}
                      </div>
                   </div>

                   {/* Daily Specific Details */}
                   {isDaily && hasParticipants && (
                      <div className="space-y-6 pt-6 border-t border-slate-100 animate-fade-in">
                          <div className="space-y-3">
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                Select your location <span className="text-red-500">*</span>
                             </label>
                             <div className="space-y-2">
                                <label className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl hover:bg-slate-50 transition-colors ${formData.location === 'SSTC' ? 'border-[#AC4154] bg-red-50/20' : 'border-slate-200'}`}>
                                   <input
                                      type="radio"
                                      name="location"
                                      className="w-4 h-4 text-[#AC4154] focus:ring-[#AC4154] accent-[#AC4154]"
                                      checked={formData.location === 'SSTC'}
                                      onChange={() => setFormData({...formData, location: 'SSTC'})}
                                   />
                                   <span className="text-sm font-medium text-slate-700">SSTC</span>
                                </label>
                                <label className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl hover:bg-slate-50 transition-colors ${formData.location === 'Haymaker' ? 'border-[#AC4154] bg-red-50/20' : 'border-slate-200'}`}>
                                   <input
                                      type="radio"
                                      name="location"
                                      className="w-4 h-4 text-[#AC4154] focus:ring-[#AC4154] accent-[#AC4154]"
                                      checked={formData.location === 'Haymaker'}
                                      onChange={() => setFormData({...formData, location: 'Haymaker'})}
                                   />
                                   <span className="text-sm font-medium text-slate-700">Haymaker</span>
                                </label>
                             </div>
                          </div>

                          <div className="space-y-3">
                             <input 
                               type="text" 
                               placeholder="First and Last Name *" 
                               className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#AC4154] outline-none"
                               value={formData.fullName}
                               onChange={e => setFormData({...formData, fullName: e.target.value})}
                             />
                             <input 
                               type="text" 
                               placeholder="Emergency Contact Name *" 
                               className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#AC4154] outline-none"
                               value={formData.emergencyName}
                               onChange={e => setFormData({...formData, emergencyName: e.target.value})}
                             />
                             <input 
                               type="tel" 
                               placeholder="Emergency Contact Phone *" 
                               className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#AC4154] outline-none"
                               value={formData.emergencyPhone}
                               onChange={e => setFormData({...formData, emergencyPhone: e.target.value})}
                             />
                          </div>

                          <div className="space-y-3">
                             <label className="flex items-start gap-3 cursor-pointer group">
                                <div className="relative flex items-center mt-0.5">
                                   <input type="checkbox" className="peer sr-only" checked={formData.timeAgreement} onChange={e => setFormData({...formData, timeAgreement: e.target.checked})} />
                                   <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#AC4154] peer-checked:border-[#AC4154] transition-all"></div>
                                   <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                </div>
                                <span className="text-xs text-slate-600 group-hover:text-slate-900">Pickup time starts at 9 AM and return is no later than 4.45 PM. <span className="text-red-500">*</span></span>
                             </label>

                             <label className="flex items-start gap-3 cursor-pointer group">
                                <div className="relative flex items-center mt-0.5">
                                   <input type="checkbox" className="peer sr-only" checked={formData.waiverConfirmed} onChange={e => setFormData({...formData, waiverConfirmed: e.target.checked})} />
                                   <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#AC4154] peer-checked:border-[#AC4154] transition-all"></div>
                                   <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                </div>
                                <span className="text-xs text-slate-600 group-hover:text-slate-900">I have read the <a href="#" className="underline text-[#AC4154]">Waiver Consent</a> and agree. <span className="text-red-500">*</span></span>
                             </label>
                          </div>
                      </div>
                   )}

                   {/* Footer Actions */}
                   <div className="pt-6 border-t border-slate-200">
                      <div className="flex justify-between items-center mb-4">
                         <span className="text-slate-500 font-medium">Total</span>
                         <span className="text-3xl font-black text-[#534C3B]">${total}</span>
                      </div>
                      
                      <button 
                        type="button"
                        onClick={handleBookNow}
                        disabled={!isFormValid}
                        className={`w-full py-4 rounded-xl font-bold text-center transition-all shadow-lg ${
                           isFormValid 
                           ? 'bg-[#AC4154] text-white hover:bg-[#8a2f3f] hover:-translate-y-1' 
                           : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                         {isFormValid ? 'Book Now' : 'Select details to book'}
                      </button>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TicketDetail;