import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate contact form submit
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      
      {/* 1. Header Hero Banner */}
      <div className="bg-brand-beige py-16 border-y border-brand-softpink/20 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Connect With Us</span>
          <h1 className="text-4xl md:text-6xl font-serif text-brand-charcoal mt-2 mb-4">Atelier Coordinates</h1>
          <p className="text-sm font-light text-brand-muted max-w-xl mx-auto leading-relaxed">
            Reach our luxury support concierge, discuss custom sizing alterations, or book an appointment at our flagship Parisian salon.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-16 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* 2. Boutique coordinates list */}
          <div className="space-y-8">
            <h2 className="text-2xl font-serif text-brand-charcoal">Global Boutiques & Coordinates</h2>
            <div className="w-12 h-[1px] bg-brand-babypink"></div>
            
            <div className="space-y-6">
              
              {/* Paris Salon */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-beige border border-brand-softpink/40 flex items-center justify-center text-brand-charcoal flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-brand-charcoal">Paris Atelier (Flagship)</h3>
                  <p className="text-xs text-brand-muted font-light mt-1 font-sans leading-relaxed">
                    Place Vendôme Salon 4, 75001 Paris, France
                  </p>
                  <p className="text-[10px] text-brand-babypink uppercase tracking-luxury mt-0.5">By Private Booking Only</p>
                </div>
              </div>

              {/* Mumbai Flagship */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-beige border border-brand-softpink/40 flex items-center justify-center text-brand-charcoal flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-brand-charcoal">Mumbai Flagship</h3>
                  <p className="text-xs text-brand-muted font-light mt-1 font-sans leading-relaxed">
                    101 Taj Mahal Palace Arcades, Colaba, Mumbai, India
                  </p>
                </div>
              </div>

              {/* London Salon */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-beige border border-brand-softpink/40 flex items-center justify-center text-brand-charcoal flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-brand-charcoal">London Mayfair</h3>
                  <p className="text-xs text-brand-muted font-light mt-1 font-sans leading-relaxed">
                    28 New Bond St, Mayfair, London W1S 2RY, UK
                  </p>
                </div>
              </div>

              {/* General Hours & Contact details */}
              <div className="pt-6 border-t border-brand-softpink/20 space-y-3">
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans font-light">
                  <Clock className="w-4 h-4 text-brand-babypink" />
                  <span>Mon - Sat: 10:00 AM - 7:00 PM CET</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans font-light">
                  <Phone className="w-4 h-4 text-brand-babypink" />
                  <span>+33 1 42 68 84 00</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans font-light">
                  <Mail className="w-4 h-4 text-brand-babypink" />
                  <span>concierge@blingbyshree.com</span>
                </div>
              </div>

            </div>
          </div>

          {/* 3. Luxury Contact Form Panel */}
          <div className="p-8 bg-brand-beige/20 rounded-3xl border border-brand-softpink/30 space-y-6">
            <h2 className="text-2xl font-serif text-brand-charcoal flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-babypink" /> Direct Salon Inquiries
            </h2>
            
            {submitted ? (
              <div className="p-6 bg-brand-softpink/25 border border-brand-softpink text-brand-charcoal text-xs rounded-xl font-medium font-sans">
                Thank you! Your message has been routed to our private concierge team. We will get in touch shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-4 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="Lady Evelyn"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Email coordinates</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-4 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="evelyn@fashion.com"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Subject Curation</label>
                  <input 
                    type="text" 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white border border-brand-softpink/40 px-4 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                    placeholder="Bespoke Bridal Sizing / Lifetime Polishing Request"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Inquiry Message</label>
                  <textarea 
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-brand-softpink/40 p-4 text-xs font-light focus:outline-none focus:border-brand-babypink"
                    placeholder="Details about custom settings, sizing, metals, or wedding booking timelines..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" /> Dispatch Inquiry
                </button>

              </form>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
