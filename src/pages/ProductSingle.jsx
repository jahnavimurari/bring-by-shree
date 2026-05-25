import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, ArrowLeft, ShieldCheck, Truck, RefreshCw, Award, Plus, Minus, MessageSquare } from 'lucide-react';
import { ALL_PRODUCTS, PRODUCTS } from '../data/products';

export default function ProductSingle({ productId, backToShop, addToCart, wishlist, toggleWishlist }) {
  // Find product in our complete list (combos included)
  const product = ALL_PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
  
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedMetal, setSelectedMetal] = useState(product.metals?.[0] || '18k Rose Gold');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

  // Reviews submission state
  const [reviewsList, setReviewsList] = useState(product.reviews || []);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Filter recommendations
  const recommendations = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  // Simulated Zoom Calculation
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${selectedImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    
    const added = {
      author: newReview.name,
      rating: newReview.rating,
      date: "Today",
      comment: newReview.comment
    };

    setReviewsList([added, ...reviewsList]);
    setNewReview({ name: '', rating: 5, comment: '' });
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6">
        
        {/* Back Button */}
        <button 
          onClick={backToShop}
          className="flex items-center gap-2 text-xs uppercase tracking-luxury text-brand-charcoal hover:text-brand-babypink mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Curation
        </button>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* 1. Interactive Photos Section */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-brand-softpink/30 bg-brand-beige">
              
              {/* Primary Image Container with Zoom */}
              <div 
                className="w-full h-full relative overflow-hidden cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={selectedImage} 
                  alt={product.name} 
                  className="w-full h-full object-cover select-none"
                />
                
                {/* Dynamic Zoom Box Overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                  style={{
                    ...zoomStyle,
                    backgroundImage: `url(${selectedImage})`,
                    backgroundRepeat: 'no-repeat'
                  }}
                />
              </div>

              {/* Wishlist Toggle overlay */}
              <button 
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-brand-charcoal hover:text-brand-babypink transition-all shadow-md border border-brand-softpink/20"
              >
                <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-brand-babypink text-brand-babypink' : 'text-brand-charcoal'}`} />
              </button>
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-4">
              {[product.image, product.hoverImage].filter(Boolean).map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 bg-brand-beige transition-all ${selectedImage === img ? 'border-brand-babypink shadow-sm scale-95' : 'border-brand-softpink/20 hover:border-brand-softpink'}`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* 2. Buy Box Details */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">{product.category}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-softpink"></div>
              <div className="flex text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
              </div>
              <span className="text-xs text-brand-muted font-light">({reviewsList.length} reviews)</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif text-brand-charcoal leading-tight">
              {product.name}
            </h1>
            
            <div className="text-2xl font-serif text-brand-charcoal">${product.price.toLocaleString()}</div>
            
            <div className="w-12 h-[1px] bg-brand-babypink"></div>

            <p className="text-sm font-light text-brand-muted leading-relaxed font-sans">
              {product.description}
            </p>

            {/* Interactive Selectors */}
            <div className="space-y-5 pt-4 border-t border-brand-softpink/20">
              
              {/* Metal Choice */}
              {product.metals && (
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold">Precious Metal Setting: <strong className="font-medium text-brand-muted">{selectedMetal}</strong></span>
                  <div className="flex gap-3">
                    {product.metals.map((metal) => (
                      <button
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={`px-4 py-2 border text-xs uppercase tracking-luxury transition-all duration-300 ${selectedMetal === metal ? 'border-brand-charcoal bg-brand-charcoal text-white shadow-sm' : 'border-brand-softpink/50 text-brand-charcoal hover:border-brand-softpink bg-brand-beige/20'}`}
                      >
                        {metal}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes Selection */}
              {product.sizes && (
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold">Standard Size Selection: <strong className="font-medium text-brand-muted">{selectedSize}</strong></span>
                  <div className="flex gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-11 h-11 border rounded-full text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center ${selectedSize === size ? 'border-brand-charcoal bg-brand-charcoal text-white shadow-sm' : 'border-brand-softpink/50 text-brand-charcoal hover:border-brand-softpink bg-brand-beige/20'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Checkout buttons */}
              <div className="space-y-3 pt-2">
                <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold">Quantity Selection</span>
                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                  
                  {/* Quantity adjustment panel */}
                  <div className="flex items-center justify-between border border-brand-softpink/60 px-4 py-3 bg-brand-beige/20 w-full sm:w-32">
                    <button 
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="text-brand-charcoal hover:text-brand-babypink"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-sans font-semibold text-brand-charcoal">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="text-brand-charcoal hover:text-brand-babypink"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => addToCart({ ...product, price: product.price }, quantity, selectedMetal, selectedSize)}
                    className="flex-1 py-4 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury hover:shadow-luxuryHover flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Secure Curation Booking
                  </button>
                </div>
              </div>

            </div>

            {/* Quality Standard Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-softpink/20">
              <div className="flex flex-col items-center text-center p-3 bg-brand-beige/30 rounded-xl border border-brand-softpink/20">
                <Truck className="w-5 h-5 text-brand-muted mb-1" />
                <span className="text-[9px] uppercase tracking-widest text-brand-charcoal font-semibold">Free Insured Courier</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 bg-brand-beige/30 rounded-xl border border-brand-softpink/20">
                <RefreshCw className="w-5 h-5 text-brand-muted mb-1" />
                <span className="text-[9px] uppercase tracking-widest text-brand-charcoal font-semibold">30-Day Alteration</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 bg-brand-beige/30 rounded-xl border border-brand-softpink/20">
                <Award className="w-5 h-5 text-brand-muted mb-1" />
                <span className="text-[9px] uppercase tracking-widest text-brand-charcoal font-semibold">GIA Certification</span>
              </div>
            </div>

          </div>
        </div>

        {/* 3. Detailed Specifications and Reviews Tabs */}
        <div className="mt-20 border-t border-brand-softpink/30 pt-10">
          
          {/* Tab buttons */}
          <div className="flex justify-center border-b border-brand-softpink/20 pb-2 gap-8">
            <button
              onClick={() => setActiveTab('details')}
              className={`text-xs uppercase tracking-editorial pb-3 border-b-2 transition-all font-medium ${activeTab === 'details' ? 'border-brand-babypink text-brand-babypink font-semibold' : 'border-transparent text-brand-muted hover:text-brand-charcoal'}`}
            >
              Exquisite Details
            </button>
            
            <button
              onClick={() => setActiveTab('reviews')}
              className={`text-xs uppercase tracking-editorial pb-3 border-b-2 transition-all font-medium ${activeTab === 'reviews' ? 'border-brand-babypink text-brand-babypink font-semibold' : 'border-transparent text-brand-muted hover:text-brand-charcoal'}`}
            >
              Patron Reviews ({reviewsList.length})
            </button>
          </div>

          <div className="max-w-3xl mx-auto pt-8">
            {activeTab === 'details' && (
              <div className="space-y-4">
                <h3 className="text-lg font-serif text-brand-charcoal">Design & Diamond Validation Specifications</h3>
                <ul className="space-y-2.5">
                  {(product.details || [
                    "Conflict-free ethically mined diamonds.",
                    "Symmetric setting for maximum light refraction.",
                    "Individually hand-polished inside our private atelier."
                  ]).map((detail, i) => (
                    <li key={i} className="text-xs text-brand-muted font-light leading-relaxed flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-babypink mt-1 flex-shrink-0"></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                
                {/* List of client reviews */}
                <div className="space-y-6">
                  {reviewsList.map((rev, i) => (
                    <div key={i} className="p-6 bg-brand-beige/20 rounded-2xl border border-brand-softpink/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-luxury text-brand-charcoal">{rev.author}</h4>
                          <span className="text-[9px] text-brand-muted">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-400 gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                      </div>
                      <p className="text-xs font-light text-brand-muted leading-relaxed font-sans italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>

                {/* Add Review Form */}
                <div className="p-6 bg-brand-beige/40 rounded-2xl border border-brand-softpink/30 space-y-4">
                  <h3 className="text-sm font-serif uppercase tracking-luxury text-brand-charcoal flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-brand-babypink" /> Submit Patron Review
                  </h3>
                  
                  {reviewSubmitted ? (
                    <div className="p-4 bg-brand-softpink/20 border border-brand-softpink text-brand-charcoal text-xs rounded-xl font-medium">
                      Thank you! Your endorsement has been verified and registered.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Your Name</label>
                          <input 
                            type="text" 
                            required
                            value={newReview.name}
                            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                            className="w-full bg-white border border-brand-softpink/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-babypink font-light"
                            placeholder="Lady Evelyn"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Rating Star Selection</label>
                          <select 
                            value={newReview.rating}
                            onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                            className="w-full bg-white border border-brand-softpink/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-babypink"
                          >
                            <option value="5">5 Stars Excellent</option>
                            <option value="4">4 Stars Satisfied</option>
                            <option value="3">3 Stars Average</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Your Comments</label>
                        <textarea 
                          rows="3"
                          required
                          value={newReview.comment}
                          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                          className="w-full bg-white border border-brand-softpink/40 p-3 text-xs focus:outline-none focus:border-brand-babypink font-light"
                          placeholder="Share your custom packaging, luster, or sizing feedback..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300"
                      >
                        Publish Endorsement
                      </button>
                    </form>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
