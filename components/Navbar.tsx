import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { NavLink } from '../types';

const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Success Stories', href: '#testimonials' },
  { label: 'Laptop Care', href: '#resources' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-white group" onClick={(e) => scrollToSection(e, '#hero')}>
          <div className="group-hover:scale-110 transition-transform duration-300">
            <svg width="42" height="42" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-lg">
              <defs>
                <linearGradient id="logo-gold-nav" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="50%" stopColor="#fce288" />
                  <stop offset="100%" stopColor="#b08d20" />
                </linearGradient>
              </defs>
              <path d="M20 10 L40 10 L50 60 L60 10 L80 10 L55 95 L45 95 Z" fill="url(#logo-gold-nav)" stroke="#b08d20" strokeWidth="1" />
              {/* Diamond Accents */}
              <circle cx="30" cy="22" r="3" fill="white" fillOpacity="0.9" />
              <circle cx="36" cy="42" r="3" fill="white" fillOpacity="0.9" />
              <circle cx="43" cy="67" r="3" fill="white" fillOpacity="0.9" />
              <circle cx="70" cy="22" r="3" fill="white" fillOpacity="0.9" />
              <circle cx="64" cy="42" r="3" fill="white" fillOpacity="0.9" />
              <circle cx="57" cy="67" r="3" fill="white" fillOpacity="0.9" />
            </svg>
          </div>
          <span className="text-xl font-serif font-bold tracking-wider group-hover:text-gold-400 transition-colors">LAPTOP GURUS</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-medium text-slate-300 hover:text-gold-400 transition-colors uppercase tracking-widest"
            >
              {link.label}
            </a>
          ))}
          <Button 
            variant="outline" 
            className="!px-6 !py-2 text-sm"
            onClick={(e) => {
              const anchor = document.querySelector('#contact'); 
              if(anchor) anchor.scrollIntoView({behavior: 'smooth'});
            }}
          >
            Book a Call
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-navy-800 shadow-xl transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-slate-300 hover:text-gold-400 font-medium py-2 border-b border-navy-900"
            >
              {link.label}
            </a>
          ))}
          <Button 
            variant="primary" 
            fullWidth 
            onClick={() => {
              const anchor = document.querySelector('#contact');
              if(anchor) anchor.scrollIntoView({behavior: 'smooth'});
              setIsMobileMenuOpen(false);
            }}
          >
            Book a Call
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;