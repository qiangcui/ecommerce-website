import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Check, Calendar, Clock, MapPin, 
  AlertCircle, CheckCircle, Info 
} from 'lucide-react';
import { LESSON_PRODUCTS } from '../lessonsData';
import { useCart } from '../context/CartContext';

const LessonDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addBookingToCart } = useCart();
  const lesson = LESSON_PRODUCTS.find(l => l.id === id);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  const [formData, setFormData] = useState({
    locationConfirmed: true, // Default to true as the page is specific to location
    fullName: '',
    phone: '',
    abilityLevel: '',
    emergencyName: '',
    emergencyPhone: '',
    waiverConfirmed: false
  });

  const availableTimes = ["11:30 AM", "1:00 PM"]; // Mock data

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="text-2xl font-bold text-[#534C3B] mb-4">Lesson not found</h2>
        <Link to="/booking/lessons" className="text-[#7B3F87] hover:underline flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Lessons
        </Link>
      </div>
    );
  }

  const price = lesson.prices[0].price;
  const isFormValid = selectedDate && selectedTime && formData.fullName && formData.phone && formData.waiverConfirmed;

  const handleBookNow = () => {
    if (!isFormValid) return;
    addBookingToCart({
      id: parseInt(lesson.id.replace(/\D/g, '0') || '1', 10) || 1,
      name: `${lesson.name} — ${selectedDate} ${selectedTime}`,
      category: 'Lessons',
      price,
      image: 'https://picsum.photos/400/300?random=lesson',
      description: lesson.description,
      rating: 0,
      reviews: 0,
      quantity: 1,
      bookingDate: selectedDate,
      bookingTimeSlot: selectedTime,
      bookingType: 'lessons',
    });
    navigate('/cart');
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-[#F9F8F6] border-b border-slate-100 py-4">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/booking/lessons" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#7B3F87] transition-colors">
               <ArrowLeft className="h-4 w-4" /> Back to Lessons
            </Link>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#7B3F87]/10 text-[#7B3F87] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                     {lesson.type}
                  </span>
                  <span className="bg-[#534C3B] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                     {lesson.location}
                  </span>
               </div>
               <h1 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-6 leading-tight">{lesson.name}</h1>
               <div className="prose prose-lg text-slate-600 mb-8">
                  <p>{lesson.description}</p>
               </div>
               
               <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h3 className="font-bold text-[#534C3B] mb-6 uppercase tracking-wider text-sm border-b border-slate-200 pb-2">Included</h3>
                  <ul className="space-y-4">
                     {lesson.includes.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                           <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#7B3F87] shadow-sm">
                              <Check className="h-3 w-3" />
                           </div>
                           {item}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border border-slate-100 rounded-2xl">
                   <h4 className="font-bold text-[#534C3B] mb-2 flex items-center gap-2"><MapPin className="h-4 w-4" /> Location</h4>
                   <p className="text-sm text-slate-500">This lesson takes place at <strong>{lesson.location === 'SSTC' ? 'Steamboat Ski Touring Center' : 'Haymaker Nordic Center'}</strong>.</p>
                </div>
                <div className="p-6 border border-slate-100 rounded-2xl">
                   <h4 className="font-bold text-[#534C3B] mb-2 flex items-center gap-2"><Clock className="h-4 w-4" /> Duration</h4>
                   <p className="text-sm text-slate-500">1 hour 15 minutes. Please arrive 15 minutes early.</p>
                </div>
            </div>

          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden sticky top-24">
                <div className="bg-[#534C3B] p-6 text-white text-center">
                   <h3 className="text-xl font-bold font-display">Book Lesson</h3>
                </div>

                <div className="p-6 space-y-8">
                   
                   {/* Date Selection */}
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Date</label>
                      <div className="relative">
                         <input 
                           type="date" 
                           className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-[#7B3F87] focus:border-[#7B3F87] outline-none font-medium"
                           value={selectedDate}
                           onChange={(e) => setSelectedDate(e.target.value)}
                         />
                         <Calendar className="absolute right-3 top-3 h-5 w-5 text-slate-400 pointer-events-none" />
                      </div>
                   </div>

                   {/* Time Selection */}
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Select Time</label>
                      <div className="grid grid-cols-2 gap-3">
                         {availableTimes.map((time) => (
                            <button
                               key={time}
                               onClick={() => setSelectedTime(time)}
                               className={`py-3 rounded-xl text-sm font-bold border-2 transition-all ${
                                  selectedTime === time 
                                  ? 'border-[#7B3F87] bg-[#7B3F87] text-white' 
                                  : 'border-slate-200 text-slate-600 hover:border-[#7B3F87]'
                               }`}
                            >
                               {time}
                            </button>
                         ))}
                      </div>
                   </div>

                   {/* Renter Details */}
                   <div className="space-y-6 pt-6 border-t border-slate-100 animate-fade-in">
                      <div className="space-y-3">
                         <label className="flex items-center gap-3 cursor-pointer p-3 border border-[#7B3F87] bg-purple-50/20 rounded-xl">
                             <input
                                type="radio"
                                checked={true}
                                readOnly
                                className="w-4 h-4 text-[#7B3F87] focus:ring-[#7B3F87] accent-[#7B3F87]"
                             />
                             <span className="text-sm font-medium text-slate-700">Confirm Location: <strong>{lesson.location}</strong></span>
                         </label>
                      </div>

                      <div className="space-y-3">
                         <input 
                           type="text" 
                           placeholder="First and Last Name *" 
                           className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#7B3F87] outline-none"
                           value={formData.fullName}
                           onChange={e => setFormData({...formData, fullName: e.target.value})}
                         />
                         <input 
                           type="tel" 
                           placeholder="Your Phone Number *" 
                           className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#7B3F87] outline-none"
                           value={formData.phone}
                           onChange={e => setFormData({...formData, phone: e.target.value})}
                         />
                      </div>

                      <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Ability Level</label>
                          <div className="space-y-2">
                             {['Never ever', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
                                <label key={level} className="flex items-center gap-3 cursor-pointer">
                                   <input
                                      type="radio"
                                      name="ability"
                                      value={level}
                                      checked={formData.abilityLevel === level}
                                      onChange={(e) => setFormData({...formData, abilityLevel: e.target.value})}
                                      className="w-4 h-4 text-[#7B3F87] focus:ring-[#7B3F87] accent-[#7B3F87]"
                                   />
                                   <span className="text-sm text-slate-700">{level}</span>
                                </label>
                             ))}
                          </div>
                      </div>

                      <div className="space-y-3">
                          <input 
                             type="text" 
                             placeholder="Emergency Contact Name" 
                             className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#7B3F87] outline-none"
                             value={formData.emergencyName}
                             onChange={e => setFormData({...formData, emergencyName: e.target.value})}
                          />
                          <input 
                             type="tel" 
                             placeholder="Emergency Contact Phone" 
                             className="w-full p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm focus:ring-1 focus:ring-[#7B3F87] outline-none"
                             value={formData.emergencyPhone}
                             onChange={e => setFormData({...formData, emergencyPhone: e.target.value})}
                          />
                      </div>
                      
                      <div className="space-y-3 pt-4">
                         <label className="flex items-start gap-3 cursor-pointer group">
                            <div className="relative flex items-center mt-0.5">
                               <input type="checkbox" className="peer sr-only" checked={formData.waiverConfirmed} onChange={e => setFormData({...formData, waiverConfirmed: e.target.checked})} />
                               <div className="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-[#7B3F87] peer-checked:border-[#7B3F87] transition-all"></div>
                               <Check className="w-3.5 h-3.5 text-white absolute left-0.5 top-0.5 opacity-0 peer-checked:opacity-100" />
                            </div>
                            <span className="text-xs text-slate-600 group-hover:text-slate-900">I have read the <a href="#" className="underline text-[#7B3F87]">Waiver Consent</a> and agree.</span>
                         </label>
                      </div>
                   </div>

                   {/* Footer Actions */}
                   <div className="pt-6 border-t border-slate-200">
                      <div className="flex justify-between items-center mb-4">
                         <span className="text-slate-500 font-medium">Total</span>
                         <span className="text-3xl font-black text-[#534C3B]">${price}</span>
                      </div>
                      
                      <button 
                        type="button"
                        onClick={handleBookNow}
                        disabled={!isFormValid}
                        className={`w-full py-4 rounded-xl font-bold text-center transition-all shadow-lg ${
                           isFormValid 
                           ? 'bg-[#7B3F87] text-white hover:bg-[#63326d] hover:-translate-y-1' 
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

export default LessonDetail;