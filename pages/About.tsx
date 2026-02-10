import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-50 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left z-10 order-2 lg:order-1 animate-slide-up">
               <span className="text-[#B7410E] font-bold tracking-widest uppercase text-sm mb-4 block">A Legacy on the Trails</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">About Us</h1>
               <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed font-medium">
                 A family legacy of Nordic skiing excellence spanning generations.
               </p>
            </div>
            {/* Image */}
            <div className="flex-1 relative order-1 lg:order-2">
               <div className="relative z-10">
                  <img 
                    src="https://nordicski.net/wp-content/uploads/2025/12/ea744fa435d157e7be2f8fcf1826da5b83093bdb-e1766759724484.png" 
                    alt="Wiik Family" 
                    className="rounded-[2rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 w-full max-w-lg mx-auto lg:max-w-full" 
                  />
               </div>
               {/* Decorative Element */}
               <div className="absolute top-10 right-10 w-full h-full bg-[#E66B08]/10 rounded-[2rem] -rotate-3 z-0"></div>
            </div>
         </div>
      </section>

      {/* The Legacy Section */}
      <section className="py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-16">
               <div className="md:w-1/3 flex justify-center">
                  <div className="w-full max-w-xs bg-slate-50 rounded-full p-12 shadow-inner">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/icons2-02-1.svg" alt="Legacy Icon" className="w-full h-auto opacity-90" />
                  </div>
               </div>
               <div className="md:w-2/3">
                  <h2 className="text-4xl font-bold text-[#534C3B] font-display mb-8">The Wiik Family Legacy</h2>
                  <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                     <p>Sven Wiik, a native of Sweden, immigrated to the United States in 1949 to be employed by Western State College as Professor of Health and Physical Education.</p>
                     <p>In 1960 he became the US Olympic Nordic coach. In 1968, he and his wife Birthe and daughter Birgitta moved to Steamboat Springs to build the Scandinavian Lodge and Mt. Werner Training Center.</p>
                     <p>For over 30 years, this facility drew athletes from around the world and enabled them to achieve their Olympic dreams with Sven's guidance.</p>
                     <p className="font-semibold text-[#534C3B]">The Wiik family expanded their operation to the Steamboat Ski Touring Center in 1980. Birgitta Wiik-Lindgren and her daughter Kajsa Lindgren currently run the center, continuing the family history.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Championships Section */}
      <section className="py-24 bg-[#F9F8F6] relative overflow-hidden">
         {/* Background pattern */}
         <div className="absolute top-0 right-0 p-20 opacity-[0.03] pointer-events-none">
            <Trophy className="w-96 h-96" />
         </div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-black text-[#534C3B] font-display mb-6">Championships & Achievement</h2>
               <p className="text-slate-500 max-w-3xl mx-auto text-lg">The Steamboat Ski Touring Center is entering its 40th year and has been the proud host of numerous prestigious events.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                 "Jr. Olympic Championships", "US Nordic Teams", 
                 "Nordic Combined Tryouts", "NCAA Championships",
                 "US Biathlon Teams", "Pre-Olympic Training Site",
                 "National Masters", "State HS Championships",
                 "World Class Training Area", "Local & Regional Races"
               ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col items-center justify-center text-center group hover:-translate-y-1">
                     <div className="w-12 h-12 bg-[#B7410E]/10 rounded-full flex items-center justify-center mb-4 text-[#B7410E] group-hover:bg-[#B7410E] group-hover:text-white transition-colors">
                        <Trophy className="h-6 w-6" />
                     </div>
                     <span className="font-bold text-[#534C3B] group-hover:text-black transition-colors">{item}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Expanding the Vision */}
      <section className="py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="order-2 lg:order-1">
                  <h2 className="text-4xl font-bold text-[#534C3B] font-display mb-8">Expanding the Vision</h2>
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                     In 2015 we expanded our operation to Haymaker Nordic Center, where you will find mellow terrain with great views of the Yampa Valley.
                  </p>
                  <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                     We know you will enjoy your visit to the Steamboat Ski Touring Center and Haymaker Nordic Center. You will find one of the Wiik-Lindgren's at both nordic centers, teaching lessons, serving lunch, or fitting you with the best equipment on the market. This is truly a Steamboat local family business!
                  </p>
                  <div className="text-2xl font-bold text-[#B7410E] font-display border-l-4 border-[#B7410E] pl-6 py-2 bg-orange-50/50 rounded-r-xl">
                     We will make your experience memorable! <br/>See you out on the trails!
                  </div>
               </div>
               <div className="order-1 lg:order-2">
                  <div className="relative">
                     <div className="absolute inset-0 bg-[#534C3B] rounded-3xl transform translate-x-4 translate-y-4 opacity-10"></div>
                     <img 
                       src="https://nordicski.net/wp-content/uploads/2025/12/6a338f457e0d5e7c4b8ca81a46af8c834d596c41-1024x681.png" 
                       alt="Expanding Vision" 
                       className="rounded-3xl shadow-xl w-full object-cover relative z-10"
                     />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-[#020617] text-white relative overflow-hidden">
         {/* Abstract BG */}
         <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#7B3F87] rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#E66B08] rounded-full blur-[100px]"></div>
         </div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-black font-display mb-6">Our Locations</h2>
               <p className="text-slate-400 text-lg">Two premier nordic skiing destinations in Steamboat Springs</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* SSTC */}
               <div className="bg-white text-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group h-full hover:-translate-y-2 transition-transform duration-500">
                  <div className="h-64 overflow-hidden relative">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/ba115dd6bd2574698682307f9d20a8b5303c543c-1024x681.png" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="SSTC" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                     <div className="absolute bottom-4 left-4 text-white font-bold flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> 1230 Steamboat Blvd
                     </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                     <h3 className="text-3xl font-black font-display mb-2 text-[#534C3B]">SSTC</h3>
                     <p className="text-xs font-bold text-[#B7410E] mb-4 uppercase tracking-widest">Steamboat Ski Touring Center</p>
                     <p className="text-slate-600 mb-8 flex-1 leading-relaxed">Our flagship location featuring world-class trails and facilities that have hosted Olympic athletes and championships for over 40 years.</p>
                     <Link to="/booking/tickets" className="inline-block w-full py-4 text-center border-2 border-[#534C3B] text-[#534C3B] font-bold rounded-xl hover:bg-[#534C3B] hover:text-white transition-colors uppercase tracking-wide text-sm">
                        Learn More
                     </Link>
                  </div>
               </div>

               {/* Haymaker */}
               <div className="bg-white text-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group h-full hover:-translate-y-2 transition-transform duration-500">
                  <div className="h-64 overflow-hidden relative">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/2d2ebcb609b6428c1bc54587e233cf25befff946-1024x512.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Haymaker" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                     <div className="absolute bottom-4 left-4 text-white font-bold flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> 34855 E US-40
                     </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                     <h3 className="text-3xl font-black font-display mb-2 text-[#534C3B]">Haymaker</h3>
                     <p className="text-xs font-bold text-[#B7410E] mb-4 uppercase tracking-widest">Haymaker Nordic Center</p>
                     <p className="text-slate-600 mb-8 flex-1 leading-relaxed">Our newest location offering mellow terrain and spectacular views of the Yampa Valley, perfect for beginners and families.</p>
                     <Link to="/booking/tickets" className="inline-block w-full py-4 text-center border-2 border-[#534C3B] text-[#534C3B] font-bold rounded-xl hover:bg-[#534C3B] hover:text-white transition-colors uppercase tracking-wide text-sm">
                        Learn More
                     </Link>
                  </div>
               </div>

               {/* Bruce's Trail */}
               <div className="bg-white text-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group h-full hover:-translate-y-2 transition-transform duration-500">
                  <div className="h-64 overflow-hidden relative">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/f5d7e04f0b4300d7090bcec7e3ea887a213a7c2c.png" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Bruce's Trail" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                     <div className="absolute bottom-4 left-4 text-white font-bold flex items-center gap-2">
                        <MapPin className="h-4 w-4" /> High Altitude
                     </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                     <h3 className="text-3xl font-black font-display mb-2 text-[#534C3B]">Bruce's Trail</h3>
                     <p className="text-xs font-bold text-[#B7410E] mb-4 uppercase tracking-widest">Early Season Access</p>
                     <p className="text-slate-600 mb-8 flex-1 leading-relaxed">This trail gives all skiers the opportunity to ski at high altitude during the early season before the Yampa Valley is coated in snow.</p>
                     <Link to="/booking/tickets" className="inline-block w-full py-4 text-center border-2 border-[#534C3B] text-[#534C3B] font-bold rounded-xl hover:bg-[#534C3B] hover:text-white transition-colors uppercase tracking-wide text-sm">
                        Learn More
                     </Link>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F9F8F6] rounded-[3rem] p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-16 border border-slate-100 shadow-xl overflow-hidden relative">
               <div className="lg:w-1/3 relative z-10">
                  <img src="https://nordicski.net/wp-content/uploads/2025/11/Layer_1.svg" alt="Ready to Ski" className="w-full max-w-sm mx-auto drop-shadow-md" />
               </div>
               <div className="lg:w-2/3 text-center lg:text-left relative z-10">
                  <h2 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-6">Ready to Hit the Trails?</h2>
                  <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                     Join thousands of nordic skiing enthusiasts who choose our world-class facilities. Enjoy the healthy and lifetime sport of Cross Country Skiing.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                     <Link to="/booking/lessons" className="px-8 py-4 bg-[#7B3F87] text-white rounded-xl font-bold hover:bg-[#6a3275] transition-all shadow-lg hover:-translate-y-1 text-center">
                        BOOK A LESSON
                     </Link>
                     <Link to="/booking/tickets" className="px-8 py-4 bg-[#AC4154] text-white rounded-xl font-bold hover:bg-[#963748] transition-all shadow-lg hover:-translate-y-1 text-center">
                        BUY TICKETS
                     </Link>
                     <Link to="/booking/rentals" className="px-8 py-4 bg-[#E66B08] text-white rounded-xl font-bold hover:bg-[#cf5f06] transition-all shadow-lg hover:-translate-y-1 text-center">
                        RENT GEAR
                     </Link>
                  </div>
               </div>
               
               {/* Decorative Circle */}
               <div className="absolute -right-20 -top-20 w-96 h-96 bg-white rounded-full opacity-50 blur-3xl"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;