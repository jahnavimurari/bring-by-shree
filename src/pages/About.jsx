import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Shield, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      
      {/* 1. Brand Manifesto Hero */}
      <section className="py-20 bg-brand-beige border-y border-brand-softpink/20 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-brand-babypink/10 blur-[100px] pointer-events-none rounded-full"></div>
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Atelier Manifesto</span>
          <h1 className="text-4xl md:text-7xl font-serif text-brand-charcoal mt-2 mb-4">Our Heritage & Soul</h1>
          <p className="text-sm font-light text-brand-muted max-w-xl mx-auto leading-relaxed">
            Crafting the ultimate romantic experiences through timeless fine materials, sculpted for the bold, elegant woman.
          </p>
        </div>
      </section>

      {/* 2. Editorial Story split */}
      <section className="container mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">The Beginning</span>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal leading-tight">
              A Symphony of <br />
              <span className="italic text-brand-babypink font-light">Fine Light & Gold</span>
            </h2>
            <div className="w-12 h-[1px] bg-brand-babypink"></div>
            
            <p className="text-sm font-light text-brand-muted leading-relaxed font-sans">
              Bling by Shree was born out of a desire to create jewelry that feels like a second skin—delicate, feminine, and profoundly luxury. Founded in 2021 by designer Shree, our boutique focuses on highly-curated, small-batch releases that blend vintage charm with a crisp modern editorial perspective.
            </p>
            <p className="text-sm font-light text-brand-muted leading-relaxed font-sans">
              Unlike generic high-street jewelers, we reject massive machine presses. Every setting, claw, and band in our catalog is custom-modelled and individually set inside our clean, sunlit private studio, ensuring a level of warmth and weight unmatched in mass production.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-luxury border border-brand-softpink/20 bg-brand-beige"
          >
            <img 
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop" 
              alt="Atelier workspace" 
              className="w-full h-full object-cover"
            />
          </motion.div>

        </div>
      </section>

      {/* 3. Core Brand Pillars */}
      <section className="py-24 bg-brand-beige/25 mt-24 border-y border-brand-softpink/20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Quality Standards</span>
            <h2 className="text-3xl font-serif text-brand-charcoal mt-1">Atelier Ethics</h2>
            <p className="text-xs font-light text-brand-muted mt-2">The guidelines governing the assembly of each precious creation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Conflict-Free Jewels", desc: "Every diamond comes with a full pedigree paper under GIA criteria, ensuring ethical pay and origin safety.", icon: Shield },
              { title: "AAA Akoya Pearls", desc: "We utilize natural Akoya pearl harvests, chosen individually for pink undertone reflection and luster.", icon: Compass },
              { title: "Recycled Precious Metals", desc: "All 18k Rose Gold, 18k Yellow Gold, and Platinum bands are refined from 100% certified recycled sources.", icon: Award },
              { title: "Hand-Wax Moulds", desc: "Each bespoke wedding ring begins with a custom hand-carved wax model, ensuring fluid silhouettes.", icon: Heart }
            ].map((pillar, i) => {
              const IconComp = pillar.icon;
              return (
                <div key={i} className="p-6 bg-white rounded-2xl border border-brand-softpink/10 shadow-sm space-y-4 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-softpink/20 flex items-center justify-center text-brand-charcoal">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-serif text-brand-charcoal">{pillar.title}</h3>
                  <p className="text-xs font-light text-brand-muted leading-relaxed font-sans">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Fine Art Editorial Block */}
      <section className="container mx-auto px-6 mt-24 text-center max-w-2xl space-y-6">
        <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Private Consulting</span>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-brand-charcoal leading-tight">
          "Jewelry is the ultimate form of personal poetry."
        </h2>
        <div className="w-12 h-[1px] bg-brand-babypink mx-auto"></div>
        <p className="text-sm font-light text-brand-muted leading-relaxed font-sans">
          We invite you to experience the soft beauty of Bling by Shree. Whether looking to celebrate a life-defining milestone or seeking a custom bridal curation consultation, our family-led atelier is here to immortalize your vision.
        </p>
      </section>

    </div>
  );
}
