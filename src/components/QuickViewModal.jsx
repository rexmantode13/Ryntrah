"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Check } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function QuickViewModal({ product, onClose }) {
  const { wishlist, toggleWishlist, addToCart } = useCartStore();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [addedNotify, setAddedNotify] = useState(false);
  const modalRef = useRef(null);

  const isLiked = wishlist.includes(product?.id);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      setActiveImageIndex(0);
      setSelectedSize("");
      setErrorMsg("");
      setAddedNotify(false);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);

  // Click outside to close
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [onClose]);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      setErrorMsg("Please select a size");
      return;
    }
    setErrorMsg("");
    addToCart(product, selectedSize);
    setAddedNotify(true);
    setTimeout(() => {
      setAddedNotify(false);
      onClose();
    }, 1200);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
        
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div 
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-4xl bg-luxury-black border border-white/5 shadow-2xl flex flex-col md:flex-row text-white z-10 max-h-[90vh] md:max-h-[85vh] overflow-y-auto rounded-sm no-scrollbar"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2 bg-luxury-black/50 border border-white/10 hover:border-white/30 rounded-full text-white/80 hover:text-white transition-all duration-200"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Left Column: Product Image Gallery */}
          <div className="w-full md:w-1/2 flex flex-col md:flex-row gap-4 p-6 md:p-8">
            {/* Thumbnails (Vertical list on left of main image) */}
            {product.images.length > 1 && (
              <div className="flex md:flex-col gap-2 order-2 md:order-1 flex-row">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-14 h-18 bg-luxury-dark border overflow-hidden rounded-sm transition-all duration-200 ${
                      activeImageIndex === idx ? 'border-white' : 'border-white/10 hover:border-white/40'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Main Display Image */}
            <div className="flex-1 aspect-[3/4] bg-luxury-dark border border-white/5 relative order-1 md:order-2 overflow-hidden rounded-sm">
              <img 
                src={product.images[activeImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Product Info & Configuration */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Categories & Likes */}
              <div className="flex justify-between items-center">
                <span className="text-[10px] tracking-extreme text-luxury-warmGray uppercase font-medium">
                  {product.category}
                </span>
                <button 
                  onClick={handleWishlistToggle}
                  className="flex items-center gap-1 text-[10px] tracking-widest text-white/70 hover:text-white transition-colors duration-250 uppercase font-mono"
                >
                  <Heart size={12} className={isLiked ? "fill-white text-white" : ""} />
                  {isLiked ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
              </div>

              {/* Title & Price */}
              <div className="space-y-2">
                <h2 className="text-xl md:text-3xl font-light tracking-wide uppercase font-editorial">
                  {product.name}
                </h2>
                <div className="text-lg font-mono font-light text-luxury-warmGray">
                  ₹{product.price.toLocaleString()}
                </div>
              </div>

              {/* Details & Specs */}
              <p className="text-xs text-luxury-warmGray font-light leading-relaxed">
                {product.description}
              </p>

              {/* Colorway Info */}
              <div className="text-xs">
                <span className="text-luxury-lightGray tracking-wider font-light uppercase mr-2">Color:</span>
                <span className="font-medium text-white">{product.color}</span>
              </div>

              {/* Size Selector */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-luxury-lightGray tracking-wider font-light uppercase">Select Size:</span>
                  {errorMsg && <span className="text-red-400 font-medium text-[10px]">{errorMsg}</span>}
                </div>
                <div className="flex items-center gap-2.5">
                  {product.sizes.map((size) => (
                    <button 
                      key={size}
                      onClick={() => {
                        setSelectedSize(size);
                        setErrorMsg("");
                      }}
                      className={`text-xs font-mono w-9 h-9 flex items-center justify-center border rounded-sm transition-all duration-200 ${
                        selectedSize === size 
                          ? 'border-white bg-white text-luxury-black font-semibold' 
                          : 'border-white/10 text-white/75 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bulleted Material Details */}
              <div className="space-y-2 pt-2">
                <h4 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Materials & Care</h4>
                <ul className="grid grid-cols-2 gap-2 text-[10px] text-luxury-warmGray font-light">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-white/40 rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions Panel */}
            <div className="pt-8 border-t border-white/5 mt-8 space-y-4">
              <button 
                onClick={handleAddToCart}
                disabled={addedNotify}
                className={`w-full py-4 font-semibold text-xs tracking-extreme uppercase transition-all duration-300 flex items-center justify-center gap-2 rounded-sm ${
                  addedNotify 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white text-luxury-black hover:bg-luxury-warmGray'
                }`}
              >
                {addedNotify ? (
                  <>
                    <Check size={14} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} />
                    Add to Bag
                  </>
                )}
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
