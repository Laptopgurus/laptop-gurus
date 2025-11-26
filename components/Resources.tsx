import React from 'react';
import RevealOnScroll from './RevealOnScroll';
import { Cpu, ShieldCheck, Database, Zap } from 'lucide-react';

const careServices = [
  {
    title: 'Hardware Repair',
    description: 'Experience precision engineering with our component-level repair services. From shattered screens and faulty keyboards to complex motherboard diagnostics, we utilize state-of-the-art tools and genuine parts to restore your device’s physical integrity and reliability.',
    icon: <Cpu className="w-10 h-10 text-gold-400" />
  },
  {
    title: 'Software Solutions',
    description: 'Eliminate digital bottlenecks with our expert software tuning. We specialize in operating system recovery, conflict resolution, and enterprise-grade security patching to ensure your software ecosystem runs smoothly, securely, and without interruption.',
    icon: <ShieldCheck className="w-10 h-10 text-gold-400" />
  },
  {
    title: 'Data Recovery',
    description: 'Your data is your most valuable asset. Our specialized recovery protocols retrieve lost, corrupted, or inaccessible files from damaged storage media. We handle your critical information with the highest levels of confidentiality and technical expertise.',
    icon: <Database className="w-10 h-10 text-gold-400" />
  },
  {
    title: 'Upgrades & Optimization',
    description: 'Revitalize your existing infrastructure. We dramatically improve speed and responsiveness through strategic RAM expansions, high-speed SSD migrations, and thermal management, extending the service life of your premium devices.',
    icon: <Zap className="w-10 h-10 text-gold-400" />
  }
];

const Resources: React.FC = () => {
  return (
    <section id="resources" className="py-24 bg-gradient-to-b from-navy-800 to-navy-900 relative">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4">Our Services</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
              Comprehensive Laptop Care
            </h3>
            <p className="text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Beyond business strategy, we provide the technical foundation your company needs. 
              Our hands-on expertise ensures your hardware and software operate at peak performance.
            </p>
            <div className="w-24 h-1 bg-gold-400 mx-auto mt-8"></div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {careServices.map((item, index) => (
            <RevealOnScroll key={index} delay={index * 150} className="h-full">
              <div className="bg-navy-900/50 backdrop-blur-sm p-8 rounded-xl border border-navy-700 hover:border-gold-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-400/10 group h-full flex flex-col">
                <div className="bg-navy-800 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-navy-600 group-hover:border-gold-400/30">
                  {item.icon}
                </div>
                <h4 className="text-xl font-serif font-bold text-white mb-4 group-hover:text-gold-400 transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;