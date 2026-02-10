import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Ticket, User, Info, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { BookingType } from '../types';

const bookingInfo = {
  lessons: {
    title: "Book a Lesson",
    subtitle: "Master Your Technique",
    description: "Improve your technique with our certified instructors. Whether you're a complete beginner or looking to refine your race pace.",
    image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=2652&auto=format&fit=crop",
    features: ["Private & Group options", "Video analysis available", "Beginner to Elite levels"]
  },
  tickets: {
    title: "Trail Passes",
    subtitle: "Endless Groomed Trails",
    description: "Access our premium groomed trail network. Over 50km of skate and classic lanes winding through pristine wilderness.",
    image: "https://images.unsplash.com/photo-1485594050903-8e8ee5326c90?q=80&w=2000&auto=format&fit=crop",
    features: ["Daily Access", "Season Passes", "Family Packs"]
  },
  rentals: {
    title: "Gear Rentals",
    subtitle: "Premium Equipment",
    description: "Don't have gear? No problem. We stock the latest models from top brands to ensure you have a great day on the snow.",
    image: "https://images.unsplash.com/photo-1612140400813-e4d6e902636a?q=80&w=1000&auto=format&fit=crop",
    features: ["High-performance demos", "Standard touring packages", "Kids sizes available"]
  }
};

const Booking = () => {
  const { type } = useParams<{ type: string }>();
  const currentType = (type && type in bookingInfo) ? type as BookingType : 'lessons';
  const info = bookingInfo[currentType];

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Header */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-primary">
         <img src={info.image} className="absolute inset-0 w-full h-full object-cover opacity-40" />
         <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
         <div className="relative z-10 max-w-4xl mx-auto px-4 h-full flex flex-col justify-end pb-12 text-center md:text-left">
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2">{info.subtitle}</span>
            <h1 className="text-4xl md:text-5xl font-black text-white font-display">{info.title}</h1>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-20 pb-20">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                 {info.description}
              </p>
              
              <h3 className="font-bold text-sm text-primary uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">
                 Includes
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                 {info.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                       <CheckCircle2 className="h-5 w-5 text-accent" />
                       {feature}
                    </li>
                 ))}
              </ul>
           </div>
           
           <div className="col-span-1 bg-primary p-8 rounded-2xl shadow-lg text-white flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-accent/10"></div>
              <div className="relative z-10">
                 <Clock className="h-10 w-10 mb-4 text-accent mx-auto" />
                 <h3 className="font-bold text-xl mb-2 font-display">Booking Status</h3>
                 <p className="text-slate-300 text-sm mb-4">
                    Online booking is currently paused for system upgrades.
                 </p>
                 <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                    <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider">Call to Book</p>
                    <p className="font-bold text-xl text-white font-mono">555-123-4567</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-slate-50 p-8 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-primary font-display">Request Availability</h2>
            <p className="text-slate-500 mt-1">Send us a request and we'll confirm via email.</p>
          </div>
          <form className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="john@example.com" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Preferred Date</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Group Size</label>
                  <div className="relative">
                     <select className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white">
                        <option>1 Person</option>
                        <option>2 People</option>
                        <option>3-5 People</option>
                        <option>5+ People</option>
                     </select>
                     <div className="absolute right-4 top-4 pointer-events-none text-slate-400">▼</div>
                  </div>
               </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Additional Notes</label>
              <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="Tell us about your skill level or specific needs..."></textarea>
            </div>

            <div className="pt-4">
               <button type="submit" onClick={(e) => e.preventDefault()} className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 hover:shadow-xl hover:-translate-y-0.5 flex justify-center items-center gap-2">
                  Submit Request <ArrowRight className="h-5 w-5" />
               </button>
               <p className="text-center text-xs text-slate-400 mt-4">This is a placeholder form. No data is actually sent.</p>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Booking;