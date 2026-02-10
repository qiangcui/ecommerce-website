import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, ChevronRight, User, Mountain, Activity, Ticket, GraduationCap, Footprints, CheckCircle2, Trophy } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data';

const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-x-hidden bg-white">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
           <img
             src="https://nordicski.net/wp-content/uploads/2025/11/97a168ec7c60ec0e954c9c7e9568f05e7325c2b9-scaled.jpg"
             alt="Nordic Skiing"
             className="w-full h-full object-cover scale-105 animate-[pulse_15s_ease-in-out_infinite]"
             style={{ animationDuration: '40s' }}
           />
           {/* Modern gradient overlay for text readability */}
           <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-[#020617]/90" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white animate-slide-up mt-20">
          <div className="inline-block mb-6 px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-sm font-bold tracking-widest uppercase shadow-lg">
            Winter Season 2025
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 font-display leading-tight drop-shadow-2xl">
            Nordic Skiing at <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-sky-200 via-white to-slate-200">Two Premier Locations</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-100 mb-12 font-medium max-w-3xl mx-auto leading-relaxed drop-shadow-md text-balance">
            Experience world-class cross-country skiing and ski touring at both Steamboat Ski Touring Center and Haymaker Nordic Center.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center w-full max-w-4xl mx-auto">
            <Link
              to="/booking/lessons"
              className="w-full sm:w-auto px-10 py-5 bg-[#7B3F87] text-white rounded-full font-bold text-lg hover:bg-[#6a3275] transition-all shadow-xl hover:shadow-[#7B3F87]/40 hover:-translate-y-1 flex items-center justify-center gap-3 group"
            >
              Book A Lesson <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/booking/tickets"
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-slate-100 transition-all shadow-xl hover:-translate-y-1"
            >
              Buy Trail Tickets
            </Link>
            <Link
              to="/booking/rentals"
              className="w-full sm:w-auto px-10 py-5 bg-[#E66B08] text-white rounded-full font-bold text-lg hover:bg-[#d16007] transition-all shadow-xl hover:shadow-[#E66B08]/40 hover:-translate-y-1"
            >
              Rent Gear
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
           <ChevronRight className="h-10 w-10 rotate-90" />
        </div>
      </section>

      {/* Grooming Report Section - Lifted Card Look */}
      <section className="py-20 bg-white relative z-20 -mt-20 rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 opacity-80">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Live Conditions</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* SSTC Grooming Card */}
            <div className="group bg-white rounded-[2rem] p-8 lg:p-10 border border-slate-100 shadow-xl hover:shadow-2xl hover:border-slate-200 transition-all duration-300">
               <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                     <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center">
                        <img src="https://nordicski.net/wp-content/uploads/2025/11/Group-1.png" alt="SSTC" className="w-full h-full object-contain" />
                     </div>
                     <div>
                        <h3 className="text-3xl font-display font-black text-[#534C3B]">SSTC</h3>
                        <p className="text-[#534C3B]/80 font-medium">Steamboat Ski Touring Center</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                     <Link to="/booking/tickets" className="px-5 py-2 border-2 border-[#E66B08] text-[#E66B08] font-bold rounded-lg hover:bg-[#E66B08] hover:text-white transition-all uppercase text-xs tracking-wide">
                        View Trailmap
                     </Link>
                     <span className="text-[#B7410E] font-bold text-xs uppercase tracking-wider flex items-center gap-1">
                        <Activity className="h-3 w-3" /> Info
                     </span>
                  </div>
               </div>

               <div className="bg-[#F9F8F6] rounded-2xl p-8 transition-colors group-hover:bg-[#f5f2ed]">
                  <div className="flex items-center gap-3 mb-6 border-b border-[#534C3B]/10 pb-4">
                     <Activity className="h-5 w-5 text-[#34d399]" />
                     <h4 className="font-bold text-[#534C3B] uppercase tracking-wider text-sm flex-1">Grooming Report</h4>
                     <span className="text-[#534C3B] text-sm font-medium">Last: <span className="font-bold">Feb 3rd</span></span>
                  </div>
                  
                  <div className="flex items-center mb-6">
                     <span className="bg-[#34d399] text-[#064e3b] font-bold px-4 py-1.5 rounded-full text-sm shadow-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        Good
                     </span>
                  </div>
                  <div>
                     <p className="font-bold text-[#534C3B] text-xs uppercase tracking-widest mb-3">Special notes</p>
                     <p className="text-[#534C3B] text-sm font-medium uppercase leading-7 tracking-wide">
                        FISH CREEK THRU THE TUNNEL AND TO THE SMALL BRIDGE TO KAJSA'S AND ELK VALLEY ARE GROOMED FOR SKATE AND CLASSIC. WE ARE DEALING WITH SPRING LIKE CONDITIONS AND DOING THE BEST WE CAN. BEST TIME TO SKI BEGINS AT 11 am. YOU CAN NOW SKI THRU THE TUNNEL!
                     </p>
                  </div>
               </div>
            </div>

            {/* Haymaker Grooming Card */}
            <div className="group bg-white rounded-[2rem] p-8 lg:p-10 border border-slate-100 shadow-xl hover:shadow-2xl hover:border-slate-200 transition-all duration-300">
               <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-5">
                     <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-center">
                        <img src="https://nordicski.net/wp-content/uploads/2025/11/haymaker.svg" alt="Haymaker" className="w-full h-full object-contain" />
                     </div>
                     <div>
                        <h3 className="text-3xl font-display font-black text-[#534C3B]">Haymaker</h3>
                        <p className="text-[#534C3B]/80 font-medium">Haymaker Nordic Center</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                     <Link to="/booking/tickets" className="px-5 py-2 border-2 border-[#E66B08] text-[#E66B08] font-bold rounded-lg hover:bg-[#E66B08] hover:text-white transition-all uppercase text-xs tracking-wide">
                        View Trailmap
                     </Link>
                     <span className="text-[#B7410E] font-bold text-xs uppercase tracking-wider flex items-center gap-1">
                        <Activity className="h-3 w-3" /> Info
                     </span>
                  </div>
               </div>

               <div className="bg-[#F9F8F6] rounded-2xl p-8 transition-colors group-hover:bg-[#f5f2ed]">
                  <div className="flex items-center gap-3 mb-6 border-b border-[#534C3B]/10 pb-4">
                     <Activity className="h-5 w-5 text-[#34d399]" />
                     <h4 className="font-bold text-[#534C3B] uppercase tracking-wider text-sm flex-1">Grooming Report</h4>
                     <span className="text-[#534C3B] text-sm font-medium">Last: <span className="font-bold">Feb 3rd</span></span>
                  </div>
                  
                  <div className="flex items-center mb-6">
                     <span className="bg-[#34d399] text-[#064e3b] font-bold px-4 py-1.5 rounded-full text-sm shadow-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                        Good
                     </span>
                  </div>
                  <div>
                     <p className="font-bold text-[#534C3B] text-xs uppercase tracking-widest mb-3">Special notes</p>
                     <p className="text-[#534C3B] text-sm font-medium uppercase leading-7 tracking-wide">
                        ALL TRAILS HAVE BEEN GROOMED FOR CLASSIC SKIING ONLY! We are dealing with spring like conditions so the best time to ski is at 11am. NO DOGS TODAY! SNOWSHOEING TODAY! LUNCH IS BEING SERVED IN THE RESTAURANT BEGINING AT NOON! ALL HAYMAKER SEASON PASS HOLDERS CAN SKI AT THE STEAMBOAT SKI TOURING CENTER UNTIL WE ARE ABLE TO OPEN FOR SKATING! WE ARE OPEN WITH LIMITED SKIING AT THE STEAMBOAT SKI TOURING CENTER.
                     </p>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Programs Section - Refined Layout */}
      <section className="py-16 bg-white border-t border-slate-50">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col xl:flex-row gap-10">
              {/* Left Content */}
              <div className="xl:w-1/3 flex flex-col sticky top-28 self-start">
                 <div className="w-20 h-1.5 bg-[#B7410E] mb-6 rounded-full"></div>
                 <h2 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-6 leading-[1.1]">Nordic programs</h2>
                 <p className="text-lg text-[#534C3B]/80 mb-8 leading-relaxed font-medium">
                   Comprehensive nordic skiing services for all ages and skill levels at both SSTC and Haymaker locations.
                 </p>
                 <div className="mt-6 p-6 bg-slate-50 rounded-2xl border border-slate-100 hidden xl:block shadow-inner">
                    <img src="https://nordicski.net/wp-content/uploads/2025/11/Layer_1-4.svg" alt="Skier Illustration" className="w-full drop-shadow-xl" />
                 </div>
              </div>

              {/* Right Content (Vertical Cards) */}
              <div className="xl:w-2/3 flex flex-col gap-6">
                 
                 {/* Ski Lessons Card */}
                 <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7B3F87] to-[#5e2d69] shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[#7B3F87]/30">
                    {/* Decorative Background Icon */}
                    <div className="absolute -right-8 -top-8 text-white/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100 rotate-12">
                       <GraduationCap size={200} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 md:p-8 text-white">
                        <div className="flex-1">
                           <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-4">Education</div>
                           <h3 className="text-2xl md:text-3xl font-display font-black mb-2">Ski Lessons</h3>
                           <p className="text-white/90 font-bold mb-0.5 text-base">Skate and classic techniques</p>
                           <p className="text-white/70 mb-6 font-medium text-sm">For Adults and Children</p>
                           
                           <ul className="space-y-3">
                              {[
                                 { title: "Group lessons", desc: "Learn with others in a fun, social environment" },
                                 { title: "Private lessons", desc: "One-on-one personalized instruction" },
                                 { title: "Semi-private lessons", desc: "A group of two for friends and family" },
                                 { title: "Available at both locations", desc: "Pick between Haymaker and SSTC" }
                              ].map((item, idx) => (
                                 <li key={idx} className="flex items-start gap-3 group/item">
                                    <div className="mt-0.5 bg-white/20 p-1 rounded-full shrink-0">
                                       <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                                    </div>
                                    <div>
                                       <span className="font-bold text-base block mb-0.5 group-hover/item:text-sky-200 transition-colors">{item.title}</span>
                                       <p className="text-sm text-white/70 leading-relaxed font-medium">{item.desc}</p>
                                    </div>
                                 </li>
                              ))}
                           </ul>
                        </div>
                        <div className="flex flex-col gap-3 justify-end md:w-64 shrink-0">
                           <Link to="/booking/lessons?loc=sstc" className="w-full bg-white text-[#7B3F87] font-extrabold py-3 px-6 rounded-xl text-center hover:bg-slate-50 transition-all uppercase text-xs tracking-widest shadow-lg hover:shadow-xl hover:scale-[1.02]">
                              Book Lesson at SSTC
                           </Link>
                           <Link to="/booking/lessons?loc=haymaker" className="w-full bg-transparent border-2 border-white/30 text-white font-extrabold py-3 px-6 rounded-xl text-center hover:bg-white hover:text-[#7B3F87] transition-all uppercase text-xs tracking-widest hover:border-white">
                              Book Lesson at Haymaker
                           </Link>
                        </div>
                    </div>
                 </div>

                 {/* Gear Rental Card */}
                 <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#E66B08] to-[#b85302] shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[#E66B08]/30">
                    {/* Decorative Background Icon */}
                    <div className="absolute -right-8 -top-8 text-white/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100 rotate-12">
                       <Footprints size={200} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 md:p-8 text-white">
                        <div className="flex-1">
                           <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-4">Equipment</div>
                           <h3 className="text-2xl md:text-3xl font-display font-black mb-2">Gear Rental</h3>
                           <p className="text-white/90 font-bold mb-0.5 text-base">Skate, classic and touring packages</p>
                           <p className="text-white/70 mb-6 font-medium text-sm">Daily and seasonal options</p>
                           
                           <ul className="space-y-3">
                              {[
                                 { title: "Complete sets available", desc: "Sets include skis, poles, and boots" },
                                 { title: "Adult and youth sizes", desc: "Comprehensive size range from children to adult fits" },
                                 { title: "Premium equipment", desc: "Top brands, professionally tuned maintained daily" }
                              ].map((item, idx) => (
                                 <li key={idx} className="flex items-start gap-3 group/item">
                                    <div className="mt-0.5 bg-white/20 p-1 rounded-full shrink-0">
                                       <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                                    </div>
                                    <div>
                                       <span className="font-bold text-base block mb-0.5 group-hover/item:text-orange-200 transition-colors">{item.title}</span>
                                       <p className="text-sm text-white/70 leading-relaxed font-medium">{item.desc}</p>
                                    </div>
                                 </li>
                              ))}
                           </ul>
                        </div>
                        <div className="flex flex-col gap-3 justify-end md:w-64 shrink-0">
                           <Link to="/booking/rentals?type=daily" className="w-full bg-white text-[#E66B08] font-extrabold py-3 px-6 rounded-xl text-center hover:bg-slate-50 transition-all uppercase text-xs tracking-widest shadow-lg hover:shadow-xl hover:scale-[1.02]">
                              Rent Daily Gear
                           </Link>
                           <Link to="/booking/rentals?type=seasonal" className="w-full bg-transparent border-2 border-white/30 text-white font-extrabold py-3 px-6 rounded-xl text-center hover:bg-white hover:text-[#E66B08] transition-all uppercase text-xs tracking-widest hover:border-white">
                              Rent Seasonal Gear
                           </Link>
                        </div>
                    </div>
                 </div>

                 {/* Tickets Card */}
                 <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#AC4154] to-[#8a3241] shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[#AC4154]/30">
                    {/* Decorative Background Icon */}
                    <div className="absolute -right-8 -top-8 text-white/5 opacity-0 transition-opacity duration-700 group-hover:opacity-100 rotate-12">
                       <Ticket size={200} />
                    </div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 p-6 md:p-8 text-white">
                        <div className="flex-1">
                           <div className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-4">Access</div>
                           <h3 className="text-2xl md:text-3xl font-display font-black mb-2">Trail Tickets</h3>
                           <p className="text-white/90 font-bold mb-0.5 text-base">Multiple locations in the Yampa Valley</p>
                           <p className="text-white/70 mb-6 font-medium text-sm">Daily, Multi-day, and Dog passes</p>
                           
                           <ul className="space-y-3">
                              {[
                                 { title: "Flexible Locations", desc: "Access SSTC, Haymaker, or both centers" },
                                 { title: "Flexible Pass Options", desc: "Daily, Multi-day and Season Passes available" },
                                 { title: "Local & Senior Discounts", desc: "Special pricing for homeowners, seniors, and kids 12 & under" }
                              ].map((item, idx) => (
                                 <li key={idx} className="flex items-start gap-3 group/item">
                                    <div className="mt-0.5 bg-white/20 p-1 rounded-full shrink-0">
                                       <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                                    </div>
                                    <div>
                                       <span className="font-bold text-base block mb-0.5 group-hover/item:text-rose-200 transition-colors">{item.title}</span>
                                       <p className="text-sm text-white/70 leading-relaxed font-medium">{item.desc}</p>
                                    </div>
                                 </li>
                              ))}
                           </ul>
                        </div>
                        <div className="flex flex-col gap-3 justify-end md:w-64 shrink-0">
                           <Link to="/booking/tickets?type=daily" className="w-full bg-white text-[#AC4154] font-extrabold py-3 px-6 rounded-xl text-center hover:bg-slate-50 transition-all uppercase text-xs tracking-widest shadow-lg hover:shadow-xl hover:scale-[1.02]">
                              Get Daily Ticket
                           </Link>
                           <Link to="/booking/tickets?type=season" className="w-full bg-transparent border-2 border-white/30 text-white font-extrabold py-3 px-6 rounded-xl text-center hover:bg-white hover:text-[#AC4154] transition-all uppercase text-xs tracking-widest hover:border-white">
                              Get Season Pass
                           </Link>
                        </div>
                    </div>
                 </div>

              </div>
           </div>
        </div>
      </section>
      
      {/* Online Shop Teaser */}
      <section className="py-24 bg-white relative">
         <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 pb-8 border-b border-gray-100">
                <div>
                    <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">Premium Gear</span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display">Online Shop</h2>
                </div>
                <Link to="/shop" className="inline-flex items-center gap-3 px-8 py-4 bg-[#534C3B] text-white rounded-full font-bold text-lg hover:bg-[#3d382b] transition-all shadow-lg hover:-translate-y-1">
                  View All Products <ArrowRight className="h-5 w-5" />
               </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {featuredProducts.map(product => (
                <div key={product.id} className="transform transition-all duration-500 hover:-translate-y-2">
                   <ProductCard product={product} />
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Stats Section - Dark Modern Theme */}
      <section className="py-32 bg-[#020617] relative overflow-hidden">
        {/* Abstract Background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#B7410E] blur-[150px]"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[#7B3F87] blur-[150px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black font-display mb-8 text-white tracking-tight">Combined Nordic Experience</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-[#B7410E] to-[#E66B08] mx-auto rounded-full mb-8"></div>
            <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
              Providing exceptional winter experiences across two distinct locations with endless possibilities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
            <div className="flex flex-col items-center group">
               <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#B7410E] transition-all duration-500 border border-white/10 group-hover:scale-110 shadow-2xl">
                  <Mountain className="h-10 w-10 text-white" />
               </div>
               <div className="text-5xl lg:text-7xl font-black text-white font-display mb-2 tracking-tighter">48</div>
               <div className="text-sm font-bold text-[#B7410E] tracking-[0.2em] uppercase">KM Trails</div>
               <p className="text-slate-500 text-sm mt-2 font-medium">Perfectly groomed</p>
            </div>
            
            <div className="flex flex-col items-center group">
               <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#AC4154] transition-all duration-500 border border-white/10 group-hover:scale-110 shadow-2xl">
                  <MapPin className="h-10 w-10 text-white" />
               </div>
               <div className="text-5xl lg:text-7xl font-black text-white font-display mb-2 tracking-tighter">2</div>
               <div className="text-sm font-bold text-[#AC4154] tracking-[0.2em] uppercase">Locations</div>
               <p className="text-slate-500 text-sm mt-2 font-medium">In the Yampa Valley</p>
            </div>
            
            <div className="flex flex-col items-center group">
               <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#7B3F87] transition-all duration-500 border border-white/10 group-hover:scale-110 shadow-2xl">
                  <Trophy className="h-10 w-10 text-white" />
               </div>
               <div className="text-5xl lg:text-7xl font-black text-white font-display mb-2 tracking-tighter">45</div>
               <div className="text-sm font-bold text-[#7B3F87] tracking-[0.2em] uppercase">Years</div>
               <p className="text-slate-500 text-sm mt-2 font-medium">Serving the community</p>
            </div>
            
            <div className="flex flex-col items-center group">
               <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 group-hover:bg-[#E66B08] transition-all duration-500 border border-white/10 group-hover:scale-110 shadow-2xl">
                  <Activity className="h-10 w-10 text-white" />
               </div>
               <div className="text-5xl lg:text-7xl font-black text-white font-display mb-2 tracking-tighter">500+</div>
               <div className="text-sm font-bold text-[#E66B08] tracking-[0.2em] uppercase">Products</div>
               <p className="text-slate-500 text-sm mt-2 font-medium">In our shop</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;