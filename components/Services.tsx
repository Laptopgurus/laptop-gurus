import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { Monitor, Command, TrendingUp } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'mac',
    title: 'Service Mac',
    description: 'Specialized optimization, repair, and fleet management for Apple enterprise environments. We ensure your creative teams never miss a deadline due to hardware failure.',
    icon: <Command className="w-8 h-8 text-gold-400" />,
  },
  {
    id: 'windows',
    title: 'Service Windows',
    description: 'Robust infrastructure support for Windows ecosystems. From server security to workstation efficiency, we build the backbone your business relies on.',
    icon: <Monitor className="w-8 h-8 text-gold-400" />,
  },
  {
    id: 'strategy',
    title: 'Business Strategy',
    description: 'Beyond the hardware. We offer high-level consulting sessions to align your IT spend with your growth goals, ensuring scalable and sustainable expansion.',
    icon: <TrendingUp className="w-8 h-8 text-gold-400" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-navy-800 relative">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">Elite Service Programs</h3>
            <div className="w-24 h-1 bg-gold-400 mx-auto mt-6"></div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <RevealOnScroll key={service.id} delay={index * 150} className="h-full">
              <div className="bg-navy-900 p-8 rounded-xl border border-navy-700 hover:border-gold-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-gold-400/5 group h-full flex flex-col">
                <div className="bg-navy-800 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-serif font-bold text-white mb-4">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed flex-grow">{service.description}</p>
                <div className="mt-8 pt-6 border-t border-navy-800 flex flex-col gap-2">
                  <a href="#contact" className="text-gold-400 text-sm font-bold uppercase tracking-wider hover:text-white transition-colors flex items-center gap-2">
                    Schedule Consultation <span className="text-lg">→</span>
                  </a>
                  <p className="text-xs text-slate-500">
                    Book a Call
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;