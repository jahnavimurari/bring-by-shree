import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ArrowRight, CreditCard, Lock, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Checkout({ cart, activeCoupon, clearCart, navigateTo }) {
  // Contact and Shipping forms state
  const [formData, setFormData] = useState({
    email: '', name: '', address: '', city: '', zip: '',
    cardName: '', cardNumber: '', cardExpiry: '', cardCvv: ''
  });

  const [checkoutStep, setCheckoutStep] = useState(1); // 1 = Shipping, 2 = Payment, 3 = Success!
  const [loading, setLoading] = useState(false);

  // Price calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  const discount = activeCoupon 
    ? activeCoupon.type === 'percent' 
      ? subtotal * (activeCoupon.value / 100) 
      : activeCoupon.value 
    : 0;

  const total = Math.max(0, subtotal - discount);
  const isFreeShipping = subtotal >= 500;
  const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : 45);
  const finalTotal = total + shipping;

  const handleNextStep = (e) => {
    e.preventDefault();
    if (checkoutStep === 1) {
      if (!formData.email || !formData.name || !formData.address || !formData.city || !formData.zip) {
        alert("Please fill in all shipping fields.");
        return;
      }
      setCheckoutStep(2);
    }
  };

  const handleCompleteOrder = (e) => {
    e.preventDefault();
    if (!formData.cardName || !formData.cardNumber || !formData.cardExpiry || !formData.cardCvv) {
      alert("Please enter all card details.");
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCheckoutStep(3); // Success Screen
      clearCart(); // Wipe cart once checkout is complete
    }, 2000);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        
        {/* Header Breadcrumbs */}
        <div className="flex justify-between items-center border-b border-brand-softpink/30 pb-6 mb-10">
          <div>
            <h1 className="text-3xl font-serif text-brand-charcoal">Checkout Booking</h1>
            <p className="text-xs font-light text-brand-muted mt-1">Provide delivery address details and settle your order.</p>
          </div>
          
          {/* Breadcrumb Steps */}
          <div className="flex items-center gap-2">
            <span className={`text-xs uppercase font-medium tracking-wide ${checkoutStep >= 1 ? 'text-brand-babypink' : 'text-brand-muted'}`}>Shipping</span>
            <span className="text-[10px] text-brand-muted">/</span>
            <span className={`text-xs uppercase font-medium tracking-wide ${checkoutStep >= 2 ? 'text-brand-babypink' : 'text-brand-muted'}`}>Payment</span>
            <span className="text-[10px] text-brand-muted">/</span>
            <span className={`text-xs uppercase font-medium tracking-wide ${checkoutStep === 3 ? 'text-brand-babypink' : 'text-brand-muted'}`}>Success</span>
          </div>
        </div>

        {/* checkout screen splits */}
        {checkoutStep === 3 ? (
          
          /* Step 3: SUCCESS Receipt screen */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 px-6 border border-brand-softpink/40 rounded-3xl bg-brand-beige/20 max-w-xl mx-auto space-y-6"
          >
            <CheckCircle2 className="w-16 h-16 text-brand-babypink mx-auto" />
            <h2 className="text-3xl font-serif text-brand-charcoal">Your Curation is Booked!</h2>
            <div className="w-12 h-[1px] bg-brand-babypink mx-auto"></div>
            
            <p className="text-sm font-light text-brand-charcoal/80 leading-relaxed font-sans max-w-sm mx-auto">
              Masterpieces have been reserved under your name. A verification document and GIA certificate tracker have been sent to <strong className="font-semibold">{formData.email}</strong>.
            </p>

            <div className="p-4 bg-white rounded-2xl border border-brand-softpink/20 text-left space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-luxury text-brand-charcoal border-b border-brand-softpink/20 pb-2">Receipt Details</h4>
              <div className="flex justify-between text-xs text-brand-muted">
                <span>Patron Name:</span>
                <span className="font-semibold text-brand-charcoal">{formData.name}</span>
              </div>
              <div className="flex justify-between text-xs text-brand-muted">
                <span>Shipping Address:</span>
                <span className="font-semibold text-brand-charcoal">{formData.address}, {formData.city}</span>
              </div>
              <div className="flex justify-between text-xs text-brand-muted">
                <span>Booking ID:</span>
                <span className="font-semibold text-brand-charcoal uppercase text-brand-babypink font-mono">BBS-843-{(Math.floor(Math.random() * 9000) + 1000)}</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('home')}
              className="mt-6 px-8 py-3.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300"
            >
              Return Home
            </button>
          </motion.div>

        ) : (
          
          /* Steps 1 & 2: Forms & summaries */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Forms Panel */}
            <div className="lg:col-span-2 space-y-6">
              
              {checkoutStep === 1 ? (
                
                /* Step 1 Form: Shipping Details */
                <form onSubmit={handleNextStep} className="p-6 bg-brand-beige/20 rounded-3xl border border-brand-softpink/25 space-y-4">
                  <h3 className="text-lg font-serif text-brand-charcoal border-b border-brand-softpink/25 pb-3">Delivery Shipping Information</h3>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Email Coordinates</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="evelyn@fashion.com"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Full Legal Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="Lady Evelyn de-Valois"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Residence Address</label>
                    <input 
                      type="text" 
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="Apartment 4B, 18 Elysee Place"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">City</label>
                      <input 
                        type="text" 
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                        placeholder="Paris"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Postal / ZIP Code</label>
                      <input 
                        type="text" 
                        required
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                        placeholder="75001"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-4 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Proceed to Payment Details <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

              ) : (

                /* Step 2 Form: Payment particulars */
                <form onSubmit={handleCompleteOrder} className="p-6 bg-brand-beige/20 rounded-3xl border border-brand-softpink/25 space-y-4">
                  <h3 className="text-lg font-serif text-brand-charcoal border-b border-brand-softpink/25 pb-3">Precious Value Settlement</h3>
                  
                  <div className="p-4 bg-white rounded-2xl border border-brand-softpink/20 space-y-2 flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-brand-babypink" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-luxury text-brand-charcoal">Direct Credit Settlement</h4>
                      <p className="text-[10px] text-brand-muted">Fully encrypted high-jewelry checkout transaction.</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Cardholder Legal Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.cardName}
                      onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="EVELYN DE VALOIS"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Credit Card Number</label>
                    <input 
                      type="text" 
                      required
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                      placeholder="4111 2222 3333 4444"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">Expiry Date</label>
                      <input 
                        type="text" 
                        required
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                        placeholder="MM / YY"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold">CVV Code</label>
                      <input 
                        type="password" 
                        maxLength="3"
                        required
                        value={formData.cardCvv}
                        onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value })}
                        className="w-full bg-white border border-brand-softpink/40 px-3 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                        placeholder="•••"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep(1)}
                      className="px-6 py-4 bg-white border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury hover:bg-brand-softpink transition-colors duration-300"
                    >
                      Back
                    </button>
                    
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-4 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 flex items-center justify-center gap-2 shadow-luxury"
                    >
                      {loading ? (
                        <span>Validating Secure Line...</span>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" /> Confirm Settlement of ${finalTotal.toLocaleString()}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>

            {/* Order Curation Sidebar recap */}
            <div className="p-6 bg-brand-beige rounded-3xl border border-brand-softpink/30 space-y-6">
              <h3 className="text-lg font-serif text-brand-charcoal border-b border-brand-softpink/20 pb-3">Selected Curation</h3>
              
              <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-white border border-brand-softpink/20 flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-serif text-brand-charcoal truncate font-medium">{item.product.name}</h4>
                      <p className="text-[9px] text-brand-muted">Qty: {item.quantity} | {item.metal}</p>
                    </div>
                    <span className="text-xs font-semibold text-brand-charcoal">${(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Pricing specifics */}
              <div className="border-t border-brand-softpink/25 pt-4 space-y-3">
                <div className="flex justify-between text-xs text-brand-muted">
                  <span>Jewelry Subtotal</span>
                  <span className="font-semibold text-brand-charcoal">${subtotal.toLocaleString()}</span>
                </div>

                {activeCoupon && (
                  <div className="flex justify-between text-xs text-brand-babypink font-medium">
                    <span>Coupon ({activeCoupon.code})</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-xs text-brand-muted">
                  <span>Insured Express Shipping</span>
                  {isFreeShipping ? (
                    <span className="text-green-500 font-medium">Complimentary</span>
                  ) : (
                    <span className="font-semibold text-brand-charcoal">$45.00</span>
                  )}
                </div>

                <div className="border-t border-brand-softpink/20 pt-3 flex justify-between items-baseline">
                  <span className="text-sm font-serif font-bold text-brand-charcoal font-semibold">Total Settle</span>
                  <span className="text-xl font-serif font-bold text-brand-charcoal">${finalTotal.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="p-3 bg-white rounded-xl border border-brand-softpink/20 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-babypink" />
                <span className="text-[9px] uppercase tracking-luxury font-bold text-brand-charcoal">Guaranteed Authentic Products</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
