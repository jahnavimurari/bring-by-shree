import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star, Gift, Sparkles, GiftIcon } from 'lucide-react';
import { COMBOS } from '../data/products';

export default function Combo({ setProduct, addToCart, wishlist, toggleWishlist }) {
  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#FFFFFF]">
      {/* 1. Header Hero Banner */}
      <div className="bg-brand-beige py-20 border-y border-brand-softpink/20 text-center relative overflow-hidden">
        {/* Soft pink highlight glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-brand-babypink/15 blur-[100px] pointer-events-none rounded-full"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold flex items-center justify-center gap-1.5">
            <Gift className="w-3.5 h-3.5" /> Curated Luxury Curation
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-brand-charcoal mt-2 mb-4">Combo Jewelry Collections</h1>
          <p className="text-sm font-light text-brand-muted max-w-xl mx-auto leading-relaxed">
            Discover our exquisitely pre-styled gift ensembles. Specially paired matching necklaces, earrings, and rings, carrying luxury price advantages.
          </p>
        </div>
      </div>

      {/* 2. Main Combo Grid */}
      <div className="container mx-auto px-6 mt-16">
        <div className="space-y-20">
          {COMBOS.map((combo, index) => {
            const savings = combo.originalPrice - combo.price;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={combo.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 border-b border-brand-softpink/20 pb-16 last:border-b-0`}
              >
                
                {/* Visual Showcase (Alternating Left/Right) */}
                <div className={`w-full lg:w-[45%] ${isEven ? 'lg:order-1' : 'lg:order-2'} relative group`}>
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury border border-brand-softpink/30 bg-brand-beige zoom-container">
                    <img 
                      src={combo.image} 
                      alt={combo.name} 
                      className="w-full h-full object-cover select-none"
                    />
                    <div className="absolute inset-0 bg-brand-charcoal/5 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                    {/* Floating Savings Tag */}
                    <div className="absolute top-6 left-6 bg-brand-charcoal text-white text-[10px] uppercase tracking-luxury px-4 py-2 font-semibold rounded-full border border-brand-softpink/30 flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-brand-babypink" /> Save ${savings}
                    </div>

                    {/* Wishlist Toggle */}
                    <button 
                      onClick={() => toggleWishlist(combo.id)}
                      className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-brand-charcoal hover:text-brand-babypink transition-all duration-300 shadow-sm border border-brand-softpink/20 z-10"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(combo.id) ? 'fill-brand-babypink text-brand-babypink' : 'text-brand-charcoal'}`} />
                    </button>
                  </div>
                </div>

                {/* Details Column */}
                <div className={`w-full lg:w-[55%] ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6`}>
                  <div className="flex items-center gap-2">
                    <div className="flex text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-xs text-brand-muted font-light">({combo.reviewsCount} Patron Reviews)</span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal leading-tight">
                    {combo.name}
                  </h2>
                  
                  <div className="w-12 h-[1px] bg-brand-babypink"></div>
                  
                  <p className="text-sm font-light text-brand-muted leading-relaxed font-sans">
                    {combo.description}
                  </p>

                  {/* Included Items Container */}
                  <div className="p-6 bg-brand-beige/50 rounded-2xl border border-brand-softpink/40 space-y-3">
                    <h4 className="text-xs uppercase tracking-luxury font-bold text-brand-charcoal flex items-center gap-2">
                      <GiftIcon className="w-4 h-4 text-brand-babypink" /> Curated Ensemble Includes:
                    </h4>
                    <ul className="space-y-2">
                      {combo.items.map((item, idx) => (
                        <li key={idx} className="text-xs text-brand-charcoal/80 flex items-center gap-2 font-light font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-babypink flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing and Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-brand-softpink/20">
                    <div className="flex items-baseline gap-4">
                      <span className="text-3xl font-serif text-brand-charcoal font-medium">${combo.price.toLocaleString()}</span>
                      <span className="text-sm line-through text-brand-muted">${combo.originalPrice.toLocaleString()}</span>
                      <span className="text-[10px] uppercase font-semibold text-brand-babypink bg-brand-softpink/20 px-2 py-0.5 rounded border border-brand-softpink/30">
                        Bundle Special
                      </span>
                    </div>

                    <div className="flex gap-4 w-full sm:w-auto">
                      <button
                        onClick={() => setProduct(combo.id)}
                        className="px-6 py-3.5 bg-white border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury hover:bg-brand-softpink transition-all duration-300 flex-1 sm:flex-initial text-center"
                      >
                        Details
                      </button>
                      
                      <button
                        onClick={() => addToCart(combo)}
                        className="px-8 py-3.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury hover:shadow-luxuryHover flex-1 sm:flex-initial flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" /> Secure Bundle
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
