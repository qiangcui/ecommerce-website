import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Calendar, AlertTriangle, ArrowRight, Snowflake, Dog, Ban, Info, Check, ShieldAlert } from 'lucide-react';

const Haymaker = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-50 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left z-10 order-2 lg:order-1 animate-slide-up">
               <span className="text-[#B7410E] font-bold tracking-widest uppercase text-sm mb-4 block">Wide-Open Yampa Valley Views</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">Haymaker Nordic Center</h1>
               <p className="text-xl lg:text-2xl text-slate-600 leading-relaxed font-medium mb-8">
                 Mellow terrain with spectacular Yampa Valley views, located just minutes from downtown Steamboat Springs.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a href="https://www.google.com/maps/place/Haymaker+Nordic+Center/@40.4249971,-106.8197988,1448m/data=!3m2!1e3!4b1!4m6!3m5!1s0x87426dee1396615d:0xbb04184eaf88de42!8m2!3d40.4249972!4d-106.8149279" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#534C3B] text-white rounded-xl font-bold hover:bg-[#3d382b] transition-all">
                     <MapPin className="h-5 w-5" /> Get Directions
                  </a>
                  <a href="tel:9708799444" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#534C3B] text-[#534C3B] rounded-xl font-bold hover:bg-[#534C3B] hover:text-white transition-all">
                     <Phone className="h-5 w-5" /> (970) 879-9444
                  </a>
               </div>
            </div>
            {/* Image */}
            <div className="flex-1 relative order-1 lg:order-2">
               <div className="relative z-10">
                  <img 
                    src="https://nordicski.net/wp-content/uploads/2025/12/2d2ebcb609b6428c1bc54587e233cf25befff946-1024x512.jpg" 
                    alt="Haymaker Lodge" 
                    className="rounded-[2rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 w-full object-cover h-[400px]" 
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
                     34855 E US-40<br/>
                     Steamboat Springs, CO 80487
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Clock className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Hours</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     Daily: 9 AM – 4 PM<br/>
                     <span className="text-xs opacity-70">Trails close at 4 PM</span>
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Mail className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Contact</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     <a href="mailto:xcski@nordicski.net" className="hover:text-[#B7410E] transition-colors">xcski@nordicski.net</a><br/>
                     <a href="tel:9708799444" className="hover:text-[#B7410E] transition-colors">(970) 879-9444</a>
                  </p>
               </div>
               <div className="bg-[#F9F8F6] p-6 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3 mb-3 text-[#B7410E]">
                     <Calendar className="h-6 w-6" />
                     <h3 className="font-bold font-display text-lg">Holidays</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                     Xmas Eve: 9-12 PM<br/>
                     Xmas Day: CLOSED<br/>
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
                           ALL TRAILS HAVE BEEN GROOMED FOR CLASSIC SKIING ONLY! We are dealing with spring like conditions so the best time to ski is at 11am. NO DOGS TODAY! SNOWSHOEING TODAY! LUNCH IS BEING SERVED IN THE RESTAURANT BEGINING AT NOON!
                        </div>
                     </div>
                  </div>
               </div>

               {/* Intro Text */}
               <div className="lg:w-2/3">
                  <h2 className="text-4xl font-black text-[#534C3B] font-display mb-6">About Haymaker</h2>
                  <div className="prose prose-lg text-slate-600 mb-8">
                     <p>
                        Established in 2015, Haymaker Nordic Center is our newest location, offering a more relaxed skiing experience with breathtaking views of the Yampa Valley. Located just minutes from downtown Steamboat Springs, Haymaker provides easy access to quality Nordic skiing.
                     </p>
                     <p>
                        Our trails feature gentler terrain ideal for beginners, families, and those looking for a more leisurely ski experience. The open meadows and rolling hills provide perfect learning conditions while still offering enough variety to keep experienced skiers engaged.
                     </p>
                     <p>
                        Haymaker is also home to our dog-friendly trails, making it the perfect destination for those who want to bring their four-legged companions along for the adventure.
                     </p>
                  </div>
                  <img 
                     src="https://nordicski.net/wp-content/uploads/2025/12/95aae1d7e3c0913c9032fc1c2d4ec8b8414d8d2a-1024x680.png" 
                     alt="Haymaker Scenery" 
                     className="w-full rounded-2xl shadow-lg"
                  />
               </div>
            </div>
         </div>
      </section>

      {/* Dog Rules Section */}
      <section className="py-24 bg-[#F9F8F6]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center mb-16">
               <span className="text-[#B7410E] font-bold tracking-widest uppercase text-sm mb-2 block">Dog Policy</span>
               <h2 className="text-4xl md:text-5xl font-black text-[#534C3B] font-display mb-4">Haymaker Dog Rules</h2>
               <p className="text-slate-600 text-lg max-w-2xl mx-auto">Just a friendly reminder for you and your fuzzy friends... so we can all be safe and happy!</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-start">
               
               {/* Left Column: Image & Days */}
               <div className="lg:w-1/2 space-y-8">
                  <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/Group-19346.svg" alt="Dog Zones Map" className="w-full h-auto" />
                  </div>
                  
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-center text-center">
                     <h4 className="font-bold text-[#534C3B] text-xl mb-4 flex items-center justify-center gap-2">
                        <span className="bg-[#B7410E] p-2 rounded-lg text-white"><Calendar className="h-5 w-5" /></span>
                        DOG DAYS
                     </h4>
                     <p className="text-slate-700 font-bold text-2xl leading-relaxed mb-2 text-[#B7410E]">
                        Sunday, Monday, Wednesday, <br className="hidden md:block"/>Thursday and Friday
                     </p>
                     <p className="text-slate-400 text-sm italic">These days are subject to change. Dogs will not be allowed during event days.</p>
                  </div>
               </div>

               {/* Right Column: Warning & Breeds */}
               <div className="lg:w-1/2">
                  <div className="bg-red-50 border-2 border-red-100 rounded-3xl p-8 shadow-sm">
                     <h3 className="text-3xl font-black text-red-700 font-display mb-4 flex items-center gap-3">
                        <ShieldAlert className="h-8 w-8" /> Warning!
                     </h3>
                     <p className="text-red-900 font-bold text-lg mb-6 leading-relaxed">
                        Haymaker Nordic Center insurance no longer has any coverage for any dogs or dog related activities or events.
                     </p>
                     <p className="text-slate-800 mb-8 font-medium bg-white/50 p-4 rounded-xl border border-red-100">
                        You are now responsible to insure your dog. Dogs are most likely insured under your homeowner’s policy.
                     </p>
                     
                     <div className="bg-white p-6 rounded-2xl border border-red-100 mb-6 shadow-sm">
                        <p className="text-slate-700 mb-4 text-sm font-bold border-b border-red-50 pb-2">It has been brought to our attention that the following breeds may not be covered by homeowners’ policies:</p>
                        <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-red-600 font-bold">
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Doberman Pincher</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Pit Bull</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Rottweiler</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Chow Chow</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Wolf Dog/Hybrids</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Presa Canario</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Akita</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> German Shepard</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Husky</li>
                           <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Mastiff</li>
                        </ul>
                     </div>
                     
                     <p className="text-red-800 text-sm font-bold italic text-center">
                        Use at your own risk. We are not responsible for incidents between dogs and the public. It is your responsibility to provide insurance for your dog.
                     </p>
                  </div>
               </div>
            </div>
            
            {/* Rules List */}
            <div className="mt-24 pt-12 border-t border-slate-200">
               <div className="flex flex-col md:flex-row gap-16 items-center">
                  <div className="md:w-1/3">
                     <img src="https://nordicski.net/wp-content/uploads/2025/12/Group-19344.svg" alt="Happy Dog" className="w-full h-auto drop-shadow-xl" />
                  </div>
                  <div className="md:w-2/3">
                     <h3 className="text-3xl font-black text-[#534C3B] font-display mb-8">Official Dog Rules</h3>
                     <div className="grid grid-cols-1 gap-4">
                        {[
                           "Dogs are not allowed in the Haymaker Building.",
                           "All Dogs MUST be leashed in the parking lot, around the building and on the trail in the “On Leash Zone”.",
                           "If your dog will be skiing off leash in the “Leash not required Zone” they must be under strict verbal commands.",
                           "All dogs MUST have a collar with identifying information.",
                           "All dog waste MUST be picked up and deposited in a trash can.",
                           "Ski Jouring will not be allowed for the remainder of the season. We apologize."
                        ].map((rule, i) => (
                           <div key={i} className="flex gap-5 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow items-start">
                              <div className="shrink-0 w-8 h-8 bg-[#B7410E] rounded-full flex items-center justify-center text-white font-bold text-sm mt-0.5">
                                 {i + 1}
                              </div>
                              <p className="text-slate-700 font-medium text-base leading-relaxed">{rule}</p>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
               
               {/* Footer / CTA of Section */}
               <div className="mt-20 text-center max-w-4xl mx-auto space-y-8">
                  <div className="bg-[#B7410E]/5 p-10 rounded-[2.5rem] border border-[#B7410E]/10">
                     <h4 className="text-2xl font-bold text-[#534C3B] mb-4">Well-behaved dogs are always welcome with a valid season or daily pass.</h4>
                     <p className="text-slate-600 text-lg mb-6">To ensure the future of dogs on the trail at Haymaker Nordic Center these rules must be followed. Picking up dogs’ waste is a crucial step to ensure the safety and enjoyment to all customers.</p>
                     <div className="inline-block bg-red-50 text-red-700 px-6 py-2 rounded-lg text-sm font-bold border border-red-100">
                        Should my dog and I not follow these rules, both the dog and human pass may be revoked.
                     </div>
                  </div>
                  
                  <h3 className="text-3xl font-black text-[#534C3B] font-display">Thank you for doing your part to keep us all safe and happy!</h3>
                  
                  <Link to="/booking/tickets?type=dog" className="inline-flex items-center gap-3 px-12 py-5 bg-[#534C3B] text-white rounded-full font-bold text-lg hover:bg-[#3d382b] transition-all shadow-xl hover:-translate-y-1 hover:shadow-2xl">
                     <Dog className="h-6 w-6" /> GET HAYMAKER DOG PASS
                  </Link>
               </div>
            </div>
         </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#020617] text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-black font-display mb-4">Services Offered</h2>
               <p className="text-slate-400 text-lg">On-site services and amenities at Haymaker.</p>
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
                  <p className="text-slate-400 text-sm mb-6">Visit Haymaker in-store or browse online</p>
                  <span className="text-[#B7410E] font-bold uppercase text-xs tracking-widest group-hover:text-white transition-colors">Shop Online</span>
               </Link>
            </div>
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
                  <h2 className="text-4xl font-black text-[#534C3B] font-display mb-8">Directions to Haymaker</h2>
                  <div className="bg-[#F9F8F6] p-8 rounded-[2.5rem] relative">
                     {/* Steps Line */}
                     <div className="absolute left-12 top-10 bottom-10 w-0.5 bg-slate-200"></div>
                     
                     <div className="space-y-10 relative z-10">
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#534C3B] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">1</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#534C3B]">From Steamboat Area</h4>
                              <p className="text-slate-600">When arriving to the Steamboat area on US 40, Haymaker Nordic Center is on the left just after to the Colorado 131 intersection.</p>
                           </div>
                        </div>
                        <div className="flex gap-6">
                           <div className="w-10 h-10 rounded-full bg-[#B7410E] text-white flex items-center justify-center font-bold shrink-0 shadow-lg border-4 border-[#F9F8F6]">2</div>
                           <div className="pt-2">
                              <h4 className="font-bold text-lg text-[#B7410E]">Arrive</h4>
                              <p className="text-slate-600">34855 E US-40, Steamboat Springs, CO 80487</p>
                           </div>
                        </div>
                     </div>
                     
                     <div className="mt-10 text-center">
                        <img src="https://nordicski.net/wp-content/uploads/2025/12/icons-01-3.svg" className="w-full max-w-[200px] mx-auto mb-6" alt="Directions" />
                        <a href="https://www.google.com/maps/place/Haymaker+Nordic+Center/@40.4249971,-106.8197988,1448m" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 bg-white border border-slate-200 text-[#534C3B] font-bold rounded-xl hover:bg-[#534C3B] hover:text-white transition-colors shadow-sm">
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

export default Haymaker;