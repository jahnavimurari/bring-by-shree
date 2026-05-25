import React, { useState } from 'react';
import { ShoppingBag, Trash2, ArrowRight, Tag, Gift, Percent, Plus, Minus } from 'lucide-react';

export default function Cart({ cart, updateCartQty, removeFromCart, navigateTo, activeCoupon, applyCoupon, removeCoupon }) {
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  // Calculate prices
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  const discount = activeCoupon 
    ? activeCoupon.type === 'percent' 
      ? subtotal * (activeCoupon.value / 100) 
      : activeCoupon.value 
    : 0;

  const total = Math.max(0, subtotal - discount);
  const isFreeShipping = subtotal >= 500;
  const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : 45);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode) return;
    
    // Simulate luxury coupon check
    if (couponCode.toUpperCase() === 'ELEGANCE') {
      applyCoupon({ code: 'ELEGANCE', type: 'percent', value: 15 });
      setCouponError('');
      setCouponCode('');
    } else if (couponCode.toUpperCase() === 'BOUTIQUE') {
      applyCoupon({ code: 'BOUTIQUE', type: 'flat', value: 100 });
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon code. Try ELEGANCE (15% off) or BOUTIQUE ($100 off)');
    }
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header Title */}
        <div className="border-b border-brand-softpink/30 pb-6 mb-10 text-center md:text-left">
          <h1 className="text-4xl font-serif text-brand-charcoal">Your Shopping Bag</h1>
          <p className="text-xs font-light text-brand-muted tracking-wide mt-1">
            Review your selected masterpieces and complete your boutique booking.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-brand-softpink/30 rounded-3xl bg-brand-beige/10 max-w-xl mx-auto space-y-6">
            <ShoppingBag className="w-12 h-12 text-brand-softpink mx-auto" />
            <h2 className="text-2xl font-serif italic text-brand-charcoal">Your bag is currently empty</h2>
            <p className="text-xs text-brand-muted max-w-xs mx-auto leading-relaxed">
              Explore our exquisite, handcrafted selections of rings, neck pieces, and bridal combos to curate your personal style.
            </p>
            <button
              onClick={() => navigateTo('collections')}
              className="px-8 py-3.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* 1. Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                {cart.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex flex-col sm:flex-row gap-6 p-6 bg-brand-beige/20 rounded-2xl border border-brand-softpink/20 hover:border-brand-softpink/40 transition-all duration-300 items-start sm:items-center justify-between"
                  >
                    
                    {/* Image and Details */}
                    <div className="flex gap-4 items-center">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-brand-beige border border-brand-softpink/20 flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="text-sm font-serif text-brand-charcoal font-medium">{item.product.name}</h3>
                        <p className="text-[10px] text-brand-muted mt-0.5">Category: {item.product.category}</p>
                        
                        {/* Selected Sizing and Metal Info */}
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-[9px] uppercase bg-white border border-brand-softpink/30 text-brand-charcoal px-2 py-0.5 rounded font-medium">
                            {item.metal}
                          </span>
                          <span className="text-[9px] uppercase bg-white border border-brand-softpink/30 text-brand-charcoal px-2 py-0.5 rounded font-medium">
                            Size: {item.size}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                      <div className="flex items-center justify-between border border-brand-softpink/60 px-3 py-1.5 bg-white w-28">
                        <button 
                          onClick={() => updateCartQty(idx, item.quantity - 1)}
                          className="text-brand-charcoal hover:text-brand-babypink"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-sans font-semibold text-brand-charcoal">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQty(idx, item.quantity + 1)}
                          className="text-brand-charcoal hover:text-brand-babypink"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right sm:w-24">
                        <span className="text-sm font-semibold text-brand-charcoal">${(item.product.price * item.quantity).toLocaleString()}</span>
                      </div>

                      <button
                        onClick={() => removeFromCart(idx)}
                        className="p-2 text-brand-muted hover:text-red-400 transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Order Customizer Box */}
              <div className="p-6 bg-brand-beige/20 rounded-2xl border border-brand-softpink/20 space-y-3">
                <label className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-brand-babypink" /> Gift Wrapping & Boutique Delivery Notes
                </label>
                <textarea 
                  rows="3"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Enter ring sizes, custom card greeting wording, or wedding anniversary packaging instructions..."
                  className="w-full bg-white border border-brand-softpink/40 p-4 text-xs font-light focus:outline-none focus:border-brand-babypink"
                />
              </div>

            </div>

            {/* 2. Order Summary Sidebar */}
            <div className="space-y-6">
              <div className="p-6 bg-brand-beige rounded-2xl border border-brand-softpink/40 space-y-6">
                <h3 className="text-lg font-serif text-brand-charcoal border-b border-brand-softpink/30 pb-3">Order Summary</h3>

                {/* Subtotals & Taxes */}
                <div className="space-y-3.5">
                  <div className="flex justify-between text-xs text-brand-muted">
                    <span>Selected Creations Subtotal</span>
                    <span className="font-semibold text-brand-charcoal">${subtotal.toLocaleString()}</span>
                  </div>

                  {activeCoupon && (
                    <div className="flex justify-between text-xs text-brand-babypink font-medium">
                      <span className="flex items-center gap-1">
                        <Percent className="w-3.5 h-3.5" /> Coupon ({activeCoupon.code})
                      </span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-xs text-brand-muted">
                    <span>Valuable Fully Insured Courier</span>
                    {isFreeShipping ? (
                      <span className="text-green-500 font-medium">Complimentary</span>
                    ) : (
                      <span className="font-semibold text-brand-charcoal">$45.00</span>
                    )}
                  </div>
                  
                  {!isFreeShipping && (
                    <p className="text-[10px] text-brand-babypink/80 italic leading-snug">
                      Spend ${(500 - subtotal).toLocaleString()} more to unlock Complimentary luxury shipping!
                    </p>
                  )}

                  <div className="border-t border-brand-softpink/20 pt-4 flex justify-between items-baseline">
                    <span className="text-sm font-serif font-bold text-brand-charcoal">Estimated Total</span>
                    <span className="text-2xl font-serif font-bold text-brand-charcoal">${(total + shipping).toLocaleString()}</span>
                  </div>
                </div>

                {/* Coupon Application Box */}
                <div className="pt-4 border-t border-brand-softpink/20 space-y-3">
                  <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-brand-babypink" /> Promo Code
                  </span>
                  
                  {activeCoupon ? (
                    <div className="flex items-center justify-between bg-white border border-brand-softpink/50 px-3 py-2 rounded">
                      <span className="text-xs font-semibold text-brand-babypink uppercase tracking-wide">
                        {activeCoupon.code} Applied (15% Off)
                      </span>
                      <button 
                        onClick={removeCoupon}
                        className="text-[10px] uppercase font-bold text-brand-muted hover:text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="ELEGANCE" 
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 bg-white border border-brand-softpink/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-babypink uppercase font-semibold"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2 bg-brand-charcoal text-white text-xs uppercase tracking-luxury hover:bg-brand-babypink hover:text-brand-charcoal transition-all"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && <p className="text-[10px] text-red-400 font-medium">{couponError}</p>}
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={() => navigateTo('checkout')}
                  className="w-full py-4 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury hover:shadow-luxuryHover flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Secure checkout assurances */}
              <div className="p-4 border border-brand-softpink/30 rounded-xl text-center space-y-1.5 bg-white/40">
                <span className="text-[10px] uppercase tracking-luxury font-bold text-brand-charcoal">Secure Luxury Checkout Assured</span>
                <p className="text-[10px] font-light text-brand-muted leading-relaxed">
                  Encryption ensures 100% security for credit cards, wire transfers, and bank coordinates.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
