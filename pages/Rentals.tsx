import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Snowflake, Clock, MapPin, CreditCard, 
  AlertTriangle, Check, ArrowRight, User
} from 'lucide-react';
import { RENTAL_PRODUCTS } from '../rentalsData';

const Rentals = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'seasonal'>('daily');

  const filteredRentals = RENTAL_PRODUCTS.filter(p => p.type === activeTab);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#F9F8F6] overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 z-10 animate-slide-up">
               <span className="text-[#E66B08] font-bold tracking-widest uppercase text-sm mb-4 block">Gear Up For The Trails</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">Gear Rentals</h1>
               <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
                 High-quality nordic ski equipment for all skill levels. Choose from daily rentals or seasonal packages available at both SSTC and Haymaker locations.
               </p>
               <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveTab('daily')}
                    className={`px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1 ${activeTab === 'daily' ? 'bg-[#E66B08] text-white' : 'bg-white text-[#E66B08] border-2 border-[#E66B08]'}`}
                  >
                    Daily Rentals
                  </button>
                  <button 
                    onClick={() => setActiveTab('seasonal')}
                    className={`px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1 ${activeTab === 'seasonal' ? 'bg-[#E66B08] text-white' : 'bg-white text-[#E66B08] border-2 border-[#E66B08]'}`}
                  >
                    Seasonal Rentals
                  </button>
               </div>
            </div>
            <div className="flex-1 relative">
               <img 
                 src="https://nordicski.net/wp-content/uploads/2025/11/Layer_1.svg" 
                 alt="Nordic Ski Gear" 
                 className="w-full h-auto drop-shadow-2xl relative z-10"
               />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#E66B08]/5 rounded-full blur-3xl -z-0"></div>
            </div>
         </div>
      </section>

      {/* Main Content Area */}
      <section className="py-24 bg-white relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header for Active Tab */}
          <div className="text-center mb-16">
            <span className="bg-[#E66B08]/10 text-[#E66B08] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
              {activeTab === 'daily' ? 'Day Trips' : 'Full Season Access'}
            </span>
            <h2 className="text-4xl font-black text-[#534C3B] font-display mt-4 mb-4">
              {activeTab === 'daily' ? 'Daily Rental Packages' : 'Seasonal Rental Packages'}
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              {activeTab === 'daily' 
                ? 'Perfect for day trips and trying out different equipment. All daily items available at both SSTC and Haymaker locations.' 
                : 'Best value for frequent skiers with special pricing for students and groups. Pick up your gear once and keep it all winter.'}
            </p>
          </div>

          {/* Seasonal Info Banner (Only show for seasonal) */}
          {activeTab === 'seasonal' && (
            <div className="mb-16 bg-[#F9F8F6] p-8 rounded-3xl border border-slate-200">
               <h3 className="font-bold text-[#534C3B] text-xl mb-4 flex items-center gap-2">
                 <MapPin className="h-5 w-5 text-[#E66B08]" /> Seasonal Pickup Locations
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wide mb-2">Before November 5th</h4>
                    <p className="text-slate-600 text-sm">Available for pickup at our off-site location <strong>by appointment only</strong>.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 uppercase tracking-wide mb-2">After November 5th</h4>
                    <p className="text-slate-600 text-sm">Can be picked up anytime between 9 AM - 5 PM at SSTC.</p>
                  </div>
               </div>
               <div className="mt-6 pt-6 border-t border-slate-200 text-sm font-medium text-[#E66B08] flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Important: Select your seasonal rental package below to book your pickup appointment.
               </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
             {filteredRentals.map((item) => (
                <div key={item.id} className="group bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:border-[#E66B08]/50 transition-all duration-300 flex flex-col h-full">
                    <div className="mb-6">
                       {item.highlight && (
                          <span className="bg-[#E66B08] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase inline-block mb-3">
                             {item.highlight}
                          </span>
                       )}
                       <h3 className="text-2xl font-bold font-display text-[#534C3B] group-hover:text-[#E66B08] transition-colors">{item.name}</h3>
                       <p className="text-slate-500 text-sm mt-2">{item.description}</p>
                    </div>

                    <div className="space-y-4 mb-8 flex-1">
                       {item.prices.map((price, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                             <span className="font-medium text-slate-700 text-sm">{price.label}</span>
                             <span className="font-black text-xl text-[#534C3B]">${price.price}</span>
                          </div>
                       ))}
                       
                       <div className="pt-4 border-t border-slate-100 mt-4">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Includes:</p>
                          <ul className="space-y-2">
                             {item.includes.map((inc, idx) => (
                                <li key={idx} className="flex gap-2 text-sm text-slate-600">
                                   <Check className="h-4 w-4 text-[#E66B08]" /> {inc}
                                </li>
                             ))}
                          </ul>
                       </div>
                    </div>

                    <div className="mt-auto">
                        <Link to={`/rental/${item.id}`} className="block w-full py-4 rounded-xl bg-[#534C3B] text-white font-bold hover:bg-[#3d382b] transition-all flex items-center justify-center gap-2 shadow-lg group-hover:-translate-y-1 text-center">
                           {item.icon ? <item.icon className="h-5 w-5 mr-1" /> : <Snowflake className="h-5 w-5 mr-1" />}
                           View & Book
                        </Link>
                    </div>
                </div>
             ))}
          </div>

          {/* Rental Policies */}
          <div className="bg-[#F9F8F6] rounded-[3rem] p-10 md:p-16">
             <div className="text-center mb-12">
                <h3 className="text-3xl font-black text-[#534C3B] font-display">Rental Policies</h3>
                <p className="text-slate-500 mt-2">Everything you need to know before you arrive.</p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                      <User className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Valid ID Required</h4>
                   <p className="text-sm text-slate-600">A valid photo ID is required for all rentals. Please have it ready at check-in.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                      <CreditCard className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Security Deposit</h4>
                   <p className="text-sm text-slate-600">A credit card is required on file for a security deposit on all equipment.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-orange-50 text-[#E66B08] rounded-full flex items-center justify-center mb-4">
                      <Clock className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Advance Booking</h4>
                   <p className="text-sm text-slate-600">24-hour advance booking is highly recommended to ensure size availability.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
                      <ArrowRight className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Free Exchanges</h4>
                   <p className="text-sm text-slate-600">Need a different size or want to try different skis? Swap anytime for free.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
                      <Clock className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Daily Schedule</h4>
                   <p className="text-sm text-slate-600">Pick up starts at 9:00 AM. <br/>All returns must be made by 3:45 PM.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mb-4">
                      <AlertTriangle className="h-6 w-6" />
                   </div>
                   <h4 className="font-bold text-[#534C3B] mb-2">Helmet Policy</h4>
                   <p className="text-sm text-slate-600">Helmets are not included in rental packages. We do not rent helmets.</p>
                </div>
             </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Rentals;