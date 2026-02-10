import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#F3F0EA] text-[#534C3B] pt-24 border-t border-[#D5D0C4] font-sans">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">
            
            {/* SSTC Info */}
            <div className="space-y-6">
               <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-1">
                     <img src="https://nordicski.net/wp-content/uploads/2025/11/Group-1.png" alt="SSTC" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-lg font-black font-display text-[#534C3B] leading-tight">Steamboat Ski <br/>Touring Center</h3>
               </div>
               <div className="space-y-3 pl-2 border-l-2 border-[#B7410E]/20">
                  <p className="text-sm font-medium leading-relaxed">1230 Steamboat Boulevard,<br/>Steamboat Springs, CO 80477</p>
                  <a href="https://goo.gl/maps/xyz" target="_blank" rel="noreferrer" className="text-[#B7410E] font-bold uppercase text-xs tracking-widest hover:underline flex items-center gap-2">
                     <MapPin className="h-3 w-3" /> View location
                  </a>
               </div>
            </div>

            {/* Haymaker Info */}
            <div className="space-y-6">
               <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-1">
                     <img src="https://nordicski.net/wp-content/uploads/2025/11/haymaker.svg" alt="Haymaker" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="text-lg font-black font-display text-[#534C3B] leading-tight">Haymaker <br/>Nordic Center</h3>
               </div>
               <div className="space-y-3 pl-2 border-l-2 border-[#B7410E]/20">
                  <p className="text-sm font-medium leading-relaxed">34855 E US-40,<br/>Steamboat Springs, CO 80487</p>
                  <a href="https://goo.gl/maps/abc" target="_blank" rel="noreferrer" className="text-[#B7410E] font-bold uppercase text-xs tracking-widest hover:underline flex items-center gap-2">
                     <MapPin className="h-3 w-3" /> View location
                  </a>
               </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-6">
                  <h4 className="font-bold text-[#534C3B] uppercase tracking-widest text-xs border-b border-[#D5D0C4] pb-2">LESSONS</h4>
                  <ul className="space-y-4">
                     <li><Link to="/booking/lessons?loc=sstc" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">SSTC Lessons</Link></li>
                     <li><Link to="/booking/lessons?loc=haymaker" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Haymaker Lessons</Link></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="font-bold text-[#534C3B] uppercase tracking-widest text-xs border-b border-[#D5D0C4] pb-2">TICKETS</h4>
                  <ul className="space-y-4">
                     <li><Link to="/booking/tickets" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Daily Trail Tickets</Link></li>
                     <li><Link to="/booking/tickets" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Multi-Day Tickets</Link></li>
                     <li><Link to="/booking/tickets" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Season Passes</Link></li>
                  </ul>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-6">
                  <h4 className="font-bold text-[#534C3B] uppercase tracking-widest text-xs border-b border-[#D5D0C4] pb-2">RENTALS</h4>
                  <ul className="space-y-4">
                     <li><Link to="/booking/rentals" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Daily Packages</Link></li>
                     <li><Link to="/booking/rentals" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Seasonal Gear</Link></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="font-bold text-[#534C3B] uppercase tracking-widest text-xs border-b border-[#D5D0C4] pb-2">POLICIES</h4>
                  <ul className="space-y-4">
                     <li><Link to="/terms" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Terms & Conditions</Link></li>
                     <li><Link to="/shipping" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Shipping & Returns</Link></li>
                     <li><Link to="/privacy" className="text-[#B7410E] hover:text-[#534C3B] transition-colors font-bold text-sm block">Privacy Policy</Link></li>
                  </ul>
               </div>
            </div>

         </div>
         
         <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="max-w-2xl">
                <p className="text-2xl md:text-3xl font-display font-bold text-[#534C3B] mb-6 leading-tight">
                   Two premier nordic skiing destinations in Steamboat Springs, Colorado.
                </p>
                <a href="mailto:xcski@nordicski.net" className="inline-flex items-center gap-3 text-xl font-bold text-[#B7410E] hover:text-[#534C3B] transition-colors">
                   <Mail className="h-6 w-6" /> xcski@nordicski.net
                </a>
            </div>
            
            <div className="flex flex-col items-end gap-4">
               <span className="font-bold text-[#534C3B] text-xs tracking-widest uppercase">FOLLOW US</span>
               <div className="flex gap-4">
                   <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#B7410E] hover:bg-[#B7410E] hover:text-white transition-all shadow-sm"><Facebook className="h-5 w-5" /></a>
                   <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#B7410E] hover:bg-[#B7410E] hover:text-white transition-all shadow-sm"><Instagram className="h-5 w-5" /></a>
                   <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#B7410E] hover:bg-[#B7410E] hover:text-white transition-all shadow-sm"><Twitter className="h-5 w-5" /></a>
               </div>
            </div>
         </div>
        
         <div className="py-8 border-t border-[#D5D0C4] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-wide text-[#534C3B]/60">
            <p>&copy; {new Date().getFullYear()} Nordic Peak Outfitters. All rights reserved.</p>
            <div className="flex gap-8">
                <Link to="/privacy" className="hover:text-[#534C3B]">Privacy</Link>
                <Link to="/terms" className="hover:text-[#534C3B]">Terms</Link>
                <Link to="/sitemap" className="hover:text-[#534C3B]">Sitemap</Link>
            </div>
         </div>
      </div>
    </footer>
  );
};

export default Footer;