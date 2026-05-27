"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import QuickViewModal from '@/components/QuickViewModal';
import { products } from '@/data/products';
import { Filter, SlidersHorizontal, Grid, Search, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

function ShopContent() {
  const searchParams = useSearchParams();
  const { wishlist } = useCartStore();

  // Search parameters from URL
  const urlCategory = searchParams.get('category');
  const urlSearch = searchParams.get('search');
  const urlNewArrivals = searchParams.get('newArrivals');
  const urlWishlist = searchParams.get('wishlist');
  const urlId = searchParams.get('id');

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured"); // featured, price-low, price-high
  const [showOnlyWishlist, setShowOnlyWishlist] = useState(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Quick View Modal
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Sync URL Params with State
  useEffect(() => {
    if (urlCategory) {
      setSelectedCategory(urlCategory);
    } else {
      setSelectedCategory("all");
    }

    if (urlSearch) {
      setSearchQuery(urlSearch);
    } else {
      setSearchQuery("");
    }

    if (urlNewArrivals) {
      setSelectedCategory("all");
      // Set sorting or just show everything since we only have 3 designated new arrivals, or filter
    }

    if (urlWishlist) {
      setShowOnlyWishlist(true);
    } else {
      setShowOnlyWishlist(false);
    }

    if (urlId) {
      const match = products.find(p => p.id === parseInt(urlId));
      if (match) setQuickViewProduct(match);
    }
  }, [urlCategory, urlSearch, urlNewArrivals, urlWishlist, urlId]);

  // Size list for filtering
  const allSizes = ["XS", "S", "M", "L", "XL", "28", "30", "32", "34", "36"];

  // Toggle size filter selection
  const handleSizeToggle = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  // Clear all filters
  const handleResetFilters = () => {
    setSelectedCategory("all");
    setMaxPrice(10000);
    setSelectedSizes([]);
    setSearchQuery("");
    setSortBy("featured");
    setShowOnlyWishlist(false);
    // Clear URL parameters without page reload
    window.history.pushState({}, '', '/shop');
  };

  // Perform Filtration
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== "all" && product.category !== selectedCategory) {
      return false;
    }

    // 2. Search Query Filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        product.name.toLowerCase().includes(q) || 
        product.color.toLowerCase().includes(q) || 
        product.category.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    // 3. Price Filter
    if (product.price > maxPrice) {
      return false;
    }

    // 4. Size Filter (Matches if product has ANY of selected sizes, or if selectedSizes is empty)
    if (selectedSizes.length > 0) {
      const matchesSize = product.sizes.some(size => selectedSizes.includes(size));
      if (!matchesSize) return false;
    }

    // 5. Wishlist Filter
    if (showOnlyWishlist && !wishlist.includes(product.id)) {
      return false;
    }

    // 6. Direct New Arrivals Filter (if parameter set)
    if (urlNewArrivals && !product.isNewArrival) {
      return false;
    }

    return true;
  });

  // Sort Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") {
      return a.price - b.price;
    }
    if (sortBy === "price-high") {
      return b.price - a.price;
    }
    // "featured" defaults to custom ordering (new arrivals first)
    if (a.isNewArrival && !b.isNewArrival) return -1;
    if (!a.isNewArrival && b.isNewArrival) return 1;
    return a.id - b.id;
  });

  return (
    <div className="bg-luxury-black text-white pt-28 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Banner Section */}
        <div className="border-b border-white/5 pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl md:text-5xl font-light tracking-widest uppercase font-editorial">
              {showOnlyWishlist ? 'My Favorites' : 'Ryntrah Collection'}
            </h1>
            <p className="text-[10px] text-luxury-warmGray tracking-wider uppercase mt-2">
              Showing {sortedProducts.length} of {products.length} Items
            </p>
          </div>

          {/* Inline search box */}
          <div className="relative w-full max-w-xs border border-white/10 focus-within:border-white/40 transition-colors duration-300 rounded-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-lightGray" size={14} />
            <input 
              type="text" 
              placeholder="Search store..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent pl-9 pr-8 py-2 text-xs text-white placeholder-luxury-lightGray outline-none uppercase font-mono"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-lightGray hover:text-white"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* LEFT COLUMN: FILTERS (Desktop Panel) */}
          <div className="hidden lg:flex flex-col space-y-8 sticky top-28 h-fit">
            
            {/* Category Filter */}
            <div className="space-y-3">
              <h3 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Category</h3>
              <div className="flex flex-col space-y-2 text-xs">
                {['all', 'shirts', 't-shirts', 'sweatshirts', 'pants'].map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      // Clear url parameters cleanly
                      window.history.pushState({}, '', `/shop?category=${cat}`);
                    }}
                    className={`text-left uppercase tracking-wider transition-colors duration-200 ${
                      selectedCategory === cat ? 'text-white font-medium' : 'text-luxury-warmGray hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">
                <span>Max Price</span>
                <span className="font-mono text-white">₹{maxPrice.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="10000" 
                step="500" 
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full h-[2px] bg-luxury-gray accent-white rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-luxury-lightGray font-mono">
                <span>₹1,000</span>
                <span>₹10,000</span>
              </div>
            </div>

            {/* Size Filter */}
            <div className="space-y-3">
              <h3 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {allSizes.map((size) => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button 
                      key={size}
                      onClick={() => handleSizeToggle(size)}
                      className={`text-[10px] w-8 h-8 flex items-center justify-center border font-mono rounded-sm transition-all duration-200 ${
                        isSelected 
                          ? 'border-white bg-white text-luxury-black font-semibold' 
                          : 'border-white/10 text-luxury-warmGray hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Favorite Filter Toggle */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-luxury-warmGray">Show Wishlist Only</span>
              <input 
                type="checkbox" 
                checked={showOnlyWishlist}
                onChange={(e) => setShowOnlyWishlist(e.target.checked)}
                className="w-4 h-4 bg-luxury-black accent-white border-white/10 rounded-sm cursor-pointer"
              />
            </div>

            {/* Reset Button */}
            <button 
              onClick={handleResetFilters}
              className="w-full py-3 bg-transparent border border-white/10 hover:border-white/30 text-white font-medium text-[10px] tracking-extreme uppercase transition-colors duration-200 rounded-sm"
            >
              Reset Filters
            </button>
          </div>

          {/* RIGHT COLUMN: MAIN PRODUCT GRID */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Top Toolbar */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              
              {/* Mobile Filter Button */}
              <button 
                onClick={() => setShowFiltersMobile(true)}
                className="lg:hidden flex items-center gap-2 text-xs tracking-wider uppercase text-white/80 hover:text-white"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>

              <div className="hidden lg:block text-xs font-mono text-luxury-lightGray">
                {sortedProducts.length} items found
              </div>

              {/* Sorting Selection */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-luxury-lightGray uppercase tracking-wider">Sort by</span>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-white border-none outline-none focus:ring-0 cursor-pointer uppercase tracking-wider text-[11px]"
                >
                  <option value="featured" className="bg-luxury-black">Default</option>
                  <option value="price-low" className="bg-luxury-black">Price: Low to High</option>
                  <option value="price-high" className="bg-luxury-black">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Dynamic Product Grid */}
            {sortedProducts.length === 0 ? (
              <div className="py-24 text-center space-y-4">
                <p className="text-sm text-luxury-warmGray uppercase tracking-widest">No products match your filters.</p>
                <button 
                  onClick={handleResetFilters}
                  className="text-xs text-white underline hover:text-luxury-warmGray tracking-wider uppercase"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {sortedProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FILTERS DRAWER */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setShowFiltersMobile(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Panel */}
          <div className="relative w-full max-w-xs bg-luxury-black border-l border-white/5 h-full p-6 text-white overflow-y-auto flex flex-col justify-between z-10">
            <div className="space-y-8">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <h2 className="text-xs font-semibold tracking-extreme uppercase">Refine Selection</h2>
                <button onClick={() => setShowFiltersMobile(false)} className="text-luxury-lightGray hover:text-white">
                  <X size={18} />
                </button>
              </div>

              {/* Category */}
              <div className="space-y-3">
                <h3 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Category</h3>
                <div className="flex flex-col space-y-2.5 text-xs">
                  {['all', 'shirts', 't-shirts', 'sweatshirts', 'pants'].map((cat) => (
                    <button 
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowFiltersMobile(false);
                        window.history.pushState({}, '', `/shop?category=${cat}`);
                      }}
                      className={`text-left uppercase tracking-widest ${
                        selectedCategory === cat ? 'text-white font-medium' : 'text-luxury-warmGray'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">
                  <span>Max Price</span>
                  <span className="font-mono text-white">₹{maxPrice.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="10000" 
                  step="500" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-white h-[2px] bg-luxury-gray"
                />
              </div>

              {/* Sizes */}
              <div className="space-y-3">
                <h3 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Sizes</h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => {
                    const isSelected = selectedSizes.includes(size);
                    return (
                      <button 
                        key={size}
                        onClick={() => handleSizeToggle(size)}
                        className={`text-[9px] w-7 h-7 flex items-center justify-center border font-mono rounded-sm transition-all duration-200 ${
                          isSelected 
                            ? 'border-white bg-white text-luxury-black font-semibold' 
                            : 'border-white/10 text-luxury-warmGray'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Wishlist checkbox */}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-luxury-warmGray">Wishlist Only</span>
                <input 
                  type="checkbox" 
                  checked={showOnlyWishlist}
                  onChange={(e) => setShowOnlyWishlist(e.target.checked)}
                  className="w-4 h-4 bg-luxury-black border-white/10"
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-6 border-t border-white/5 space-y-3 mt-8">
              <button 
                onClick={handleResetFilters}
                className="w-full py-3 bg-transparent border border-white/10 text-white font-medium text-[10px] tracking-extreme uppercase"
              >
                Reset
              </button>
              <button 
                onClick={() => setShowFiltersMobile(false)}
                className="w-full py-3 bg-white text-luxury-black font-semibold text-[10px] tracking-extreme uppercase"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal Overlay */}
      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="bg-luxury-black text-white h-screen flex items-center justify-center">
        <div className="text-xs uppercase tracking-widest animate-pulse font-mono">Loading Ryntrah Catalog...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
