import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-surface min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl font-black text-primary mb-4 font-display">Get in Touch</h1>
          <p className="text-xl text-slate-500">Have questions about gear, trails, or lessons? We're here to help you get out on the snow.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-primary mb-8 font-display">Contact Information</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Our Location</h4>
                    <p className="text-slate-500 mt-1 leading-relaxed">123 Snowflake Lane<br />Nordic Valley, CO 80424</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Phone</h4>
                    <p className="text-slate-500 mt-1">+1 (555) 123-4567</p>
                    <p className="text-xs text-slate-400 mt-1 font-medium bg-slate-100 inline-block px-2 py-1 rounded">Mon-Sun: 8am - 6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Email</h4>
                    <p className="text-slate-500 mt-1">info@nordicpeak.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-64 bg-slate-200 rounded-3xl overflow-hidden relative shadow-inner">
               {/* Placeholder Map */}
               <img src="https://picsum.photos/800/400?grayscale&blur=2" className="w-full h-full object-cover opacity-60 grayscale" alt="Map" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-white/90 px-6 py-3 rounded-xl font-bold text-slate-800 backdrop-blur-md shadow-sm border border-white/50">
                    Visit Our Shop
                  </span>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-primary mb-8 font-display">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="you@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Subject</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="How can we help?" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all focus:bg-white" placeholder="Tell us more..."></textarea>
              </div>

              <button type="button" className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200 hover:shadow-xl hover:-translate-y-0.5">
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;