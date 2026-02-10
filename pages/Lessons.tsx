import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Clock, Calendar, Check, Users, User, ArrowRight, 
  Snowflake, Sun, Camera, Smile, Shirt, Info, AlertCircle, 
  Thermometer, Droplets, Glasses
} from 'lucide-react';
import { LESSON_PRODUCTS } from '../lessonsData';

const Lessons = () => {
  const [activeLocation, setActiveLocation] = useState<'SSTC' | 'Haymaker'>('SSTC');

  const locations = {
    SSTC: {
      name: "Steamboat Nordic Ski Center",
      shortName: "SSTC",
      description: "Our flagship location featuring world-class trails and facilities.",
    },
    Haymaker: {
      name: "Haymaker Nordic Center",
      shortName: "Haymaker",
      description: "Mellow terrain with spectacular Yampa Valley views.",
    }
  };

  const filteredLessons = LESSON_PRODUCTS.filter(l => l.location === activeLocation);
  const classicLessons = filteredLessons.filter(l => l.discipline === 'Classic');
  const skateLessons = filteredLessons.filter(l => l.discipline === 'Skate');

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#F9F8F6] overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 z-10 animate-slide-up">
               <span className="text-[#7B3F87] font-bold tracking-widest uppercase text-sm mb-4 block">Learn Nordic Skiing</span>
               <h1 className="text-5xl lg:text-7xl font-black text-[#534C3B] font-display mb-6 leading-tight">Nordic Ski Lessons</h1>
               <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
                 Choose from flexible options for single locations or access to both nordic centers. Perfect for every type of skier, from beginners to advanced racers.
               </p>
               <div className="flex gap-4">
                  <button 
                    onClick={() => document.getElementById('lesson-selector')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-4 bg-[#7B3F87] text-white rounded-xl font-bold hover:bg-[#63326d] transition-all shadow-lg hover:-translate-y-1"
                  >
                    View Lesson Options
                  </button>
               </div>
            </div>
            <div className="flex-1 relative">
               <img 
                 src="https://nordicski.net/wp-content/uploads/2025/11/Layer_1-4.svg" 
                 alt="Nordic Ski Lesson" 
                 className="w-full h-auto drop-shadow-2xl relative z-10"
               />
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#7B3F87]/5 rounded-full blur-3xl -z-0"></div>
            </div>
         </div>
      </section>

      {/* Location Selector */}
      <section id="lesson-selector" className="py-16 bg-white relative z-20 -mt-8 rounded-t-[3rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Select Location</h2>
            <div className="inline-flex bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => setActiveLocation('SSTC')}
                className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                  activeLocation === 'SSTC' 
                    ? 'bg-white text-[#7B3F87] shadow-md' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Steamboat Nordic Ski Center
              </button>
              <button
                onClick={() => setActiveLocation('Haymaker')}
                className={`px-8 py-3 rounded-xl font-bold text-sm transition-all ${
                  activeLocation === 'Haymaker' 
                    ? 'bg-white text-[#7B3F87] shadow-md' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Haymaker
              </button>
            </div>
            <p className="mt-4 text-slate-500 text-sm">
              Viewing lessons for: <span className="font-bold text-[#534C3B]">{locations[activeLocation].name}</span>
            </p>
          </div>

          {/* Classic Lessons */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-slate-200 flex-1"></div>
              <h3 className="text-2xl font-black text-[#534C3B] font-display uppercase tracking-wide">Classic Skiing Lessons</h3>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {classicLessons.map(lesson => (
                 <div key={lesson.id} className={`rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col ${lesson.type === 'Private' ? 'bg-[#7B3F87] text-white' : 'bg-white border-2 border-slate-100 text-slate-800'}`}>
                    <div className="mb-6">
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${lesson.type === 'Private' ? 'bg-white/20 text-white' : 'bg-[#7B3F87]/10 text-[#7B3F87]'}`}>
                          {lesson.type}
                       </span>
                       <h4 className={`text-2xl font-bold mt-3 font-display ${lesson.type !== 'Private' ? 'text-[#534C3B]' : ''}`}>{lesson.discipline} Lesson</h4>
                       <p className="opacity-80 text-sm mt-1">{locations[activeLocation].shortName}</p>
                    </div>
                    <div className="mb-8">
                       <span className={`text-5xl font-black ${lesson.type !== 'Private' ? 'text-[#534C3B]' : ''}`}>${lesson.prices[0].price}</span>
                       <span className="text-sm font-medium opacity-80 block mt-2">{lesson.prices[0].label}</span>
                    </div>
                    <ul className="space-y-3 mb-8 flex-1">
                       {lesson.includes.map((inc, i) => (
                          <li key={i} className="flex gap-3 text-sm">
                             <Check className={`h-5 w-5 shrink-0 ${lesson.type !== 'Private' ? 'text-[#7B3F87]' : ''}`} /> {inc}
                          </li>
                       ))}
                    </ul>
                    <Link to={`/lesson/${lesson.id}`} className={`w-full py-4 rounded-xl font-bold transition-colors text-center ${lesson.type === 'Private' ? 'bg-white text-[#7B3F87] hover:bg-slate-100' : 'bg-[#7B3F87] text-white hover:bg-[#63326d]'}`}>
                       Book {lesson.type}
                    </Link>
                 </div>
              ))}
            </div>
          </div>

          {/* Skate Lessons */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-slate-200 flex-1"></div>
              <h3 className="text-2xl font-black text-[#534C3B] font-display uppercase tracking-wide">Skate Skiing Lessons</h3>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
              {skateLessons.map(lesson => (
                 <div key={lesson.id} className={`rounded-3xl p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col ${lesson.type === 'Private' ? 'bg-[#7B3F87] text-white' : 'bg-white border-2 border-slate-100 text-slate-800'}`}>
                    <div className="mb-6">
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${lesson.type === 'Private' ? 'bg-white/20 text-white' : 'bg-[#7B3F87]/10 text-[#7B3F87]'}`}>
                          {lesson.type}
                       </span>
                       <h4 className={`text-2xl font-bold mt-3 font-display ${lesson.type !== 'Private' ? 'text-[#534C3B]' : ''}`}>{lesson.discipline} Lesson</h4>
                       <p className="opacity-80 text-sm mt-1">{locations[activeLocation].shortName}</p>
                    </div>
                    <div className="mb-8">
                       <span className={`text-5xl font-black ${lesson.type !== 'Private' ? 'text-[#534C3B]' : ''}`}>${lesson.prices[0].price}</span>
                       <span className="text-sm font-medium opacity-80 block mt-2">{lesson.prices[0].label}</span>
                    </div>
                    <ul className="space-y-3 mb-8 flex-1">
                       {lesson.includes.map((inc, i) => (
                          <li key={i} className="flex gap-3 text-sm">
                             <Check className={`h-5 w-5 shrink-0 ${lesson.type !== 'Private' ? 'text-[#7B3F87]' : ''}`} /> {inc}
                          </li>
                       ))}
                    </ul>
                    <Link to={`/lesson/${lesson.id}`} className={`w-full py-4 rounded-xl font-bold transition-colors text-center ${lesson.type === 'Private' ? 'bg-white text-[#7B3F87] hover:bg-slate-100' : 'bg-[#7B3F87] text-white hover:bg-[#63326d]'}`}>
                       Book {lesson.type}
                    </Link>
                 </div>
              ))}
              
              {skateLessons.length < 3 && (
                 <div className="bg-slate-50 rounded-3xl p-8 text-slate-800 border border-slate-100 flex flex-col justify-center text-center opacity-70">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                       <Users className="h-8 w-8 text-slate-400" />
                    </div>
                    <h4 className="text-lg font-bold text-[#534C3B] mb-2">Group Skate Lessons</h4>
                    <p className="text-sm text-slate-500">Currently unavailable. Please consider a semi-private lesson for your group.</p>
                 </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-black text-[#534C3B] font-display mb-4">Why Choose a Lesson?</h2>
               <p className="text-slate-500 max-w-2xl mx-auto">Experience the difference of professional instruction at two of Colorado's premier nordic skiing destinations.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="text-center p-6">
                  <div className="w-20 h-20 bg-[#7B3F87]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#7B3F87]">
                     <Smile className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-lg text-[#534C3B] mb-2">Friendly Instructors</h4>
                  <p className="text-sm text-slate-500">Learn from our experienced, patient, and enthusiastic team.</p>
               </div>
               <div className="text-center p-6">
                  <div className="w-20 h-20 bg-[#7B3F87]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#7B3F87]">
                     <MapPin className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-lg text-[#534C3B] mb-2">Two Locations</h4>
                  <p className="text-sm text-slate-500">Choose between Haymaker's open trails or SSTC's mountain setting.</p>
               </div>
               <div className="text-center p-6">
                  <div className="w-20 h-20 bg-[#7B3F87]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#7B3F87]">
                     <User className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-lg text-[#534C3B] mb-2">All Skill Levels</h4>
                  <p className="text-sm text-slate-500">From first-timers to advanced racers, we tailor instruction to you.</p>
               </div>
               <div className="text-center p-6">
                  <div className="w-20 h-20 bg-[#7B3F87]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#7B3F87]">
                     <ArrowRight className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-lg text-[#534C3B] mb-2">Fast Results</h4>
                  <p className="text-sm text-slate-500">See improvement with our proven teaching methods and feedback.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Lesson Info & What to Bring */}
      <section className="py-24 bg-[#F9F8F6]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
               
               {/* Left: Info */}
               <div>
                  <h3 className="text-3xl font-black text-[#534C3B] font-display mb-8">Lesson Information</h3>
                  
                  <div className="space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-5">
                        <div className="bg-[#7B3F87] w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white">
                           <Clock className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg mb-1">Arrival Time</h4>
                           <p className="text-slate-600 text-sm">Please arrive a minimum of <span className="font-bold">15 minutes early</span> to your lesson. All lessons are 1 hr 15 min long.</p>
                        </div>
                     </div>

                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-5">
                        <div className="bg-[#E66B08] w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white">
                           <Users className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg mb-1">Group Lessons</h4>
                           <p className="text-slate-600 text-sm">Start at <span className="font-bold">10:00 AM</span> at both locations.</p>
                        </div>
                     </div>

                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-5">
                        <div className="bg-[#AC4154] w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-white">
                           <User className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="font-bold text-[#534C3B] text-lg mb-1">Private & Semi-Private</h4>
                           <p className="text-slate-600 text-sm">Start at <span className="font-bold">11:30 AM</span> and <span className="font-bold">1:00 PM</span> at both locations.</p>
                        </div>
                     </div>
                  </div>

                  <div className="mt-12 bg-slate-100 p-8 rounded-3xl">
                     <h4 className="font-bold text-[#534C3B] mb-4 flex items-center gap-2"><Info className="h-5 w-5" /> Booking Policy</h4>
                     <ul className="space-y-3 text-sm text-slate-600 font-medium">
                        <li className="flex gap-3"><Check className="h-4 w-4 text-[#7B3F87]" /> Book at least 24 hours in advance</li>
                        <li className="flex gap-3"><Check className="h-4 w-4 text-[#7B3F87]" /> 24-hour cancellation policy</li>
                        <li className="flex gap-3"><Check className="h-4 w-4 text-[#7B3F87]" /> No refund for weather cancellations</li>
                        <li className="flex gap-3"><Check className="h-4 w-4 text-[#7B3F87]" /> Equipment rented separately</li>
                        <li className="flex gap-3"><Check className="h-4 w-4 text-[#7B3F87]" /> Semi-private allows you to add more people</li>
                     </ul>
                  </div>
               </div>

               {/* Right: What to Bring */}
               <div>
                  <h3 className="text-3xl font-black text-[#534C3B] font-display mb-8">What to Bring</h3>
                  <div className="grid grid-cols-2 gap-4">
                     {[
                        { icon: Shirt, title: "Thin Layers", desc: "Dress in multiple thin layers. You will get warm!" },
                        { icon: Thermometer, title: "Gloves", desc: "Waterproof gloves or mittens are essential." },
                        { icon: Glasses, title: "Sun Protection", desc: "Sunglasses and sunscreen. The sun is strong!" },
                        { icon: Droplets, title: "Water & Snacks", desc: "Stay hydrated and energized on the trails." },
                        { icon: Camera, title: "Camera", desc: "Capture the beautiful mountain memories." },
                        { icon: Smile, title: "Positive Attitude", desc: "Bring your sense of adventure!" },
                     ].map((item, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 text-center hover:shadow-md transition-shadow">
                           <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-[#7B3F87]">
                              <item.icon className="h-6 w-6" />
                           </div>
                           <h5 className="font-bold text-[#534C3B] text-sm mb-1">{item.title}</h5>
                           <p className="text-xs text-slate-500 leading-tight">{item.desc}</p>
                        </div>
                     ))}
                  </div>
                  
                  <div className="mt-8 bg-[#7B3F87]/10 p-6 rounded-2xl border border-[#7B3F87]/20 flex items-start gap-4">
                     <AlertCircle className="h-6 w-6 text-[#7B3F87] shrink-0 mt-0.5" />
                     <div>
                        <h5 className="font-bold text-[#534C3B] text-sm mb-1">Helmet Policy</h5>
                        <p className="text-sm text-slate-600">No, you do not need to bring a helmet, but if you feel most comfortable wearing one, please feel free to bring it.</p>
                     </div>
                  </div>
                   <div className="mt-4 bg-[#7B3F87]/10 p-6 rounded-2xl border border-[#7B3F87]/20 flex items-start gap-4">
                     <AlertCircle className="h-6 w-6 text-[#7B3F87] shrink-0 mt-0.5" />
                     <div>
                        <h5 className="font-bold text-[#534C3B] text-sm mb-1">Rentals & Passes</h5>
                        <p className="text-sm text-slate-600">If you rent skis, you still need a trail pass. If you have your own equipment, you may certainly use it.</p>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </section>
    </div>
  );
};

export default Lessons;