import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Ticket, Calendar, User, Users, Check, AlertTriangle, 
  MapPin, Clock, CreditCard, Info, ArrowRight, XCircle, 
  Dog, Mountain, Lock
} from 'lucide-react';
import { TICKET_PRODUCTS } from '../ticketsData';

const TrailTickets = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ["All", "Daily", "Multi-Day", "Season Pass"];

  const filteredPasses = activeTab === "All" 
    ? TICKET_PRODUCTS 
    : TICKET_PRODUCTS.filter(p => p.category === activeTab);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#F9F8F6] overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 z-10 animate-slide-up">
               <span className="text-[#AC4154] font-bold tracking-widest uppercase text-sm mb-4 block">Access The Trails</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">Trail Tickets & Passes</h1>
               <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
                 Choose from flexible options including daily access, transferable multi-day punch cards, or season-long access to the Yampa Valley's best skiing.
               </p>
               <div className="flex flex-wrap gap-4">
                  <button onClick={() => { setActiveTab('Daily'); scrollToSection('products'); }} className="px-6 py-3 bg-white border-2 border-[#AC4154] text-[#AC4154] rounded-xl font-bold hover:bg-[#AC4154] hover:text-white transition-all shadow-sm">
                    Daily Tickets
                  </button>
                  <button onClick={() => { setActiveTab('Multi-Day'); scrollToSection('products'); }} className="px-6 py-3 bg-white border-2 border-[#AC4154] text-[#AC4154] rounded-xl font-bold hover:bg-[#AC4154] hover:text-white transition-all shadow-sm">
                    Multi-Day
                  </button>
                  <button onClick={() => { setActiveTab('Season Pass'); scrollToSection('products'); }} className="px-6 py-3 bg-[#AC4154] text-white rounded-xl font-bold hover:bg-[#8a2f3f] transition-all shadow-lg hover:-translate-y-1">
                    Season Passes
                  </button>
               </div>
            </div>
            <div className="flex-1 relative">
               <img 
                 src="https://nordicski.net/wp-content/uploads/2025/11/Layer_1.svg" 
                 alt="Nordic Trail Ticket" 
                 className="w-full h-auto drop-shadow-2xl relative z-10"
               />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#AC4154]/5 rounded-full blur-3xl -z-0"></div>
            </div>
         </div>
      </section>

      {/* Main Products Section */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-[#534C3B] font-display mb-4">Available Tickets & Passes</h2>
              
              <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 bg-slate-50 rounded-xl mb-8">
                 {categories.map(cat => (
                    <button
                       key={cat}
                       onClick={() => setActiveTab(cat)}
                       className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                          activeTab === cat 
                          ? 'bg-[#AC4154] text-white shadow-md' 
                          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200'
                       }`}
                    >
                       {cat}
                    </button>
                 ))}
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPasses.map((pass) => (
                 <div key={pass.id} className="group bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:border-[#AC4154]/50 transition-all duration-300 flex flex-col h-full">
                    <div className="mb-6">
                       <div className="flex justify-between items-start mb-4">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{pass.category}</span>
                          {pass.highlight && (
                             <span className="bg-[#AC4154] text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase">{pass.highlight}</span>
                          )}
                       </div>
                       <h3 className="text-2xl font-bold font-display text-[#534C3B] group-hover:text-[#AC4154] transition-colors">{pass.name}</h3>
                       <p className="text-slate-500 text-sm mt-2">{pass.description}</p>
                    </div>

                    <div className="space-y-4 mb-8 flex-1">
                       {pass.prices.map((price, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                             <span className="font-medium text-slate-700">{price.label}</span>
                             <span className="font-black text-xl text-[#534C3B]">${price.price}</span>
                          </div>
                       ))}
                       
                       {pass.includes && (
                         <div className="pt-4 border-t border-slate-100 mt-4">
                            <ul className="space-y-2">
                               {pass.includes.slice(0, 3).map((inc, idx) => (
                                  <li key={idx} className="flex gap-2 text-xs text-slate-600">
                                     <Check className="h-3.5 w-3.5 text-[#AC4154]" /> {inc}
                                  </li>
                               ))}
                            </ul>
                         </div>
                       )}
                    </div>

                    <div className="mt-auto">
                        <Link to={`/ticket/${pass.id}`} className="w-full py-4 rounded-xl border-2 border-slate-200 text-slate-700 font-bold hover:border-[#AC4154] hover:bg-[#AC4154] hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-[#AC4154] group-hover:text-[#AC4154]">
                           {pass.icon ? <pass.icon className="h-5 w-5 mr-1" /> : <Ticket className="h-5 w-5 mr-1" />}
                           Select & Book
                        </Link>
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </section>

      {/* Info Grid (Policies) */}
      <section className="py-20 bg-[#F9F8F6] border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               {/* Highlights */}
               <div>
                  <h3 className="text-2xl font-black text-[#534C3B] font-display mb-8">Pass Highlights</h3>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <Mountain className="h-8 w-8 text-[#AC4154] mb-3" />
                        <h4 className="font-bold text-sm mb-1">Full Access</h4>
                        <p className="text-xs text-slate-500">Access to all groomed trails at specific location</p>
                     </div>
                     <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <Info className="h-8 w-8 text-[#AC4154] mb-3" />
                        <h4 className="font-bold text-sm mb-1">Conditions</h4>
                        <p className="text-xs text-slate-500">Daily trail map and grooming condition updates</p>
                     </div>
                     <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <CreditCard className="h-8 w-8 text-[#AC4154] mb-3" />
                        <h4 className="font-bold text-sm mb-1">Discounts</h4>
                        <p className="text-xs text-slate-500">Guest discounts available for season pass holders</p>
                     </div>
                     <div className="bg-white p-6 rounded-2xl shadow-sm">
                        <MapPin className="h-8 w-8 text-[#AC4154] mb-3" />
                        <h4 className="font-bold text-sm mb-1">Easy Parking</h4>
                        <p className="text-xs text-slate-500">Free parking available at both locations</p>
                     </div>
                  </div>
               </div>

               {/* Policies */}
               <div>
                  <h3 className="text-2xl font-black text-[#534C3B] font-display mb-8">Pass Policies</h3>
                  <div className="space-y-4">
                     <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                        <div className="bg-red-100 p-2 rounded-full text-red-600 shrink-0">
                           <AlertTriangle className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-sm">Non-Refundable</h4>
                           <p className="text-xs text-slate-500 mt-1">All passes are non-refundable and non-transferable (except the 10-day punch card).</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                           <User className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-sm">ID Required</h4>
                           <p className="text-xs text-slate-500 mt-1">Identification required for pass pickup at the start of the season.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                        <div className="bg-orange-100 p-2 rounded-full text-orange-600 shrink-0">
                           <XCircle className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-sm">No Rollover</h4>
                           <p className="text-xs text-slate-500 mt-1">Unused passes do not transfer to the next season.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                        <div className="bg-purple-100 p-2 rounded-full text-purple-600 shrink-0">
                           <Lock className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-sm">Visible Passes</h4>
                           <p className="text-xs text-slate-500 mt-1">All passes must be visible at all times while on course.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default TrailTickets;