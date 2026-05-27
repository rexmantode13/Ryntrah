"use client";

import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function ProductCard({ product, onQuickView }) {
  const { wishlist, toggleWishlist, addToCart } = useCartStore();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");

  const isLiked = wishlist.includes(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const sizeToUse = selectedSize || product.sizes[0];
    addToCart(product, sizeToUse);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleCardClick = () => {
    if (onQuickView) {
      onQuickView(product);
    }
  };

  return (
    <div 
      className="group relative flex flex-col justify-between overflow-hidden bg-luxury-black text-white cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setSelectedSize(""); // Reset size choice on hover exit
      }}
      onClick={handleCardClick}
    >
      
      {/* Product Image Panel */}
      <div className="relative w-full aspect-[3/4] bg-luxury-dark overflow-hidden border border-white/5 rounded-sm">
        
        {/* Wishlist Button Overlay */}
        <button 
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 z-20 p-2 bg-luxury-black/60 rounded-full backdrop-blur-md border border-white/10 hover:border-white/30 text-white transition-all duration-300"
          aria-label="Add to wishlist"
        >
          <Heart size={14} className={isLiked ? "fill-white text-white" : "text-white"} />
        </button>

        {/* New Arrival Tag */}
        {product.isNewArrival && (
          <span className="absolute top-4 left-4 z-20 px-2.5 py-1 bg-white text-luxury-black text-[8px] font-bold tracking-widest uppercase rounded-[1px]">
            New In
          </span>
        )}

        {/* Hover Zoom Image (Single POV) */}
        <div className="w-full h-full relative">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
          />
        </div>

        {/* Quick View Hover Panel */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-4 bg-gradient-to-t from-luxury-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex items-center justify-between">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex items-center gap-1.5 text-[9px] tracking-extreme uppercase text-white/80 hover:text-white transition-colors duration-200"
          >
            <Eye size={12} />
            Quick View
          </button>
          
          <button 
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 text-[9px] tracking-extreme uppercase text-white hover:text-luxury-warmGray transition-colors duration-200"
          >
            <ShoppingBag size={12} />
            Quick Add
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="pt-4 pb-2 flex flex-col space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-xs font-light tracking-wide text-white/90 group-hover:text-white transition-colors duration-200">
            {product.name}
          </h3>
          <span className="text-xs font-mono font-light text-luxury-warmGray">
            ₹{product.price.toLocaleString()}
          </span>
        </div>
        <p className="text-[10px] text-luxury-lightGray tracking-wider font-light uppercase">
          {product.color}
        </p>

        {/* Hover Size Selector (Fades in on hover) */}
        <div className="h-6 overflow-hidden relative mt-1">
          <div className="absolute inset-0 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-[9px] tracking-wider text-luxury-lightGray uppercase mr-1">Sizes:</span>
            {product.sizes.map((size) => (
              <button 
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`text-[9px] w-5 h-5 flex items-center justify-center border font-mono rounded-sm transition-all duration-200 ${
                  selectedSize === size 
                    ? 'border-white bg-white text-luxury-black' 
                    : 'border-white/10 text-white/70 hover:border-white/40 hover:text-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          
          {/* Default category text that gets slid out/covered */}
          <span className="absolute inset-0 flex items-center text-[9px] tracking-widest text-luxury-lightGray uppercase group-hover:opacity-0 transition-opacity duration-200">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
}
