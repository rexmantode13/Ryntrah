"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { products } from '@/data/products';
import Link from 'next/link';

export default function SearchOverlay() {
  const { 
    isSearchOpen, 
    setSearchOpen,
    searchQuery,
    setSearchQuery
  } = useCartStore();

  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const overlayRef = useRef(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSearchOpen]);

  // Live filter products based on query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.color.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5); // Limit search results preview

    setResults(filtered);
  }, [searchQuery]);

  // Close search on Esc key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  const handleClose = () => {
    setSearchQuery("");
    setSearchOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchOpen(false);
    // Redirects to shop with search query in parameter
    window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
  };

  const popularSearches = ['Heavyweight Tee', 'Trousers', 'Poplin Shirt', 'Sweatshirt'];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div 
          ref={overlayRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-luxury-black/98 backdrop-blur-xl flex flex-col justify-start text-white pt-24 pb-12 px-6 md:px-24"
        >
          {/* Close Button */}
          <button 
            onClick={handleClose}
            className="absolute top-8 right-8 md:top-12 md:right-12 text-white/75 hover:text-white transition-colors duration-200 p-2"
            aria-label="Close search"
          >
            <X size={24} />
          </button>

          {/* Search Box */}
          <div className="max-w-4xl mx-auto w-full">
            <form onSubmit={handleSearchSubmit} className="relative border-b border-white/20 pb-4 flex items-center">
              <Search className="text-luxury-warmGray mr-4" size={24} />
              <input 
                ref={inputRef}
                type="text" 
                placeholder="SEARCH RYNTRAH COLLECTION..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xl md:text-3xl font-light tracking-wide placeholder-white/30 border-none outline-none focus:ring-0 uppercase font-editorial"
              />
              {searchQuery && (
                <button 
                  type="submit"
                  className="text-white hover:text-luxury-warmGray p-1 flex items-center justify-center"
                  aria-label="Submit search"
                >
                  <ArrowRight size={24} />
                </button>
              )}
            </form>

            {/* Content Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
              
              {/* Popular Queries / Suggestions */}
              <div className="md:col-span-1 space-y-6">
                <h3 className="text-xs tracking-extreme text-luxury-lightGray uppercase font-semibold">Popular Searches</h3>
                <div className="flex flex-col space-y-3">
                  {popularSearches.map((term) => (
                    <button 
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="text-left text-sm text-luxury-warmGray hover:text-white transition-colors duration-200"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Instant Search Results */}
              <div className="md:col-span-2 space-y-6">
                <h3 className="text-xs tracking-extreme text-luxury-lightGray uppercase font-semibold">
                  {searchQuery ? 'Matching Products' : 'Featured Categories'}
                </h3>

                {searchQuery ? (
                  results.length > 0 ? (
                    <div className="space-y-4">
                      {results.map((product) => (
                        <Link 
                          key={product.id}
                          href={`/shop?id=${product.id}`}
                          onClick={handleClose}
                          className="flex items-center gap-4 p-2 -mx-2 hover:bg-white/5 transition-colors duration-200"
                        >
                          <div className="w-12 h-14 bg-luxury-dark overflow-hidden flex-shrink-0 border border-white/5">
                            <img 
                              src={product.images[0]} 
                              alt={product.name} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium">{product.name}</h4>
                            <div className="flex items-center space-x-2 mt-0.5">
                              <span className="text-xs text-luxury-warmGray font-mono">₹{product.price.toLocaleString()}</span>
                              <span className="text-[10px] text-luxury-lightGray">•</span>
                              <span className="text-[10px] text-luxury-lightGray uppercase tracking-widest">{product.category}</span>
                            </div>
                          </div>
                        </Link>
                      ))}
                      <button 
                        type="submit"
                        onClick={handleSearchSubmit}
                        className="text-xs tracking-widest uppercase text-white hover:text-luxury-warmGray transition-colors duration-200 underline mt-4 block"
                      >
                        View All Search Results
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-luxury-lightGray">No products match &quot;{searchQuery}&quot;</p>
                  )
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    {['shirts', 't-shirts', 'sweatshirts', 'pants'].map((cat) => (
                      <Link 
                        key={cat}
                        href={`/shop?category=${cat}`}
                        onClick={handleClose}
                        className="bg-luxury-dark hover:bg-luxury-gray border border-white/5 p-4 flex items-center justify-between group transition-all duration-300"
                      >
                        <span className="text-xs tracking-widest uppercase">{cat}</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-200 text-luxury-warmGray" />
                      </Link>
                    ))}
                  </div>
                )}

              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
