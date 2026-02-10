import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Check, Calendar, Clock, MapPin, 
  AlertCircle, ChevronDown, CheckCircle, Info, ExternalLink, CreditCard 
} from 'lucide-react';
import { RENTAL_PRODUCTS } from '../rentalsData';
import { useCart } from '../context/CartContext';

const RentalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addBookingToCart } = useCart();
  const rental = RENTAL_PRODUCTS.find(r => r.id === id);
  const [selectedQuantities, setSelectedQuantities] = useState<{[key: string]: number}>({});
  const [pickupDate, setPickupDate] = useState('');
  
  // Combined State for both form types
  const [formData, setFormData] = useState({
    purchaserName: '',
    phone: '',
    // Seasonal specific
    renterNames: '',
    heights: '',
    weights: '',
    shoes: '',
    coach: '',
    seasonalLocationConfirmed: false,
    seasonalNoticeConfirmed: false,
    // Daily specific
    rentalLocation: '', // 'SSTC' | 'Haymaker'
    pickupTimeConfirmed: false,
    // Common
    waiverConfirmed: false
  });

  if (!rental) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="text-2xl font-bold text-[#534C3B] mb-4">Rental package not found</h2>
        <Link to="/booking/rentals" className="text-[#E66B08] hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Rentals
        </Link>
      </div>
    );
  }

  const handleQuantityChange = (label: string, delta: number) => {
    setSelectedQuantities(prev => {
      const current = prev[label] || 0;
      const next = Math.max(0, Math.min(30, current + delta)); // Matching HTML max=30
      return { ...prev, [label]: next };
    });
  };

  const calculateTotal = () => {
    return rental.prices.reduce((total, price) => {
      return total + (price.price * (selectedQuantities[price.label] || 0));
    }, 0);
  };

  const total = calculateTotal();

  // Validation Logic
  const isDateSelected = !!pickupDate;
  const hasParticipants = total > 0;
  
  let isFormValid = false;
  if (rental.type === 'daily') {
    isFormValid = hasParticipants && isDateSelected && 
                  formData.rentalLocation !== '' && 
                  formData.purchaserName !== '' && 
                  formData.pickupTimeConfirmed && 
                  formData.waiverConfirmed;
  } else {
    // Seasonal validation
    isFormValid = hasParticipants && isDateSelected && 
                  formData.purchaserName !== '' && 
                  formData.phone !== '' && 
                  formData.seasonalLocationConfirmed && 
                  formData.seasonalNoticeConfirmed && 
                  formData.waiverConfirmed;
  }

  const handleBookNow = () => {
    if (!isFormValid) return;
    rental.prices.forEach(price => {
      const qty = selectedQuantities[price.label] || 0;
      if (qty > 0) {
        addBookingToCart({
          id: parseInt(rental.id.replace(/\D/g, '0') || '1', 10) || 1,
          name: `${rental.name} — ${price.label}`,
          category: rental.type === 'daily' ? 'Daily Rental' : 'Seasonal Rental',
          price: price.price,
          image: 'https://picsum.photos/400/300?random=rental',
          description: rental.description,
          rating: 0,
          reviews: 0,
          quantity: qty,
          bookingDate: pickupDate,
          bookingType: 'rentals',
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
            <Link to="/booking/rentals" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#E66B08] transition-colors">
               <ArrowLeft className="h-4 w-4" /> Back to Rentals
            </Link>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#E66B08]/10 text-[#E66B08] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                     {rental.type === 'daily' ? 'Daily Rental' : 'Seasonal Rental'}
                  </span>
                  {rental.highlight && (
                     <span className="bg-[#534C3B] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                        {rental.highlight}
                     </span>
                  )}
               </div>
               <h1 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-6 leading-tight">{rental.name}</h1>
               <div className="prose prose-lg text-slate-600 mb-8">
                  <p>{rental.description}</p>
               </div>
               
               <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h3 className="font-bold text-[#534C3B] mb-6 uppercase tracking-wider text-sm border-b border-slate-200 pb-2">What's Included</h3>
                  <ul className="space-y-4">
                     {rental.includes.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                           <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#E66B08] shadow-sm">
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
                  {rental.prices.map((price, i) => (
                     <div key={i} className="flex justify-between items-center p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <span className="font-bold text-slate-700">{price.label}</span>
                        <span className="font-black text-xl text-[#E66B08]">${price.price}</span>
                     </div>
                  ))}
               </div>
            </div>

            {/* Daily Rental Specific Info */}
            {rental.type === 'daily' && (
               <div className="space-y-8">
                  <div>
                      <h3 className="text-2xl font-bold text-[#534C3B] font-display mb-4">Which location to choose?</h3>
                      <p className="text-slate-600 mb-6">Daily rentals are available at both locations. Choose the one most convenient for your day's adventure.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <a href="/sstc-info" target="_blank" className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-[#E66B08] transition-colors group shadow-sm">
                            <span className="font-bold text-[#534C3B] text-sm uppercase tracking-wide">Steamboat Ski Touring Center</span>
                            <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#E66B08]" />
                         </a>
                         <a href="/haymaker-info" target="_blank" className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-[#E66B08] transition-colors group shadow-sm">
                            <span className="font-bold text-[#534C3B] text-sm uppercase tracking-wide">Haymaker Nordic Center</span>
                            <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#E66B08]" />
                         </a>
                      </div>
                  </div>

                  <div className="bg-[#F9F8F6] p-8 rounded-3xl border border-slate-100 space-y-6">
                     <h3 className="text-xl font-bold text-[#534C3B] font-display flex items-center gap-2">
                        <Info className="h-5 w-5 text-[#E66B08]" /> Rental Policies
                     </h3>
                     
                     <div className="space-y-4">
                        <div className="flex gap-3 text-sm text-slate-600">
                           <Clock className="h-5 w-5 text-[#E66B08] shrink-0" />
                           <div>
                              <strong className="block text-slate-900">Pickup & Return</strong>
                              Equipment available for pickup starting at 9:00 AM. Must be returned by 4:45 PM.
                           </div>
                        </div>
                        <div className="flex gap-3 text-sm text-slate-600">
                           <AlertCircle className="h-5 w-5 text-[#E66B08] shrink-0" />
                           <div>
                              <strong className="block text-slate-900">Cancellation Policy</strong>
                              Full refund if canceled 48+ hours in advance. No refund within 24 hours.
                           </div>
                        </div>
                        <div className="flex gap-3 text-sm text-slate-600">
                           <CreditCard className="h-5 w-5 text-[#E66B08] shrink-0" />
                           <div>
                              <strong className="block text-slate-900">Security Deposit</strong>
                              Credit card required as security deposit. Valid ID required.
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {/* Seasonal Rental Specific Info */}
            {rental.type === 'seasonal' && (
               <div className="space-y-8">
                  <div className="bg-[#F9F8F6] p-8 rounded-3xl border border-slate-100">
                     <h3 className="text-xl font-bold text-[#534C3B] font-display mb-4 flex items-center gap-2">
                        <Clock className="h-5 w-5 text-[#E66B08]" /> Pickup Information
                     </h3>
                     <div className="grid md:grid-cols-2 gap-8 text-sm text-slate-600">
                        <div>
                           <strong className="block text-slate-900 mb-1">Before November 5th:</strong>
                           Available for pickup at our off-site location by appointment only.
                        </div>
                        <div>
                           <strong className="block text-slate-900 mb-1">After November 5th:</strong>
                           Can be picked up anytime between 9am - 5pm at SSTC.
                        </div>
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div className="flex gap-4 items-start p-4 border-l-4 border-[#E66B08] bg-orange-50/50">
                        <Info className="h-5 w-5 text-[#E66B08] shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700"><strong>Return Policy:</strong> All seasonal rentals must be returned before the end of the season.</p>
                     </div>
                  </div>
               </div>
            )}
            
            {/* Helmet Note (Common) */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex gap-3 items-start">
               <AlertCircle className="h-5 w-5 text-[#E66B08] shrink-0 mt-0.5" />
               <p className="text-sm text-slate-600">
                  <strong>Helmet Policy:</strong> No, you do not need to bring a helmet but if you feel most comfortable wearing a helmet please feel free to bring it. We do not rent helmets.
               </p>
            </div>

          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden sticky top-24">
                <div className="bg-[#534C3B] p-6 text-white text-center">
                   <h3 className="text-xl font-bold font-display">Book Your Rental</h3>
                   <p className="text-white/70 text-sm mt-1">Select options to reserve</p>
                </div>

                <div className="p-6 space-y-8">
                   
                   {/* Date Selection */}
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Pickup Date</label>
                      <div className="relative">
                         <input 
                           type="date" 
                           className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-[#E66B08] focus:border-[#E66B08] outline-none font-medium"
                           value={pickupDate}
                           onChange={(e) => setPickupDate(e.target.value)}
                         />
                         <Calendar className="absolute right-3 top-3 h-5 w-5 text-slate-400 pointer-events-none" />
                      </div>
                   </div>

                   {/* Participant Selection */}
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Participants</label>
                      <div className="space-y-3">
                         {rental.prices.map((price, i) => (
                            <div key={i} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                               <div>
                                  <div className="font-bold text-[#534C3B] text-sm">{price.label}</div>
                                  <div className="text-[#E66B08] font-bold text-xs">${price.price}</div>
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

                   {/* Conditional Form Fields */}
                   {total > 0 && (
                      <div className="space-y-6 pt-6 border-t border-slate-100 animate-fade-in">
                         <h4 className="font-bold text-[#534C3B] text-sm">Renter Details</h4>

                         {rental.type === 'daily' ? (
                             <>
                                {/* Daily Specific Fields */}
                                <div className="space-y-3">
                                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                      Your rental location <span className="text-red-500">*</span>
                                   </label>
                                   <p className="text-xs text-slate-500 mb-3 italic">
                                      Confirm the location you would like to rent your gear at.
                                   </p>
                                   <div className="space-y-2">
                                      <label className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl hover:bg-slate-50 transition-colors ${formData.rentalLocation === 'SSTC' ? 'border-[#E66B08] bg-orange-50/20' : 'border-slate-200'}`}>
                                         <input
                                            type="radio"
                                            name="location"
                                            className="w-4 h-4 text-[#E66B08] focus:ring-[#E66B08] accent-[#E66B08]"
                                            checked={formData.rentalLocation === 'SSTC'}
                                            onChange={() => setFormData({...formData, rentalLocation: 'SSTC'})}
                                         />
                                         <span className="text-sm font-medium text-slate-700">Steamboat Ski Touring Center (SSTC)</span>
                                      </label>
                                      <label className={`flex items-center gap-3 cursor-pointer p-3 border rounded-xl hover:bg-slate-50 transition-colors ${formData.rentalLocation === 'Haymaker' ? 'border-[#E66B08] bg-orange-50/20' : 'border-slate-200'}`}>
                                         <input
                                            type="radio"
                                            name="location"
                                            className="w-4 h-4 text-[#E66B08] focus:ring-[#E66B08] accent-[#E66B08]"
                                            checked={formData.rentalLocation === 'Haymaker'}
                                            onChange={() => setFormData({...formData, rentalLocation: 'Haymaker'})}
                                         />
                                         <span className="text-sm font-medium text-slate-700">Haymaker Nordic Center (Haymaker)</span>
                                      </label>
                                   </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                                       First and Last Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                       type="text"
                                       placeholder="Enter full name"
                                       className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                       value={formData.purchaserName}
                                       onChange={e => setFormData({...formData, purchaserName: e.target.value})}
                                    />
                                </div>

                                <div className="space-y-4 pt-2">
                                    <label className="flex items-start gap-3 cursor-pointer group">
                                       <div className="relative flex items-center mt-0.5">
                                          <input type="checkbox" className="peer sr-only" checked={formData.pickupTimeConfirmed} onChange={e => setFormData({...formData, pickupTimeConfirmed: e.target.checked})} />
                                          <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#E66B08] peer-checked:border-[#E66B08] transition-all"></div>
                                          <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                       </div>
                                       <div className="text-xs text-slate-600 group-hover:text-slate-900">
                                          <span className="font-bold block mb-1">Pickup time Agreement <span className="text-red-500">*</span></span>
                                          Pickup time starts at 9 AM and return is no later than 4:45 PM. I agree to these terms.
                                       </div>
                                    </label>

                                    <label className="flex items-start gap-3 cursor-pointer group">
                                       <div className="relative flex items-center mt-0.5">
                                          <input type="checkbox" className="peer sr-only" checked={formData.waiverConfirmed} onChange={e => setFormData({...formData, waiverConfirmed: e.target.checked})} />
                                          <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#E66B08] peer-checked:border-[#E66B08] transition-all"></div>
                                          <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                       </div>
                                       <span className="text-xs text-slate-600 group-hover:text-slate-900">
                                          I have read the <a href="#" className="underline text-[#E66B08] hover:text-[#cf5f06]">Waiver Consent</a> and I agree with all Terms and Conditions <span className="text-red-500">*</span>
                                       </span>
                                    </label>
                                </div>
                             </>
                         ) : (
                             <>
                                {/* Seasonal Specific Fields */}
                                <div className="space-y-3">
                                   <input 
                                     type="text" 
                                     placeholder="Purchaser's Full Name *" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.purchaserName}
                                     onChange={e => setFormData({...formData, purchaserName: e.target.value})}
                                   />
                                   <input 
                                     type="tel" 
                                     placeholder="Phone Number *" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.phone}
                                     onChange={e => setFormData({...formData, phone: e.target.value})}
                                   />
                                   <input 
                                     type="text" 
                                     placeholder="Renter's Full Names (Person 1 / 2 / 3) *" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.renterNames}
                                     onChange={e => setFormData({...formData, renterNames: e.target.value})}
                                   />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                   <input 
                                     type="text" 
                                     placeholder="Height (CM)" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.heights}
                                     onChange={e => setFormData({...formData, heights: e.target.value})}
                                   />
                                   <input 
                                     type="text" 
                                     placeholder="Weight (LBS)" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.weights}
                                     onChange={e => setFormData({...formData, weights: e.target.value})}
                                   />
                                    <input 
                                     type="text" 
                                     placeholder="Shoe Size" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.shoes}
                                     onChange={e => setFormData({...formData, shoes: e.target.value})}
                                   />
                                   <input 
                                     type="text" 
                                     placeholder="Coach Name (Opt)" 
                                     className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#E66B08] outline-none"
                                     value={formData.coach}
                                     onChange={e => setFormData({...formData, coach: e.target.value})}
                                   />
                                </div>
                                
                                <div className="space-y-3 pt-4">
                                   <label className="flex items-start gap-3 cursor-pointer group">
                                      <div className="relative flex items-center mt-0.5">
                                         <input type="checkbox" className="peer sr-only" checked={formData.seasonalLocationConfirmed} onChange={e => setFormData({...formData, seasonalLocationConfirmed: e.target.checked})} />
                                         <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#E66B08] peer-checked:border-[#E66B08] transition-all"></div>
                                         <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                      </div>
                                      <span className="text-xs text-slate-600 group-hover:text-slate-900">I confirm pickup at <strong>1230 Steamboat Blvd</strong> <span className="text-red-500">*</span></span>
                                   </label>

                                   <label className="flex items-start gap-3 cursor-pointer group">
                                      <div className="relative flex items-center mt-0.5">
                                         <input type="checkbox" className="peer sr-only" checked={formData.seasonalNoticeConfirmed} onChange={e => setFormData({...formData, seasonalNoticeConfirmed: e.target.checked})} />
                                         <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#E66B08] peer-checked:border-[#E66B08] transition-all"></div>
                                         <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                      </div>
                                      <span className="text-xs text-slate-600 group-hover:text-slate-900">I understand all renters must be present for fitting. <span className="text-red-500">*</span></span>
                                   </label>

                                   <label className="flex items-start gap-3 cursor-pointer group">
                                      <div className="relative flex items-center mt-0.5">
                                         <input type="checkbox" className="peer sr-only" checked={formData.waiverConfirmed} onChange={e => setFormData({...formData, waiverConfirmed: e.target.checked})} />
                                         <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#E66B08] peer-checked:border-[#E66B08] transition-all"></div>
                                         <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                                      </div>
                                      <span className="text-xs text-slate-600 group-hover:text-slate-900">I have read the <a href="#" className="underline text-[#E66B08] hover:text-[#cf5f06]">Waiver Consent</a> and I agree with all Terms and Conditions <span className="text-red-500">*</span></span>
                                   </label>
                                </div>
                             </>
                         )}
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
                           ? 'bg-[#E66B08] text-white hover:bg-[#cf5f06] hover:-translate-y-1' 
                           : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                         {isFormValid ? 'Book Now' : 'Select details to book'}
                      </button>
                      <p className="text-center text-[10px] text-slate-400 mt-3">
                         Secure checkout powered by Stripe
                      </p>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RentalDetail;