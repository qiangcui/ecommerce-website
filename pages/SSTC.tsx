import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Calendar, AlertTriangle, ArrowRight, Snowflake, Mountain, Check, Navigation } from 'lucide-react';

const SSTC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-50 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left z-10 order-2 lg:order-1 animate-slide-up">
               <span className="text-[#B7410E] font-bold tracking-widest uppercase text-sm mb-4 block">Steamboat’s Historic Nordic Trails</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">Steamboat Ski Touring Center</h1>
               <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed font-medium mb-8">
                 Our flagship location with world-class trails and facilities located at the base of the Steamboat Ski Resort.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a href="https://www.google.com/maps/dir//Steamboat+Ski+Touring+Center+1230+Steamboat+Blvd+Steamboat+Springs,+CO+80487" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#534C3B] text-white rounded-xl font-bold hover:bg-[#3d382b] transition-all">
                     <MapPin className="h-5 w-5" /> Get Directions
                  </a>
                  <a href="tel:9708798180" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#534C3B] text-[#534C3B] rounded-xl font-bold hover:bg-[#534C3B] hover:text-white transition-all">
                     <Phone className="h-5 w-5" /> (970) 879-8180
                  </a>
               </div>
            </div>
            {/* Image */}
            <div className="flex-1 relative order-1 lg:order-2">
               <div className="relative z-10">
                  <img 
                    src="https://nordicski.net/wp-content/uploads/2025/12/ba115dd6bd2574698682307f9d20a8b5303c543c-1024x681.png" 
                    alt="SSTC Lodge" 
                    className="rounded-[2rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 w-full" 
                  />
               </div>
               {/* Decorative Element */}
               <div className="absolute top-10 right-10 w-full h-full bg-[#B7410E]/10 rounded-[2rem] -rotate-3 z-0"></div>
            </div>
         </div>
      </section>

      {/* Info Grid */}
      <section className="py-12 bg-white -mt-8 relative z-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <MapPin className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Location</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     1230 Steamboat Blvd<br/>
                     Steamboat Springs, CO 80477
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Clock className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Hours</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     Daily: 9 AM – 5 PM<br/>
                     <span className="text-xs opacity-70">Trails close at 4 PM on some days</span>
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Mail className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Contact</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     <a href="mailto:xcski@nordicski.net" className="hover:text-[#B7410E] transition-colors">xcski@nordicski.net</a><br/>
                     <a href="tel:9708798180" className="hover:text-[#B7410E] transition-colors">(970) 879-8180</a>
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Calendar className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Holidays</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     Xmas Eve/Day: 9 AM – 5 PM<br/>
                     New Year's: 9 AM – 4 PM
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Grooming Report & Intro */}
      <section className="py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12">
               {/* Grooming Card */}
               <div className="lg:w-1/3">
                  <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden sticky top-28">
                     <div className="bg-[#534C3B] text-white p-6">
                        <h3 className="text-xl font-bold font-display flex items-center gap-2">
                           <Snowflake className="h-5 w-5" /> Grooming Report
                        </h3>
                        <p className="text-sm opacity-80 mt-1">Last Updated: Feb 3rd</p>
                     </div>
                     <div className="p-6">
                        <div className="flex items-center justify-between mb-6">
                           <span className="font-bold text-slate-700">Condition</span>
                           <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold text-sm uppercase tracking-wide flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Good
                           </span>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl text-sm text-slate-600 leading-relaxed border border-slate-100">
                           <p className="mb-2 font-bold text-[#B7410E] uppercase text-xs tracking-widest">Special Notes</p>
                           FISH CREEK THRU THE TUNNEL AND TO THE SMALL BRIDGE TO KAJSA'S AND ELK VALLEY ARE GROOMED FOR SKATE AND CLASSIC. WE ARE DEALING WITH SPRING LIKE CONDITIONS AND DOING THE BEST WE CAN. BEST TIME TO SKI BEGINS AT 11 AM.
                        </div>
                     </div>
                  </div>
               </div>

               {/* Intro Text */}
               <div className="lg:w-2/3">
                  <h2 className="text-4xl font-black text-[#534C3B] font-display mb-6">About Steamboat Nordic Ski Center</h2>
                  <div className="prose prose-lg text-slate-600 mb-8">
                     <p>
                        Located at the base of the Steamboat Ski Resort, the Steamboat Ski Touring Center (SSTC) has been a cornerstone of Nordic skiing excellence since 1980. Our facility offers over 15 kilometers of meticulously groomed trails that wind through stunning mountain terrain.
                     </p>
                     <p>
                        From beginners to Olympic hopefuls, our trails and facilities have welcomed skiers of all abilities. The center has hosted numerous national championships, Olympic tryouts, and serves as a training ground for elite athletes from around the world.
                     </p>
                     <p>
                        We offer a full-service facility with a warming lodge, rental shop, professional instruction, and a retail shop to enhance your skiing experience.
                     </p>
                  </div>
                  <img 
                     src="https://nordicski.net/wp-content/uploads/2025/12/a5f26577cab4e98eecd1abef7560963c15301a0d-1024x783.png" 
                     alt="SSTC Map" 
                     className="w-full rounded-2xl shadow-lg"
                  />
               </div>
            </div>
         </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#020617] text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-black font-display mb-4">Services Offered</h2>
               <p className="text-slate-400 text-lg">Everything you need for a perfect day on the snow.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <Link to="/booking/tickets" className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group text-center hover:-translate-y-2 duration-300">
                  <div className="h-32 flex items-center justify-center mb-6">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/icons-01-1.svg" alt="Tickets" className="h-full w-auto" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 text-white">Trail Tickets</h3>
                  <p className="text-slate-400 text-sm mb-6">Daily and seasonal passes for all trails</p>
                  <span className="text-[#B7410E] font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">Get Passes</span>
               </Link>

               <Link to="/booking/lessons" className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group text-center hover:-translate-y-2 duration-300">
                  <div className="h-32 flex items-center justify-center mb-6">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/icons-02.svg" alt="Lessons" className="h-full w-auto" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 text-white">Lessons</h3>
                  <p className="text-slate-400 text-sm mb-6">Private and group instruction for all levels</p>
                  <span className="text-[#B7410E] font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">Book Lesson</span>
               </Link>

               <Link to="/booking/rentals" className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group text-center hover:-translate-y-2 duration-300">
                  <div className="h-32 flex items-center justify-center mb-6">
                     <img src="https://nordicski.net/wp-content/uploads/2025/11/icons2-03.svg" alt="Rentals" className="h-full w-auto" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 text-white">Gear Rental</h3>
                  <p className="text-slate-400 text-sm mb-6">Daily and seasonal equipment rentals</p>
                  <span className="text-[#B7410E] font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">Rent Equipment</span>
               </Link>

               <Link to="/shop" className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group text-center hover:-translate-y-2 duration-300">
                  <div className="h-32 flex items-center justify-center mb-6">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/Group-19343.svg" alt="Shop" className="h-full w-auto" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 text-white">Retail Shop</h3>
                  <p className="text-slate-400 text-sm mb-6">Visit SSTC in-store or browse online</p>
                  <span className="text-[#B7410E] font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">Shop Online</span>
               </Link>
            </div>
         </div>
      </section>

      {/* Backcountry Tours */}
      <section className="py-24 bg-[#F9F8F6]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
               <div>
                  <span className="text-[#B7410E] font-bold tracking-widest uppercase text-sm mb-2 block">Guided Adventures</span>
                  <h2 className="text-4xl font-black text-[#534C3B] font-display">Backcountry Tours</h2>
                  <p className="text-slate-600 mt-4 max-w-2xl">
                     Guided ski and snowshoe adventures in the Routt National Forest. Transportation, friendly guide, and equipment rentals provided!
                  </p>
               </div>
               <div className="bg-white px-6 py-3 rounded-xl border border-[#B7410E]/20 text-[#B7410E] font-bold flex items-center gap-3 mt-6 md:mt-0">
                  <AlertTriangle className="h-5 w-5" />
                  We require 2 weeks notice for tours!
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
               {/* Rabbit Ears */}
               <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-slate-100 flex flex-col group">
                  <div className="h-72 overflow-hidden">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/9fdd2e20903dc54bf2ce9e08eadecee8d1eb978e-1024x691.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Rabbit Ears" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                     <div className="flex justify-between items-start mb-4">
                        <h3 className="text-3xl font-black text-[#534C3B] font-display">Rabbit Ears Pass</h3>
                        <span className="bg-[#B7410E] text-white px-4 py-1.5 rounded-full font-bold text-lg shadow-sm">$215<span className="text-xs font-normal opacity-80">/pp</span></span>
                     </div>
                     <p className="text-slate-600 mb-6 flex-1 leading-relaxed">
                        Located at 10,000 feet in the Routt National Forest offering trail options for skiing or snowshoeing for a backcountry experience. We tailor a backcountry experience to you and your level of fitness and ability.
                     </p>
                     <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> West Summit Loop: 3.7 miles, moderate
                        </li>
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> Bruce's Trail: up to 3 miles, easy to moderate
                        </li>
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> North Walton Peak: 3 miles, moderate
                        </li>
                     </ul>
                     <a href="tel:9708798180" className="w-full py-4 rounded-xl border-2 border-[#534C3B] text-[#534C3B] font-bold text-center hover:bg-[#534C3B] hover:text-white transition-all uppercase text-sm tracking-wide">
                        Call to Book: (970) 879-8180
                     </a>
                  </div>
               </div>

               {/* Fish Creek Falls */}
               <div className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-slate-100 flex flex-col group">
                  <div className="h-72 overflow-hidden">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/016bcec561e210861b59575f5bd1a8f3a5446fd0-1.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Fish Creek Falls" />
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                     <div className="flex justify-between items-start mb-4">
                        <h3 className="text-3xl font-black text-[#534C3B] font-display">Fish Creek Falls</h3>
                        <span className="bg-[#B7410E] text-white px-4 py-1.5 rounded-full font-bold text-lg shadow-sm">$215<span className="text-xs font-normal opacity-80">/pp</span></span>
                     </div>
                     <p className="text-slate-600 mb-6 flex-1 leading-relaxed">
                        Fish Creek Falls is close to Steamboat Springs and lower in elevation than Rabbit Ears Pass. It offers great views of Fish Creek Canyon and the large frozen waterfall.
                     </p>
                     <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl mb-8 flex items-center gap-3 text-orange-800 font-bold text-sm">
                        <AlertTriangle className="h-5 w-5" /> Note: Snowshoe tour only
                     </div>
                     <ul className="space-y-3 mb-8">
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> Length: 1 to 5 miles
                        </li>
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> Difficulty: Easy to Moderate
                        </li>
                        <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                           <Mountain className="h-4 w-4 text-[#B7410E]" /> Views: Canyon & Waterfall
                        </li>
                     </ul>
                     <a href="tel:9708798180" className="w-full py-4 rounded-xl border-2 border-[#534C3B] text-[#534C3B] font-bold text-center hover:bg-[#534C3B] hover:text-white transition-all uppercase text-sm tracking-wide">
                        Call to Book: (970) 879-8180
                     </a>
                  </div>
               </div>
            </div>
            
            <p className="text-center text-slate-400 text-xs mt-12">
               Steamboat Ski Touring Center is a permittee of the Medicine Bow National Forest, an equal opportunity service employer.
            </p>
         </div>
      </section>

      {/* Waxing & Directions Split */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               
               {/* Waxing Services */}
               <div>
                  <h2 className="text-4xl font-black text-[#534C3B] font-display mb-4">Waxing Services</h2>
                  <p className="text-slate-600 mb-8">Professional ski waxing and tuning services to keep your equipment performing at its best. Drop-off service available.</p>
                  
                  <div className="space-y-4">
                     <div className="flex justify-between items-center p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#B7410E]/30 transition-colors">
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg">Hot Wax - Classic</h4>
                           <p className="text-sm text-slate-500">Includes base cleaning and waxing</p>
                        </div>
                        <span className="font-black text-xl text-[#B7410E]">$25</span>
                     </div>
                     <div className="flex justify-between items-center p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#B7410E]/30 transition-colors">
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg">Hot Wax - Skate</h4>
                           <p className="text-sm text-slate-500">Includes base cleaning and waxing</p>
                        </div>
                        <span className="font-black text-xl text-[#B7410E]">$25</span>
                     </div>
                     <div className="flex justify-between items-center p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#B7410E]/30 transition-colors">
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg">Full Tune & Wax</h4>
                           <p className="text-sm text-slate-500">Base repair and waxing</p>
                        </div>
                        <span className="font-black text-xl text-[#B7410E]">$45</span>
                     </div>
                     <div className="flex justify-between items-center p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-[#B7410E]/30 transition-colors">
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg">Pine Tar</h4>
                           <p className="text-sm text-slate-500">Seal and protect bases to vintage wooden skis</p>
                        </div>
                        <span className="font-black text-xl text-[#B7410E]">$45</span>
                     </div>
                  </div>
                  <div className="mt-8 p-6 bg-[#B7410E]/5 rounded-2xl border border-[#B7410E]/20 text-center">
                     <h5 className="font-bold text-[#B7410E] mb-2">Drop-off Service Available</h5>
                     <p className="text-sm text-slate-700">Leave your skis with us and we'll have them ready for pickup the next day.</p>
                  </div>
               </div>

               {/* Directions */}
               <div>
                  <h2 className="text-4xl font-black text-[#534C3B] font-display mb-8">Directions to SSTC</h2>
                  <div className="bg-[#F9F8F6] p-8 rounded-[2.5rem] relative">
                     {/* Steps Line */}
                     <div className="absolute left-12 top-10 bottom-10 w-0.5 bg-slate-200"></div>
                     
                     <div className="space-y-10 relative z-10">
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#534C3B] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">1</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#534C3B]">Exit US 40</h4>
                              <p className="text-slate-600">When arriving on US 40, exit onto Mt. Werner Road.</p>
                           </div>
                        </div>
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#534C3B] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">2</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#534C3B]">Turn Right</h4>
                              <p className="text-slate-600">Turn right onto Mt. Werner Road at stop sign.</p>
                           </div>
                        </div>
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#534C3B] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">3</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#534C3B]">Turn Left</h4>
                              <p className="text-slate-600">After 2 stop lights (about 0.2 miles), turn left onto Steamboat Blvd.</p>
                           </div>
                        </div>
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#B7410E] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">4</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#B7410E]">Arrive</h4>
                              <p className="text-slate-600">Stay on Steamboat Boulevard until you come to skiers crossing - we are the second right at the Steamboat Ski Touring Center sign.</p>
                           </div>
                        </div>
                     </div>
                     
                     <div className="mt-10 text-center">
                        <img src="https://nordicski.net/wp-content/uploads/2025/12/icons-01-3.svg" className="w-full max-w-[200px] mx-auto mb-6" alt="Directions" />
                        <a href="https://www.google.com/maps/dir//Steamboat+Ski+Touring+Center+1230+Steamboat+Blvd+Steamboat+Springs,+CO+80487" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 bg-white border border-slate-200 text-[#534C3B] font-bold rounded-xl hover:bg-[#534C3B] hover:text-white transition-colors shadow-sm">
                           Open in Google Maps
                        </a>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </section>
    </div>
  );
};

export default SSTC;