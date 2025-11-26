import React from 'react';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 pt-20 pb-10 border-t border-navy-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="logo-gold-footer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#d4af37" />
                    <stop offset="50%" stopColor="#fce288" />
                    <stop offset="100%" stopColor="#b08d20" />
                  </linearGradient>
                </defs>
                <path d="M20 10 L40 10 L50 60 L60 10 L80 10 L55 95 L45 95 Z" fill="url(#logo-gold-footer)" stroke="#b08d20" strokeWidth="1" />
                <circle cx="30" cy="22" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="36" cy="42" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="43" cy="67" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="70" cy="22" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="64" cy="42" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="57" cy="67" r="3" fill="white" fillOpacity="0.8" />
              </svg>
              <span className="text-lg font-serif font-bold text-white tracking-wider">LAPTOP GURUS</span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering executives and businesses with clarity, confidence, and world-class IT strategies since 1993.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-gold-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold mb-6">Company</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Services</a></li>
              <li><a href="#testimonials" className="hover:text-gold-400 transition-colors">Success Stories</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-white font-bold mb-6">Services</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Service Mac</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Service Windows</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Strategy Consulting</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Enterprise Security</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-white font-bold mb-6">Legal</h5>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-navy-900 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Laptop Gurus. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;