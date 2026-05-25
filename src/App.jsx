import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, User, X, Mail, Phone, MessageSquare, ChevronRight, Menu, Check } from 'lucide-react';

// Import our custom pages
import Home from './pages/Home';
import Collections from './pages/Collections';
import Combo from './pages/Combo';
import ProductSingle from './pages/ProductSingle';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Auth from './pages/Auth';

// Import full products registry
import { ALL_PRODUCTS } from './data/products';

export default function App() {
  // Navigation & Page State
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState('r1');
  const [menuOpen, setMenuOpen] = useState(false);

  // eCommerce State
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeCoupon, setActiveCoupon] = useState(null);
  
  // Auth state
  const [user, setUser] = useState(null);

  // Drawer Toggles
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Scroll to top on page switches
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  }, [currentPage, selectedProductId]);

  // Cart Handlers
  const addToCart = (product, quantity = 1, metal = '18k Rose Gold', size = 'Standard') => {
    setCart((prevCart) => {
      // Check if product already exists with identical specifications
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.metal === metal && item.size === size
      );

      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      }

      return [...prevCart, { product, quantity, metal, size }];
    });
    
    // Auto trigger slide drawer to show success addition
    setCartDrawerOpen(true);
  };

  const updateCartQty = (index, qty) => {
    if (qty < 1) return;
    setCart((prev) => {
      const next = [...prev];
      next[index].quantity = qty;
      return next;
    });
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const clearCart = () => setCart([]);

  // Wishlist Handlers
  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  // Coupon Handlers
  const applyCoupon = (coupon) => setActiveCoupon(coupon);
  const removeCoupon = () => setActiveCoupon(null);

  // Router Navigate Helper
  const navigateTo = (pageName) => {
    setCurrentPage(pageName);
  };

  const setProduct = (id) => {
    setSelectedProductId(id);
    setCurrentPage('product');
  };

  // Sizing quantities total
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setTimeout(() => {
      setNewsletterSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      
      {/* 1. TOP ANNOUNCEMENT HEADER */}
      <div className="w-full bg-[#F8D7E8] text-brand-charcoal py-2 px-6 text-center text-[10px] md:text-xs uppercase tracking-luxury font-semibold border-b border-brand-babypink/30 z-40">
        Complimentary fully insured worldwide shipping on bookings over $500 | Code: <strong className="font-bold underline">ELEGANCE</strong>
      </div>

      {/* 2. FLOATING GLASSMORPHISM NAVBAR */}
      <header className="fixed top-12 left-1/2 transform -translate-x-1/2 w-[92%] md:w-[85%] z-30 transition-all duration-300">
        <div className="glassmorphism rounded-2xl shadow-luxury px-6 md:px-10 py-4 flex items-center justify-between border border-white/40">
          
          {/* Logo / Brand Title */}
          <div 
            onClick={() => navigateTo('home')}
            className="flex flex-col cursor-pointer select-none group"
          >
            <span className="text-xl md:text-2xl font-serif tracking-luxury font-light text-brand-charcoal group-hover:text-brand-babypink transition-colors duration-300">
              BLING BY SHREE
            </span>
            <span className="text-[7px] uppercase tracking-editorial text-brand-muted/70 text-center -mt-0.5">Luxury Boutique</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { id: 'home', label: 'Home' },
              { id: 'collections', label: 'Collections' },
              { id: 'combo', label: 'Combo Collections' },
              { id: 'about', label: 'About Brand' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`text-xs uppercase tracking-luxury font-medium transition-all duration-300 hover:text-brand-babypink relative py-1 ${currentPage === link.id ? 'text-brand-babypink font-semibold' : 'text-brand-charcoal'}`}
              >
                {link.label}
                {currentPage === link.id && (
                  <motion.div 
                    layoutId="activeNavIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-babypink" 
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Interactive Utility Triggers */}
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* User Auth */}
            <button 
              onClick={() => navigateTo(user ? 'home' : 'login')}
              className="text-brand-charcoal hover:text-brand-babypink transition-colors relative flex items-center gap-1.5"
              title={user ? `Logged in as ${user.name}` : 'Login / Register'}
            >
              <User className="w-4.5 h-4.5" />
              {user && (
                <span className="text-[9px] uppercase tracking-widest font-semibold hidden md:inline text-brand-babypink">
                  {user.name.split(' ')[0]}
                </span>
              )}
            </button>

            {/* Wishlist Indicator with glow */}
            <button 
              onClick={() => setWishlistDrawerOpen(true)}
              className="text-brand-charcoal hover:text-brand-babypink transition-colors relative"
            >
              <Heart className={`w-4.5 h-4.5 ${wishlist.length > 0 ? 'text-brand-babypink fill-brand-babypink animate-pulse' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-babypink text-brand-charcoal text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Indicator with total */}
            <button 
              onClick={() => setCartDrawerOpen(true)}
              className="text-brand-charcoal hover:text-brand-babypink transition-colors relative"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-charcoal text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-brand-charcoal hover:text-brand-babypink transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

          </div>
        </div>

        {/* 3. Mobile Navigation Menu Panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 mx-auto w-full glassmorphism rounded-2xl border border-white/50 shadow-luxury overflow-hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'collections', label: 'Collections' },
                  { id: 'combo', label: 'Combo Collections' },
                  { id: 'about', label: 'About Brand' },
                  { id: 'contact', label: 'Contact Coordinates' }
                ].map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      navigateTo(link.id);
                      setMenuOpen(false);
                    }}
                    className={`text-xs uppercase tracking-luxury py-2 text-left border-b border-brand-softpink/20 last:border-b-0 hover:text-brand-babypink ${currentPage === link.id ? 'text-brand-babypink font-semibold' : 'text-brand-charcoal'}`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 4. MAIN PAGE VIEWS WITH TRANSITIONS */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + (currentPage === 'product' ? selectedProductId : '')}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            {currentPage === 'home' && (
              <Home 
                navigateTo={navigateTo} 
                setProduct={setProduct} 
                addToCart={addToCart} 
                wishlist={wishlist} 
                toggleWishlist={toggleWishlist} 
              />
            )}
            {currentPage === 'collections' && (
              <Collections 
                setProduct={setProduct} 
                addToCart={addToCart} 
                wishlist={wishlist} 
                toggleWishlist={toggleWishlist} 
              />
            )}
            {currentPage === 'combo' && (
              <Combo 
                setProduct={setProduct} 
                addToCart={addToCart} 
                wishlist={wishlist} 
                toggleWishlist={toggleWishlist} 
              />
            )}
            {currentPage === 'product' && (
              <ProductSingle 
                productId={selectedProductId}
                backToShop={() => navigateTo('collections')}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            )}
            {currentPage === 'cart' && (
              <Cart 
                cart={cart}
                updateCartQty={updateCartQty}
                removeFromCart={removeFromCart}
                navigateTo={navigateTo}
                activeCoupon={activeCoupon}
                applyCoupon={applyCoupon}
                removeCoupon={removeCoupon}
              />
            )}
            {currentPage === 'checkout' && (
              <Checkout 
                cart={cart}
                activeCoupon={activeCoupon}
                clearCart={clearCart}
                navigateTo={navigateTo}
              />
            )}
            {currentPage === 'about' && <About />}
            {currentPage === 'contact' && <Contact />}
            {(currentPage === 'login' || currentPage === 'signup') && (
              <Auth 
                initialMode={currentPage}
                setUser={setUser}
                navigateTo={navigateTo}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. ELEGANT PINK FOOTER WITH NEWSLETTER */}
      <footer className="bg-[#F8D7E8] border-t border-brand-babypink/30 pt-16 pb-8 text-brand-charcoal relative z-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-brand-babypink/20 pb-12">
            
            {/* Col 1: About & Info */}
            <div className="space-y-4">
              <span className="text-lg font-serif tracking-luxury font-light">BLING BY SHREE</span>
              <p className="text-[11px] font-light leading-relaxed max-w-xs text-brand-charcoal/80">
                A private-atelier feminine jewelry house specializing in ethically-sourced conflict-free GIA diamonds, AAA Japanese Akoya pearls, and mirror-polished 18k rose gold designs.
              </p>
              <div className="flex gap-4 pt-2">
                <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold cursor-pointer hover:text-brand-babypink">Instagram</span>
                <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold cursor-pointer hover:text-brand-babypink">Pinterest</span>
                <span className="text-xs uppercase tracking-luxury text-brand-charcoal font-semibold cursor-pointer hover:text-brand-babypink">Atelier Log</span>
              </div>
            </div>

            {/* Col 2: Navigation Curation */}
            <div className="space-y-3">
              <h4 className="text-[11px] uppercase tracking-luxury font-bold">Collections</h4>
              <ul className="space-y-2 text-xs font-light">
                <li onClick={() => navigateTo('collections')} className="cursor-pointer hover:text-brand-babypink transition-colors">Fine Diamond Rings</li>
                <li onClick={() => navigateTo('collections')} className="cursor-pointer hover:text-brand-babypink transition-colors">Akoya Pearl Necklaces</li>
                <li onClick={() => navigateTo('collections')} className="cursor-pointer hover:text-brand-babypink transition-colors">Teardrop Post Earrings</li>
                <li onClick={() => navigateTo('combo')} className="cursor-pointer hover:text-brand-babypink transition-colors">Bridal Combination Sets</li>
              </ul>
            </div>

            {/* Col 3: Customer Care & coordinates */}
            <div className="space-y-3">
              <h4 className="text-[11px] uppercase tracking-luxury font-bold">Salon Coordinates</h4>
              <ul className="space-y-2 text-xs font-light">
                <li onClick={() => navigateTo('contact')} className="cursor-pointer hover:text-brand-babypink transition-colors">Book Private Appointment</li>
                <li onClick={() => navigateTo('contact')} className="cursor-pointer hover:text-brand-babypink transition-colors">Sizing alterations Care</li>
                <li>GIA verification tracker</li>
                <li>Lifetime Atelier warranty terms</li>
              </ul>
            </div>

            {/* Col 4: Elegant Newsletter Subscription */}
            <div className="space-y-4">
              <h4 className="text-[11px] uppercase tracking-luxury font-bold">Private Gazette</h4>
              <p className="text-[11px] font-light leading-relaxed text-brand-charcoal/80">
                Register to receive early releases, private salon coordinates, and editorial design notes.
              </p>
              
              {newsletterSubscribed ? (
                <div className="text-xs text-brand-babypink bg-brand-charcoal p-3 rounded-lg flex items-center gap-2 font-medium">
                  <Check className="w-4 h-4 text-brand-babypink" /> Gazette coordinates verified.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input 
                    type="email" 
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Lady Evelyn..." 
                    className="flex-grow bg-white border border-brand-babypink/40 px-3 py-2 text-xs focus:outline-none focus:border-brand-charcoal font-light"
                  />
                  <button 
                    type="submit"
                    className="px-4 py-2 bg-brand-charcoal text-white text-xs uppercase tracking-luxury hover:bg-brand-babypink hover:text-brand-charcoal transition-all"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[10px] text-brand-charcoal/70 uppercase tracking-widest text-center">
            <span>© 2026 BLING BY SHREE Atelier. All rights reserved.</span>
            <div className="flex gap-6 mt-4 sm:mt-0 justify-center">
              <span className="hover:text-brand-babypink cursor-pointer">Ethical Codicil</span>
              <span className="hover:text-brand-babypink cursor-pointer">Encryption Privacy</span>
              <span className="hover:text-brand-babypink cursor-pointer">Shipping Terms</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 6. PERSISTENT WISHLIST DRAWERS OVERLAY */}
      <AnimatePresence>
        {wishlistDrawerOpen && (
          <>
            {/* Blurred backing */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setWishlistDrawerOpen(false)}
              className="fixed inset-0 bg-brand-charcoal/40 backdrop-blur-sm z-50"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 flex flex-col border-l border-brand-softpink/40"
            >
              <div className="p-6 border-b border-brand-softpink/30 flex items-center justify-between">
                <h3 className="text-lg font-serif text-brand-charcoal flex items-center gap-2">
                  <Heart className="w-5 h-5 text-brand-babypink fill-brand-babypink" /> Wishlist Curations
                </h3>
                <button onClick={() => setWishlistDrawerOpen(false)} className="p-1 hover:text-brand-babypink transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Wishlist Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {wishlist.length === 0 ? (
                  <div className="text-center py-20 space-y-4">
                    <Heart className="w-8 h-8 text-brand-softpink mx-auto" />
                    <p className="text-xs text-brand-muted font-light leading-relaxed">
                      Your curation list is empty. Heart items to review them here.
                    </p>
                  </div>
                ) : (
                  wishlist.map((id) => {
                    const product = ALL_PRODUCTS.find((p) => p.id === id);
                    if (!product) return null;
                    return (
                      <div key={id} className="flex gap-4 items-center justify-between p-4 bg-brand-beige/30 border border-brand-softpink/20 rounded-2xl hover:border-brand-softpink transition-all">
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-brand-beige flex-shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 onClick={() => { setProduct(product.id); setWishlistDrawerOpen(false); }} className="text-xs font-serif font-bold text-brand-charcoal cursor-pointer hover:text-brand-babypink truncate max-w-[150px]">{product.name}</h4>
                            <p className="text-[10px] text-brand-muted mt-0.5">${product.price.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => { addToCart(product); toggleWishlist(product.id); }}
                            className="px-3 py-1.5 bg-brand-charcoal text-white text-[9px] uppercase tracking-luxury hover:bg-brand-babypink hover:text-brand-charcoal transition-all"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="p-1.5 text-brand-muted hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="p-6 border-t border-brand-softpink/30 bg-brand-beige/25">
                <button 
                  onClick={() => { setWishlistDrawerOpen(false); navigateTo('collections'); }}
                  className="w-full py-3 bg-brand-charcoal text-white text-xs uppercase tracking-luxury text-center hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300"
                >
                  Continue Curation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 7. PERSISTENT MINI-CART DRAWER OVERLAY */}
      <AnimatePresence>
        {cartDrawerOpen && (
          <>
            {/* Blurred backing */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartDrawerOpen(false)}
              className="fixed inset-0 bg-brand-charcoal/40 backdrop-blur-sm z-50"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 flex flex-col border-l border-brand-softpink/40"
            >
              <div className="p-6 border-b border-brand-softpink/30 flex items-center justify-between">
                <h3 className="text-lg font-serif text-brand-charcoal flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-babypink" /> Your Booking Carts
                </h3>
                <button onClick={() => setCartDrawerOpen(false)} className="p-1 hover:text-brand-babypink transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-4">
                    <ShoppingBag className="w-8 h-8 text-brand-softpink mx-auto" />
                    <p className="text-xs text-brand-muted font-light leading-relaxed">
                      Your shopping cart is currently empty. Add masterpieces.
                    </p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-center justify-between p-4 bg-brand-beige/20 border border-brand-softpink/20 rounded-2xl">
                      <div className="flex gap-3 items-center">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-brand-beige flex-shrink-0">
                          <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 onClick={() => { setProduct(item.product.id); setCartDrawerOpen(false); }} className="text-xs font-serif font-bold text-brand-charcoal cursor-pointer hover:text-brand-babypink truncate max-w-[150px]">{item.product.name}</h4>
                          <p className="text-[9px] text-brand-muted mt-0.5">Qty: {item.quantity} | {item.metal}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-brand-charcoal">${(item.product.price * item.quantity).toLocaleString()}</span>
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="text-brand-muted hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Drawer Footers */}
              <div className="p-6 border-t border-brand-softpink/30 bg-brand-beige/25 space-y-4">
                <div className="flex justify-between items-baseline text-sm font-serif">
                  <span className="font-bold text-brand-charcoal">Subtotal estimate</span>
                  <span className="text-xl font-bold text-brand-charcoal">${subtotal.toLocaleString()}</span>
                </div>
                
                <div className="space-y-2">
                  <button 
                    onClick={() => { setCartDrawerOpen(false); navigateTo('cart'); }}
                    className="w-full py-3 bg-white border border-brand-softpink text-brand-charcoal text-xs uppercase tracking-luxury text-center hover:bg-brand-softpink transition-all duration-300 font-medium"
                  >
                    Review Full Bag
                  </button>
                  <button 
                    onClick={() => { setCartDrawerOpen(false); navigateTo('checkout'); }}
                    disabled={cart.length === 0}
                    className="w-full py-3.5 bg-brand-charcoal text-white text-xs uppercase tracking-luxury text-center hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury disabled:opacity-40 disabled:cursor-not-allowed font-medium"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 8. FLOATING WHATSAPP CHAT WIDGET (Luxury Concierge Touch) */}
      <a 
        href="https://wa.me/33142688400" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full shadow-2xl z-40 flex items-center gap-2 hover:scale-105 transition-all duration-300 hover:bg-emerald-100"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
        <span className="text-xs uppercase tracking-luxury font-bold font-sans">Luxury Concierge</span>
      </a>

    </div>
  );
}

// Custom trash helper since lucide-react Trash2 is used
function Trash2(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}
