"use client";

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function CartDrawer() {
  const { 
    cart, 
    isCartOpen, 
    setCartOpen, 
    updateQuantity, 
    removeFromCart,
    setCheckoutOpen
  } = useCartStore();

  const drawerRef = useRef(null);

  // Close drawer on clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        setCartOpen(false);
      }
    };

    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('mousedown', handleOutsideClick);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isCartOpen, setCartOpen]);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckoutClick = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div 
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-luxury-black border-l border-white/5 z-50 flex flex-col justify-between shadow-2xl text-white"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold tracking-editorial uppercase">Your Cart</h2>
                <p className="text-[10px] text-luxury-warmGray mt-0.5">
                  {cart.length === 0 ? 'Empty' : `${cart.reduce((t, i) => t + i.quantity, 0)} items`}
                </p>
              </div>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-1 hover:text-luxury-warmGray transition-colors duration-200"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 no-scrollbar divide-y divide-white/5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-xs text-luxury-lightGray tracking-widest uppercase">Your cart is empty.</p>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="text-[10px] tracking-widest uppercase text-white underline hover:text-luxury-warmGray transition-colors duration-200"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={`${item.product.id}-${item.size}`} className="py-4 flex gap-4 first:pt-0">
                    <div className="relative w-20 h-24 bg-luxury-dark border border-white/5 overflow-hidden flex-shrink-0">
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xs font-medium tracking-wide">{item.product.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.product.id, item.size)}
                            className="text-luxury-lightGray hover:text-red-400 transition-colors duration-200"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-[10px] text-luxury-warmGray mt-0.5">Size: {item.size}</p>
                        <p className="text-[10px] text-luxury-warmGray mt-0.5">Color: {item.product.color}</p>
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="flex items-center border border-white/10 rounded-sm">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="px-2 py-1 text-luxury-warmGray hover:text-white transition-colors duration-200"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="px-2 text-xs font-mono">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="px-2 py-1 text-luxury-warmGray hover:text-white transition-colors duration-200"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                        <p className="text-xs font-mono">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-luxury-dark/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs tracking-widest text-luxury-warmGray uppercase">Subtotal</span>
                  <span className="text-base font-mono font-medium">₹{subtotal.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleCheckoutClick}
                  className="w-full py-4 bg-white text-luxury-black font-semibold text-xs tracking-widest uppercase hover:bg-luxury-warmGray transition-colors duration-300 flex items-center justify-center gap-2 group"
                >
                  Proceed to Payment
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <p className="text-[9px] text-luxury-lightGray text-center mt-3 tracking-wider">
                  Shipping and taxes calculated at checkout.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
