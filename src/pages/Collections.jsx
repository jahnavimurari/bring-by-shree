import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function Collections({ setProduct, addToCart, wishlist, toggleWishlist }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sortBy, setSortBy] = useState('featured');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter(p => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, maxPrice, sortBy]);

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      {/* 1. Header Banner */}
      <div className="bg-brand-beige py-16 mb-12 border-y border-brand-softpink/20 text-center">
        <div className="container mx-auto px-6">
          <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold">Exquisite Range</span>
          <h1 className="text-4xl md:text-6xl font-serif text-brand-charcoal mt-2 mb-4">Fine Jewelry Collections</h1>
          <p className="text-sm font-light text-brand-muted max-w-xl mx-auto leading-relaxed">
            Delve into our curated selections of hand-finished designs. Filter by category, metal settings, or budgets to find your perfect luxury counterpart.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* 2. Side Filter Panel (Desktop) */}
          <aside className="w-full lg:w-64 flex-shrink-0 hidden lg:block space-y-8">
            <div className="border-b border-brand-softpink/30 pb-4 flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-luxury font-bold text-brand-charcoal flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-babypink" /> Filter Curation
              </h2>
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setMaxPrice(2500);
                  setSortBy('featured');
                }}
                className="text-[10px] uppercase tracking-widest text-brand-muted hover:text-brand-babypink"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-3">
              <h3 className="text-sm font-serif text-brand-charcoal">Category Selection</h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { id: 'all', name: 'All Jewelry' },
                  { id: 'rings', name: 'Rings' },
                  { id: 'necklaces', name: 'Necklaces' },
                  { id: 'earrings', name: 'Earrings' },
                  { id: 'bracelets', name: 'Bracelets' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`text-xs text-left py-1 tracking-wide border-l-2 pl-3 transition-all duration-300 ${selectedCategory === cat.id ? 'border-brand-babypink text-brand-babypink font-medium' : 'border-transparent text-brand-muted hover:text-brand-charcoal'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Limit Filter */}
            <div className="space-y-3">
              <h3 className="text-sm font-serif text-brand-charcoal flex justify-between">
                <span>Maximum Value</span>
                <span className="font-sans font-semibold text-brand-charcoal">${maxPrice.toLocaleString()}</span>
              </h3>
              <input 
                type="range" 
                min="500" 
                max="2500" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-brand-softpink rounded-lg appearance-none cursor-pointer accent-brand-babypink"
              />
              <div className="flex justify-between text-[10px] text-brand-muted">
                <span>$500</span>
                <span>$2,500</span>
              </div>
            </div>

            {/* Quality Standard Info */}
            <div className="p-4 bg-brand-beige rounded-xl border border-brand-softpink/30 space-y-2">
              <h4 className="text-[10px] uppercase tracking-luxury font-bold text-brand-charcoal">Bespoke Curation</h4>
              <p className="text-[11px] font-light text-brand-muted leading-relaxed">
                All showcase products include dynamic resize adjustments, conflict-free GIA certs, and complimentary velvet cases.
              </p>
            </div>
          </aside>

          {/* 3. Mobile Filter Controls */}
          <div className="lg:hidden flex flex-wrap gap-4 items-center justify-between border-b border-brand-softpink/30 pb-4">
            <button 
              onClick={() => setShowFiltersMobile(!showFiltersMobile)}
              className="flex items-center gap-2 px-4 py-2 bg-brand-beige border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> {showFiltersMobile ? 'Hide Filters' : 'Show Filters'}
            </button>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-brand-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border border-brand-softpink/40 px-2 py-1 text-xs text-brand-charcoal focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Patron Rated</option>
              </select>
            </div>
          </div>

          {/* 4. Mobile Filters Expanded */}
          <AnimatePresence>
            {showFiltersMobile && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden w-full bg-brand-beige/50 p-6 rounded-xl border border-brand-softpink/30 space-y-6 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-luxury font-semibold">Category</h4>
                    <div className="flex flex-col gap-1">
                      {['all', 'rings', 'necklaces', 'earrings', 'bracelets'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`text-xs text-left py-0.5 capitalize ${selectedCategory === cat ? 'text-brand-babypink font-semibold' : 'text-brand-muted'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-luxury font-semibold">Price Limit: ${maxPrice}</h4>
                    <input 
                      type="range" 
                      min="500" 
                      max="2500" 
                      step="50"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-brand-babypink"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 5. Main Product Curation Grid */}
          <div className="flex-1 space-y-6">
            
            {/* Desktop Sort Control */}
            <div className="hidden lg:flex items-center justify-between border-b border-brand-softpink/20 pb-4">
              <span className="text-xs font-light text-brand-muted">
                Showing <strong className="font-medium text-brand-charcoal">{filteredProducts.length}</strong> creations
              </span>

              <div className="flex items-center gap-3">
                <span className="text-xs text-brand-muted font-light">Sort Curation By</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-brand-softpink/40 px-3 py-1.5 text-xs text-brand-charcoal focus:outline-none"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Patron Rated</option>
                </select>
              </div>
            </div>

            {/* Empty Curation State */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-20 border border-dashed border-brand-softpink/40 rounded-2xl bg-brand-beige/10">
                <p className="text-lg font-serif italic text-brand-charcoal/70">No matching creations found</p>
                <p className="text-xs text-brand-muted mt-2">Try increasing your value limit or resetting filters.</p>
                <button 
                  onClick={() => {
                    setSelectedCategory('all');
                    setMaxPrice(2500);
                  }}
                  className="mt-6 px-6 py-2.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury hover:bg-brand-babypink hover:text-brand-charcoal transition-all"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-brand-softpink/20 hover:border-brand-softpink/50 glow-hover shadow-sm"
                  >
                    {/* Image Showcase */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-brand-beige zoom-container">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover select-none"
                      />
                      <div className="absolute inset-0 bg-brand-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                      {/* Bestseller indicator */}
                      {product.bestseller && (
                        <span className="absolute top-4 left-4 bg-brand-softpink/95 text-brand-charcoal text-[9px] uppercase tracking-luxury px-3 py-1 font-semibold rounded-full border border-white">
                          Bestseller
                        </span>
                      )}

                      {/* Wishlist Heart */}
                      <button 
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-brand-charcoal hover:text-brand-babypink transition-all duration-300 shadow-sm border border-brand-softpink/20 z-10"
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-brand-babypink text-brand-babypink' : 'text-brand-charcoal'}`} />
                      </button>

                      {/* Quick Details Hover Trigger */}
                      <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <button
                          onClick={() => setProduct(product.id)}
                          className="px-4 py-2 bg-white/95 backdrop-blur-md border border-brand-softpink text-brand-charcoal text-[10px] uppercase tracking-luxury font-medium rounded-full hover:bg-brand-charcoal hover:text-white transition-colors duration-300 shadow-sm flex items-center gap-1.5"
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
                        className="text-base font-serif text-brand-charcoal mt-1 cursor-pointer hover:text-brand-babypink transition-colors duration-300 truncate"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs font-semibold text-brand-charcoal mt-1">${product.price.toLocaleString()}</p>
                      
                      <button
                        onClick={() => addToCart(product)}
                        className="mt-4 w-full py-2.5 bg-brand-beige border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" /> Add To Cart
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
