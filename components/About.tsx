import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-navy-900 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <RevealOnScroll>
              <h2 className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4">About Laptop Gurus</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                30+ Years of Excellence in <br />Scaling Businesses
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                At Laptop Gurus, we don't just fix computers; we engineer success. With over three decades of advanced experience, we have partnered with executives, startups, and Fortune 500 companies to streamline their infrastructure.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8">
                Competitive Pricing: Quality service at a fair price. Our component-level services often cost a fraction of what competitors charge for part replacement, and we never surprise you with hidden fees.
              </p>

              <div className="space-y-4">
                {[
                  "Certified Enterprise Architecture Experts",
                  "24/7 Proactive System Monitoring",
                  "Strategic Business Growth Consulting"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-400" />
                    <span className="text-white font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Image Content */}
          <div className="order-1 lg:order-2 relative">
            <RevealOnScroll delay={200}>
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" 
                  alt="Team Collaboration" 
                  className="rounded-lg shadow-2xl border border-navy-800"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-10 -left-10 bg-gold-400 p-6 rounded-lg shadow-xl hidden md:block">
                  <p className="text-4xl font-bold text-navy-900 mb-1">30+</p>
                  <p className="text-navy-800 font-medium text-sm uppercase tracking-wide">Years Experience</p>
                </div>
              </div>
              
              {/* Decorative background element */}
              <div className="absolute top-10 right-10 w-full h-full border-2 border-gold-400/20 rounded-lg -z-0 transform translate-x-4 translate-y-4"></div>
            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;