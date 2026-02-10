
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User as UserIcon, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Detect scroll for styling changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'SSTC', path: '/sstc-info' },
    { name: 'Haymaker', path: '/haymaker-info' },
  ];

  // Specific colors extracted from requirements
  const actionLinks = [
    { 
      name: 'Online Shop', 
      path: '/shop', 
      borderColor: 'border-[#534C3B]', 
      textColor: 'text-[#534C3B]', 
      hoverBg: 'hover:bg-[#534C3B]' 
    },
    { 
      name: 'Lessons', 
      path: '/booking/lessons', 
      borderColor: 'border-[#7B3F87]', 
      textColor: 'text-[#7B3F87]', 
      hoverBg: 'hover:bg-[#7B3F87]' 
    },
    { 
      name: 'Trail Tickets', 
      path: '/booking/tickets', 
      borderColor: 'border-[#AC4154]', 
      textColor: 'text-[#AC4154]', 
      hoverBg: 'hover:bg-[#AC4154]' 
    },
    { 
      name: 'Gear Rentals', 
      path: '/booking/rentals', 
      borderColor: 'border-[#E66B08]', 
      textColor: 'text-[#E66B08]', 
      hoverBg: 'hover:bg-[#E66B08]' 
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Determine dashboard link
  const getDashboardLink = () => {
    if (!user) return '/login';
    return user.role === 'merchant' ? '/dashboard/merchant' : '/dashboard/customer';
  };

  return (
    <div className="flex flex-col w-full z-50 fixed top-0 left-0 right-0 font-sans">
      {/* Top Bar - Sleek Dark Design */}
      <div className={`bg-[#0F172A] text-slate-300 transition-all duration-300 overflow-hidden ${isScrolled ? 'h-0 py-0' : 'h-10 py-2'} hidden lg:block`}>
        <div className="max-w-[1480px] mx-auto px-6 lg:px-8 flex justify-between items-center text-[11px] font-semibold tracking-wide h-full uppercase">
          <div className="flex items-center gap-6">
            <a href="mailto:xcski@nordicski.net" className="flex items-center gap-2 hover:text-white transition-colors group">
              <Mail className="h-3.5 w-3.5 text-[#B7410E] group-hover:text-white transition-colors" />
              <span>xcski@nordicski.net</span>
            </a>
            <span className="text-slate-700">|</span>
            <a href="tel:9708798180" className="flex items-center gap-2 hover:text-white transition-colors group">
              <Phone className="h-3.5 w-3.5 text-[#B7410E] group-hover:text-white transition-colors" />
              <span>SSTC: (970) 879-8180</span>
            </a>
            <span className="text-slate-700">|</span>
            <a href="tel:9708799444" className="flex items-center gap-2 hover:text-white transition-colors group">
               <Phone className="h-3.5 w-3.5 text-[#B7410E] group-hover:text-white transition-colors" />
               <span>Haymaker: (970) 879-9444</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
             <a href="#" className="hover:text-white transition-transform hover:-translate-y-0.5"><Facebook className="h-3.5 w-3.5" /></a>
             <a href="#" className="hover:text-white transition-transform hover:-translate-y-0.5"><Twitter className="h-3.5 w-3.5" /></a>
             <a href="#" className="hover:text-white transition-transform hover:-translate-y-0.5"><Instagram className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={`w-full transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-lg shadow-md border-slate-200 py-3' 
            : 'bg-white border-transparent py-5 lg:py-6'
        }`}
      >
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-8">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 relative z-20">
              <img 
                src="https://nordicski.net/wp-content/uploads/2025/11/Frame-71.svg" 
                alt="Nordic Peak Outfitters" 
                className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-12' : 'h-16 lg:h-20'}`}
              />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center justify-end flex-1 gap-6">
              {/* Text Links */}
              <nav className="flex items-center gap-8 mr-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-base font-bold uppercase tracking-wider transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-[#B7410E] after:transition-all hover:after:w-full ${
                      isActive(link.path) ? 'text-[#B7410E] after:w-full' : 'text-slate-600 hover:text-[#B7410E]'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              
              <div className="h-8 w-px bg-slate-200"></div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {actionLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`
                      text-sm font-extrabold px-6 py-3.5 rounded-full border-2 
                      transition-all duration-300 whitespace-nowrap uppercase tracking-wide
                      ${link.borderColor} ${link.textColor} ${link.hoverBg} hover:text-white
                      hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0
                    `}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile/Tablet Icons */}
            <div className="flex items-center gap-6 xl:ml-0">
              {user ? (
                <div className="hidden md:flex items-center gap-3 border-l border-slate-200 pl-6">
                    <Link to={getDashboardLink()} className="text-xs font-bold text-slate-800 block hover:text-[#B7410E]">
                      {user.name} 
                      <span className="block text-[9px] text-slate-400 font-normal uppercase">{user.role}</span>
                    </Link>
                    <button onClick={logout} className="text-slate-400 hover:text-red-500"><UserIcon className="h-5 w-5" /></button>
                </div>
              ) : (
                <Link to="/login" className="text-slate-600 hover:text-[#B7410E] transition-colors hidden md:block">
                  <UserIcon className="h-5 w-5" />
                </Link>
              )}
              
              <Link to="/cart" className="relative text-slate-600 hover:text-[#B7410E] transition-colors group">
                <ShoppingCart className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#B7410E] text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-sm ring-2 ring-white">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="xl:hidden p-2 text-slate-700 hover:text-[#B7410E] transition-colors"
              >
                {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white/98 backdrop-blur-xl absolute w-full left-0 top-full z-40 shadow-2xl h-[calc(100vh-80px)] overflow-y-auto pb-24 border-t border-slate-100">
            <div className="px-6 py-8 space-y-8">
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Menu</p>
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-2xl font-bold font-display text-slate-800 hover:text-[#B7410E] py-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {user && (
                 <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">My Account</p>
                    <Link to={getDashboardLink()} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-lg font-bold text-[#B7410E] mb-2">
                       <UserIcon className="h-5 w-5" /> Dashboard ({user.role})
                    </Link>
                    <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-sm font-medium text-red-500">Sign Out</button>
                 </div>
              )}

              <div className="space-y-4 pt-6 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Book Now</p>
                <div className="grid grid-cols-1 gap-3">
                  {actionLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block w-full text-center py-4 rounded-xl font-bold border-2 text-sm uppercase tracking-wide ${link.borderColor} ${link.textColor}`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-slate-200">
                 <div className="space-y-4 text-slate-600">
                    <a href="mailto:xcski@nordicski.net" className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#B7410E]"><Mail className="h-5 w-5" /></div>
                      <span className="font-medium">xcski@nordicski.net</span>
                    </a>
                    <a href="tel:9708798180" className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#B7410E]"><Phone className="h-5 w-5" /></div>
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase">SSTC</span>
                        <span className="font-bold text-slate-900">(970) 879-8180</span>
                      </div>
                    </a>
                    <a href="tel:9708799444" className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#B7410E]"><Phone className="h-5 w-5" /></div>
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase">Haymaker</span>
                         <span className="font-bold text-slate-900">(970) 879-9444</span>
                      </div>
                    </a>
                 </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
