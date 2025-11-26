import React from 'react';
import Button from './Button';
import RevealOnScroll from './RevealOnScroll';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80" 
          alt="Professional Office Workspace" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/90 via-navy-900/50 to-navy-900"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <RevealOnScroll>
          <div className="inline-block px-4 py-1 border border-gold-400/30 rounded-full bg-navy-800/50 backdrop-blur-sm mb-6">
            <span className="text-gold-400 text-xs font-bold tracking-[0.2em] uppercase">Trusted by 5,000+ Customers</span>
          </div>
        </RevealOnScroll>
        
        <RevealOnScroll delay={200}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Empowering Customers to Lead with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-amber-200">
              Clarity and Confidence
            </span>
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={400}>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-light">
            We bridge the gap between complex technology and business growth. Unlock your full potential with the best Laptop Service and strategic IT solutions tailored for modern leaders.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={600}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              className="min-w-[180px]"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}
            >
              Book a Call
            </Button>
            <Button 
              variant="outline" 
              className="min-w-[180px]"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth'})}
            >
              Explore Services
            </Button>
          </div>
        </RevealOnScroll>
      </div>

      {/* Decorative Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold-400 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;