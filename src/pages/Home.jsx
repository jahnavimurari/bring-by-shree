import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Heart, ShoppingBag, Eye, Award, ShieldCheck, HeartHandshake } from 'lucide-react';
import { PRODUCTS, COMBOS } from '../data/products';

export default function Home({ navigateTo, setProduct, addToCart, wishlist, toggleWishlist }) {
  const featuredProducts = PRODUCTS.filter(p => p.featured);
  const bestSellers = PRODUCTS.filter(p => p.bestseller);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="w-full">
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[92vh] w-full flex items-center justify-center overflow-hidden bg-brand-beige">
        {/* Soft lighting back-gradient */}
        <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-40 select-none pointer-events-none transition-transform duration-1000 scale-105"
             style={{ backgroundImage: `url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop')` }}>
        </div>
        
        {/* Light pink atmospheric gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-softpink/40 via-white/20 to-brand-beige/50 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs uppercase tracking-editorial text-brand-charcoal/70 mb-3 font-semibold"
          >
            Bespoke Feminine Fine Jewelry
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif text-brand-charcoal font-extralight tracking-wide leading-tight max-w-5xl mb-6"
          >
            The Art of <br className="hidden md:inline" />
            <span className="italic font-normal font-serif text-brand-babypink drop-shadow-sm">Radiating Grace</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base font-light text-brand-charcoal/80 max-w-xl mb-10 tracking-wide font-sans leading-relaxed"
          >
            Curated high-jewelry collections designed with the delicate charm of modern femininity. Shimmering diamonds, saltwater pearls, and romantic rose gold accents.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={() => navigateTo('collections')}
              className="px-8 py-4 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury hover:shadow-luxuryHover"
            >
              Explore Collections
            </button>
            <button 
              onClick={() => navigateTo('combo')}
              className="px-8 py-4 bg-white/70 backdrop-blur-md border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury font-medium hover:bg-brand-softpink hover:border-transparent transition-all duration-300"
            >
              Bridal & Combos
            </button>
          </motion.div>
        </div>

        {/* Dynamic scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center select-none cursor-pointer" onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}>
          <span className="text-[10px] tracking-widest text-brand-charcoal/60 uppercase mb-2">Scroll</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-6 bg-brand-charcoal/30 rounded-full flex justify-center"
          >
            <div className="w-1 h-2 bg-brand-charcoal rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* 2. Floating Circular Categories Section */}
      <section className="py-12 bg-white/50 border-b border-brand-softpink/30 relative z-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { name: 'Rings', icon: '💍', category: 'rings' },
              { name: 'Necklaces', icon: '📿', category: 'necklaces' },
              { name: 'Earrings', icon: '✨', category: 'earrings' },
              { name: 'Bracelets', icon: '💫', category: 'bracelets' },
              { name: 'Signature Combos', icon: '🎁', category: 'combos' }
            ].map((cat, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -5 }}
                onClick={() => {
                  if (cat.category === 'combos') {
                    navigateTo('combo');
                  } else {
                    navigateTo('collections');
                  }
                }}
                className="flex flex-col items-center cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-full bg-brand-beige border border-brand-softpink flex items-center justify-center text-3xl shadow-sm group-hover:bg-brand-softpink group-hover:shadow-luxury transition-all duration-300">
                  {cat.icon}
                </div>
                <span className="text-[11px] uppercase tracking-luxury text-brand-charcoal font-medium mt-3 group-hover:text-brand-babypink transition-colors duration-300">
                  {cat.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Editorial Collection Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Exquisite Curation</span>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mt-2 mb-4">Featured Sculptures</h2>
            <div className="w-12 h-[1px] bg-brand-softpink mx-auto"></div>
            <p className="text-sm font-light text-brand-muted mt-4">
              Indulge in our masterfully hand-forged diamond rings and gemstone sets, selected for their flawless design and captivating light play.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 3).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative bg-[#FFFFFF] rounded-2xl overflow-hidden border border-brand-softpink/20 hover:border-brand-softpink/50 transition-all duration-500 glow-hover shadow-sm"
              >
                {/* Image Showcase */}
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-beige zoom-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover select-none"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  
                  {/* Badge */}
                  {product.bestseller && (
                    <span className="absolute top-4 left-4 bg-brand-softpink/95 text-brand-charcoal text-[9px] uppercase tracking-luxury px-3 py-1 font-semibold rounded-full border border-white">
                      Bestseller
                    </span>
                  )}

                  {/* Wishlist Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-brand-charcoal hover:bg-white hover:text-brand-babypink transition-all duration-300 shadow-sm border border-brand-softpink/20"
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-brand-babypink text-brand-babypink' : 'text-brand-charcoal'}`} />
                  </button>

                  {/* Quick View overlay */}
                  <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <button
                      onClick={() => setProduct(product.id)}
                      className="px-4 py-2 bg-white/90 backdrop-blur-md border border-brand-softpink text-brand-charcoal text-[10px] uppercase tracking-luxury font-medium rounded-full hover:bg-brand-charcoal hover:text-white transition-colors duration-300 shadow-sm flex items-center gap-1.5"
                    >
                      <Eye className="w-3 h-3" /> Quick Details
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 text-center">
                  <span className="text-[10px] uppercase tracking-luxury text-brand-muted">{product.category}</span>
                  <h3 
                    onClick={() => setProduct(product.id)}
                    className="text-lg font-serif text-brand-charcoal mt-1 cursor-pointer hover:text-brand-babypink transition-colors duration-300 truncate"
                  >
                    {product.name}
                  </h3>
                  <p className="text-sm font-semibold mt-2 text-brand-charcoal">${product.price.toLocaleString()}</p>
                  
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-4 w-full py-2.5 bg-brand-beige border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add To Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Luxury Editorial Promo Banner */}
      <section className="relative py-24 bg-brand-charcoal text-white overflow-hidden">
        {/* Soft particle sparkle decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-brand-charcoal to-brand-charcoal opacity-60"></div>
        
        {/* Abstract luxury glowing circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-babypink/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-softpink/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 max-w-xl"
            >
              <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Special Editorial Offering</span>
              <h2 className="text-4xl md:text-6xl font-serif font-light leading-tight">
                The Eternal <br className="hidden md:inline" />
                <span className="italic text-brand-softpink">Devotion Combo</span>
              </h2>
              <div className="w-12 h-[1px] bg-brand-babypink"></div>
              <p className="text-sm font-light text-neutral-300 leading-relaxed font-sans">
                Experience full bridal royalty with our handpicked matching set. Combining our premium pearl choker, hoop earrings, and diamond solitaire ring. Crafted in harmonious gold undertones for maximum elegance.
              </p>
              
              <div className="flex items-baseline gap-4 pt-2">
                <span className="text-3xl font-serif text-brand-babypink">$3,990</span>
                <span className="text-sm line-through text-neutral-500">$4,550</span>
                <span className="text-xs uppercase bg-brand-softpink/20 text-brand-softpink border border-brand-softpink/30 px-2 py-0.5 tracking-luxury">Save $560</span>
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  onClick={() => setProduct("c1")} // Load Bridal Set directly!
                  className="px-8 py-3.5 bg-brand-babypink text-brand-charcoal text-xs uppercase tracking-luxury font-medium hover:bg-white hover:shadow-luxury transition-all duration-300"
                >
                  View Special Combo
                </button>
                <button 
                  onClick={() => navigateTo('combo')}
                  className="px-8 py-3.5 bg-transparent border border-white/30 text-white text-xs uppercase tracking-luxury hover:bg-white hover:text-brand-charcoal transition-all duration-300"
                >
                  See All Combos
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 zoom-container"
            >
              <img 
                src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop" 
                alt="Bridal Set Showcase" 
                className="w-full h-full object-cover"
              />
              {/* Floating detail tag */}
              <div className="absolute bottom-6 left-6 p-4 glassmorphism rounded-xl border border-white/20 max-w-xs hidden sm:block">
                <span className="text-[10px] uppercase tracking-widest text-brand-charcoal font-semibold">Bridal Set of 3</span>
                <p className="text-xs text-brand-charcoal/80 font-light mt-1">盐- Saltwater AAA pearls, VS solitaire, matching VVS1 micro-hoops.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Carousel */}
      <section className="py-24 bg-brand-beige/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16">
            <div>
              <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">High Demand</span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mt-1">Our Best Sellers</h2>
            </div>
            
            <div className="flex gap-2 mt-4 md:mt-0">
              <button 
                onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                className={`w-10 h-10 rounded-full border border-brand-softpink/40 flex items-center justify-center bg-white text-brand-charcoal hover:bg-brand-softpink transition-colors duration-300 ${activeSlide === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                ←
              </button>
              <button 
                onClick={() => setActiveSlide(prev => Math.min(Math.ceil(bestSellers.length / 2) - 1, prev + 1))}
                className={`w-10 h-10 rounded-full border border-brand-softpink/40 flex items-center justify-center bg-white text-brand-charcoal hover:bg-brand-softpink transition-colors duration-300 ${activeSlide >= Math.ceil(bestSellers.length / 2) - 1 ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                →
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden w-full">
            <motion.div 
              animate={{ x: `-${activeSlide * 100}%` }}
              transition={{ cubicBezier: [0.16, 1, 0.3, 1], duration: 0.8 }}
              className="flex w-full gap-6"
            >
              {bestSellers.map((product) => (
                <div 
                  key={product.id} 
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex-shrink-0 bg-white rounded-2xl overflow-hidden border border-brand-softpink/20 glow-hover shadow-sm"
                >
                  <div className="relative aspect-square overflow-hidden bg-brand-beige zoom-container">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-brand-charcoal hover:text-brand-babypink transition-colors duration-300 shadow-sm"
                    >
                      <Heart className={`w-3.5 h-3.5 ${wishlist.includes(product.id) ? 'fill-brand-babypink text-brand-babypink' : 'text-brand-charcoal'}`} />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => setProduct(product.id)}
                        className="px-3 py-1.5 bg-white text-brand-charcoal text-[9px] uppercase tracking-luxury font-medium rounded-full shadow-sm"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <span className="text-[9px] uppercase tracking-widest text-brand-muted">{product.category}</span>
                    <h4 
                      onClick={() => setProduct(product.id)}
                      className="text-sm font-serif text-brand-charcoal mt-1 cursor-pointer truncate hover:text-brand-babypink"
                    >
                      {product.name}
                    </h4>
                    <p className="text-xs font-semibold text-brand-charcoal mt-1">${product.price.toLocaleString()}</p>
                    <button
                      onClick={() => addToCart(product)}
                      className="mt-3 w-full py-2 bg-brand-beige/50 border border-brand-softpink/30 hover:bg-brand-softpink text-brand-charcoal text-[10px] uppercase tracking-luxury transition-all duration-300"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Brand Core Pillars & Handcrafting Philosophy */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-softpink/30 flex items-center justify-center text-brand-charcoal mb-2">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif">Impeccable Craftsmanship</h3>
              <p className="text-xs font-light text-brand-muted max-w-xs leading-relaxed">
                Every sapphire, pearl, and diamond is individually hand-selected by GIA certified gemologists and hand-set in precious metals.
              </p>
            </div>
            
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-softpink/30 flex items-center justify-center text-brand-charcoal mb-2">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif">Garantie & Ethics</h3>
              <p className="text-xs font-light text-brand-muted max-w-xs leading-relaxed">
                All diamonds are 100% conflict-free and ethically sourced. Each piece comes with a GIA certificate of origin and validation.
              </p>
            </div>

            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-brand-softpink/30 flex items-center justify-center text-brand-charcoal mb-2">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-serif">Bespoke Concierge</h3>
              <p className="text-xs font-light text-brand-muted max-w-xs leading-relaxed">
                We offer custom size alterations, design styling consultants, and lifetime polishing across all Bling by Shree creations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Beautiful Testimonial Carousel */}
      <section className="py-24 bg-brand-softpink/10 border-y border-brand-softpink/30">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Kind Words</span>
          <h2 className="text-3xl md:text-5xl font-serif text-brand-charcoal mt-2 mb-8">Patron Endorsements</h2>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <div className="flex justify-center text-amber-400 gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            
            <p className="text-lg md:text-2xl font-serif italic text-brand-charcoal/80 font-light leading-relaxed">
              "The Seraphina pearl choker is the single most beautiful piece of jewelry I own. It has this incredible warmth, and the floral platinum clasp is an absolute masterpiece. I felt like royalty at my gallery opening."
            </p>
            
            <div className="pt-4">
              <span className="text-xs uppercase tracking-editorial font-bold text-brand-charcoal">Lady Margaux de-Valois</span>
              <p className="text-[10px] text-brand-muted uppercase tracking-widest mt-1">High Fashion Collector & Editorial Curator</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. Instagram Gallery Showcase */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-editorial text-brand-muted">Social Gallery</span>
            <h2 className="text-3xl font-serif mt-1">#BlingByShreeStyle</h2>
            <p className="text-xs font-light text-brand-muted mt-2">Tag us on Instagram to share your bespoke boutique look.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=400&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=400&auto=format&fit=crop"
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="aspect-square rounded-xl overflow-hidden bg-brand-beige border border-brand-softpink/10 relative group"
              >
                <img src={img} alt="Boutique Life" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-brand-babypink/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xs tracking-luxury uppercase">♥ View post</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
