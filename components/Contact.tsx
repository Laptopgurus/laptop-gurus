import React, { useState } from 'react';
import Button from './Button';
import RevealOnScroll from './RevealOnScroll';
import { Phone, Mail, MapPin, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: 'Business Strategy Session',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xeeoovrr", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', service: 'Business Strategy Session', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-navy-900">
      <div className="container mx-auto px-6">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-gold-400 font-bold tracking-widest uppercase text-sm mb-4">Get in Touch</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">Start Your Transformation</h3>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Ready to lead with clarity? Book a discovery call today and let's map out your path to success.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <RevealOnScroll className="bg-navy-800 p-8 md:p-12 rounded-2xl border border-navy-700">
            <h4 className="text-2xl font-serif font-bold text-white mb-8">Contact Information</h4>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wide mb-1">Call Us</p>
                  <p className="text-white text-lg font-medium">+91 (44) 4950 5871</p>
                  <p className="text-slate-500 text-sm">Mon-Fri, 9am - 6pm IST</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wide mb-1">Email Us</p>
                  <p className="text-white text-lg font-medium">laptopgurus2004@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-navy-900 rounded-lg flex items-center justify-center flex-shrink-0 text-gold-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wide mb-1">Headquarters</p>
                  <p className="text-white text-lg font-medium">23 Pari Nagar Gandhi Street, Ashok Nagar</p>
                  <p className="text-slate-500 text-sm">Chennai. TN Pin.600 083</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Form */}
          <RevealOnScroll delay={200} className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h4 className="text-2xl font-bold text-navy-900 mb-2">Message Sent!</h4>
                <p className="text-gray-600">Thank you for reaching out. We will get back to you shortly.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-gold-600 font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-2xl font-serif font-bold text-navy-900 mb-6">Book a Discovery Call</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none transition-all text-navy-900 bg-gray-50"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none transition-all text-navy-900 bg-gray-50"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Interested In</label>
                    <select 
                      name="service"
                      value={formState.service}
                      onChange={(e) => setFormState({...formState, service: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none transition-all text-navy-900 bg-gray-50"
                    >
                      <option>Business Strategy Session</option>
                      <option>Service Mac</option>
                      <option>Service Windows</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-2">Message (Optional)</label>
                    <textarea 
                      name="message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none transition-all text-navy-900 bg-gray-50"
                      placeholder="Tell us about your business goals..."
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                      <AlertCircle className="w-4 h-4" />
                      Something went wrong. Please try again.
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    fullWidth 
                    className="!bg-navy-900 !text-white hover:!bg-navy-800 flex justify-center items-center gap-2"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Submit Request'
                    )}
                  </Button>
                </form>
              </>
            )}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Contact;