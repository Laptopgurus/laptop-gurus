import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { TestimonialItem } from '../types';
import { Quote } from 'lucide-react';

const testimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'TechFlow Solutions',
    quote: 'Laptop Gurus transformed our entire IT infrastructure. We went from constant downtime to 99.9% efficiency in under three months. Truly empowering.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Director of Operations',
    company: 'Global Media Group',
    quote: 'Their strategic insight is unmatched. They didn\'t just fix our computers; they helped us design a roadmap for scaling our remote workforce globally.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-navy-900 relative overflow-hidden">
      {/* Decorative large quote mark */}
      <div className="absolute top-20 right-0 opacity-5 pointer-events-none">
        <Quote size={400} className="text-gold-400" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <RevealOnScroll>
            <div>
              <h2 className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                Success Stories from <br />Industry Leaders
              </h3>
              <p className="text-slate-300 leading-relaxed mb-8">
                We believe in building long-term partnerships. Our clients aren't just customers; they are visionaries who trust us to handle the technology so they can focus on the big picture.
              </p>
              <div className="flex items-center gap-8">
                <div>
                  <p className="text-4xl font-bold text-white">98%</p>
                  <p className="text-slate-400 text-sm mt-1">Client Retention</p>
                </div>
                <div className="w-[1px] h-12 bg-navy-700"></div>
                <div>
                  <p className="text-4xl font-bold text-white">5,000+</p>
                  <p className="text-slate-400 text-sm mt-1">Businesses Scaled</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <div className="space-y-6">
            {testimonials.map((item, index) => (
              <RevealOnScroll key={item.id} delay={index * 200}>
                <div className="bg-navy-800 p-8 rounded-lg border border-navy-700 hover:border-gold-400/30 transition-colors">
                  <div className="flex gap-1 text-gold-400 mb-4">
                    {[1,2,3,4,5].map(s => <span key={s}>★</span>)}
                  </div>
                  <p className="text-lg text-slate-200 italic mb-6">"{item.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold-400"
                    />
                    <div>
                      <h5 className="text-white font-bold">{item.name}</h5>
                      <p className="text-gold-400 text-sm">{item.role}, {item.company}</p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;