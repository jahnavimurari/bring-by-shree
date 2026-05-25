import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, User, ShieldAlert, Sparkles, Check } from 'lucide-react';

export default function Auth({ initialMode = 'login', setUser, navigateTo }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'signup'
  
  // Input fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Validation state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!email || !password) {
      setError('Please fill in all standard credentials.');
      return;
    }

    if (mode === 'signup') {
      if (!name) {
        setError('Please enter your full legal name.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please verify your entries.');
        return;
      }

      // Simulate registration
      setSuccess(true);
      setTimeout(() => {
        setUser({ name, email });
        navigateTo('home');
      }, 1500);

    } else {
      // Simulate login
      setSuccess(true);
      setTimeout(() => {
        setUser({ name: email.split('@')[0].toUpperCase(), email });
        navigateTo('home');
      }, 1500);
    }
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-white flex items-center justify-center relative overflow-hidden">
      
      {/* Background soft lighting overlays */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-brand-babypink/15 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[300px] bg-brand-softpink/15 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md mx-auto bg-white/70 backdrop-blur-md border border-brand-softpink/40 rounded-3xl p-8 md:p-10 shadow-luxury"
        >
          
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs uppercase tracking-editorial text-brand-babypink font-semibold flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Private Lounge Membership
            </span>
            <h1 className="text-3xl font-serif text-brand-charcoal">
              {mode === 'login' ? 'Patron Log In' : 'Create Fine Account'}
            </h1>
            <p className="text-xs font-light text-brand-muted leading-relaxed">
              {mode === 'login' 
                ? 'Sign in to access your saved wishlist curations and order tracking.' 
                : 'Join our exclusive program for early release previews, custom sizing, and complimentary alterations.'}
            </p>
          </div>

          {/* Validation Indicators */}
          {error && (
            <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2 font-sans font-light">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" /> {error}
            </div>
          )}

          {success && (
            <div className="p-3 mb-4 bg-brand-softpink/20 border border-brand-softpink text-brand-charcoal text-xs rounded-xl flex items-center gap-2 font-sans font-medium">
              <Check className="w-4 h-4 text-brand-babypink flex-shrink-0" /> Verified. Accessing secure line...
            </div>
          )}

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-brand-babypink" /> Full Legal Name
                </label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-brand-softpink/40 px-3.5 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                  placeholder="Lady Evelyn de-Valois"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-brand-babypink" /> Email Address
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-brand-softpink/40 px-3.5 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                placeholder="evelyn@fashion.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-brand-babypink" /> Private Key / Password
              </label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-brand-softpink/40 px-3.5 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                placeholder="••••••••"
              />
            </div>

            {mode === 'signup' && (
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-luxury text-brand-charcoal font-semibold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-brand-babypink" /> Re-enter Password
                </label>
                <input 
                  type="password" 
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-brand-softpink/40 px-3.5 py-2.5 text-xs font-light focus:outline-none focus:border-brand-babypink"
                  placeholder="••••••••"
                />
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 mt-2 bg-brand-charcoal text-white text-xs uppercase tracking-luxury font-medium hover:bg-brand-babypink hover:text-brand-charcoal transition-all duration-300 shadow-luxury"
            >
              {mode === 'login' ? 'Access Private Lounge' : 'Confirm Registration'}
            </button>

          </form>

          {/* Mode Switcher */}
          <div className="mt-8 pt-6 border-t border-brand-softpink/20 text-center">
            <span className="text-xs text-brand-muted font-sans font-light">
              {mode === 'login' ? "Haven't curated an account?" : "Already registered as a member?"}
            </span>
            <button 
              onClick={() => {
                setError('');
                setMode(mode === 'login' ? 'signup' : 'login');
              }}
              className="ml-1.5 text-xs uppercase tracking-widest text-brand-babypink hover:text-brand-charcoal font-semibold transition-colors duration-300"
            >
              {mode === 'login' ? 'Create Account' : 'Log In Instead'}
            </button>
          </div>

        </motion.div>
      </div>

    </div>
  );
}
