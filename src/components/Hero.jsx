"use client";

import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const handleScrollDown = () => {
    const nextSection = document.getElementById('new-arrivals');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-luxury-black flex items-center justify-center">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-banner-male.png" 
          alt="RYNTRAH Editorial Campaign" 
          className="w-full h-full object-cover object-top opacity-60 scale-105 animate-[fadeIn_2s_cubic-bezier(0.16,1,0.3,1)_forwards]"
          onError={(e) => {
            // Fallback if hero-banner-male is not loading
            e.target.src = "/images/hero-banner.png";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/35 z-10" />
      </div>

      {/* Cinematic Text & Actions Overlay */}
      <div className="relative z-20 max-w-4xl px-6 text-center flex flex-col items-center space-y-6">
        <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-white font-bold bg-white/10 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm shadow-md animate-fade-in">
          RYNTRAH AUTUMN / WINTER COLLECTION
        </span>
        
        <h1 className="text-4xl md:text-7xl font-light tracking-widest text-white uppercase leading-none font-editorial animate-slide-up drop-shadow-md">
          Elevated Everyday Wear
        </h1>
        
        <p className="max-w-md text-xs md:text-sm text-luxury-warmGray font-light tracking-wide leading-relaxed animate-slide-up delay-100">
          A luxury minimalist collection designed to integrate seamlessly into your daily wardrobe.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-slide-up delay-200">
          <a 
            href="/shop" 
            className="w-48 sm:w-auto px-8 py-3.5 bg-white text-luxury-black text-[10px] font-semibold tracking-extreme uppercase hover:bg-luxury-warmGray hover:text-luxury-black transition-all duration-300 rounded-sm"
          >
            Shop Collection
          </a>
          <a 
            href="#new-arrivals" 
            onClick={(e) => {
              e.preventDefault();
              handleScrollDown();
            }}
            className="w-48 sm:w-auto px-8 py-3.5 bg-transparent border border-white/20 text-white text-[10px] font-semibold tracking-extreme uppercase hover:bg-white hover:text-luxury-black transition-all duration-300 rounded-sm"
          >
            New Arrivals
          </a>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <button 
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 group cursor-pointer text-white/50 hover:text-white transition-colors duration-300"
      >
        <span className="text-[9px] tracking-extreme uppercase">Scroll Down</span>
        <ArrowDown size={14} className="animate-bounce group-hover:translate-y-1 transition-transform duration-200" />
      </button>
    </section>
  );
}
