"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import QuickViewModal from '@/components/QuickViewModal';
import { products } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Extract the strict 3 items for New Arrivals
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 3);

  const colorMap = {
    "Charcoal": "#363636",
    "Charcoal Gray": "#363636",
    "Jet Black": "#121212",
    "Carbon Black": "#121212",
    "Ink Black": "#121212",
    "Off-White": "#F4F4F2",
    "Warm Gray": "#8A8A85",
    "Slate Blue": "#4E5D6C",
    "Olive Green": "#556B2F",
    "Olive Drab": "#556B2F",
    "Sand": "#D2B48C",
    "Warm Khaki": "#C2B280",
    "Sage Green": "#9CAF88",
    "Concrete Gray": "#969696",
    "Taupe": "#B38F75",
    "Clay": "#A75D4E",
    "Ecru": "#F5F5DC",
    "Heather Gray": "#BEBFC5",
    "Oatmeal": "#EAE6DF",
    "Espresso": "#3D2314",
    "Ivory": "#FDFBF7",
    "Forest Green": "#1B4D3E",
    "Midnight Blue": "#1C2E3D",
    "Stone": "#8E908A",
    "Light Blue": "#A2B9C8",
    "Navy Blue": "#1D2A3A",
    "Maroon": "#9B5B65"
  };

  const categories = [
    {
      name: "Shirts",
      slug: "shirts",
      image: "/images/female-campaign-1.png",
      count: "5 items",
      colors: ["Charcoal", "Light Blue", "Navy Blue", "Maroon", "Slate Blue"]
    },
    {
      name: "T-Shirts",
      slug: "t-shirts",
      image: "/images/tshirt-category-cover-v2.jpg",
      count: "3 items",
      colors: ["Carbon Black", "Off-White", "Ecru"]
    },
    {
      name: "Sweatshirts",
      slug: "sweatshirts",
      image: "/images/man-campaign-3.jpg",
      count: "3 items",
      colors: ["Ink Black", "Oatmeal", "Slate Blue"]
    },
    {
      name: "Pants",
      slug: "pants",
      image: "/images/female-campaign-3.png",
      count: "3 items",
      colors: ["Jet Black", "Warm Khaki", "Sand"]
    }
  ];

  return (
    <div className="bg-luxury-black text-white w-full overflow-hidden">
      
      {/* 1. Cinematic Hero Section */}
      <Hero />



      {/* 3. New Arrivals (Strictly 3 Items) */}
      <section id="new-arrivals" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <span className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Curated Drops</span>
            <h2 className="text-2xl md:text-4xl font-light tracking-widest text-white uppercase font-editorial mt-1">
              New Arrivals
            </h2>
          </div>
          <Link 
            href="/shop?newArrivals=true" 
            className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-white hover:text-luxury-warmGray transition-colors duration-200 group"
          >
            View All Drops
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* 3-Column Luxury Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 4. Category Editorial Grid Showcase */}
      <section id="collections" className="py-16 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5 scroll-mt-20">
        <div className="text-center space-y-2 mb-16">
          <span className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Seasonal Layers</span>
          <h2 className="text-2xl md:text-3xl font-light tracking-widest text-white uppercase font-editorial">
            Shop By Category
          </h2>
        </div>

        {/* 4-Item category grid with luxury hover zooms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.slug} 
              href={`/shop?category=${cat.slug}`}
              className="group relative w-full aspect-[3/4.5] overflow-hidden bg-luxury-dark border border-white/5 rounded-sm flex flex-col justify-end p-6"
            >
              {/* Campaign Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.4]"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-500" />
              </div>

              {/* Text info */}
              <div className="relative z-10 space-y-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <span className="text-[9px] tracking-widest text-luxury-warmGray uppercase font-medium">{cat.count}</span>
                <h3 className="text-lg md:text-xl font-light tracking-widest text-white uppercase font-editorial">
                  {cat.name}
                </h3>
                
                {/* Minimal Color Swatches */}
                <div className="flex items-center gap-1.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {cat.colors.map((color) => (
                    <span 
                      key={color} 
                      className="w-2.5 h-2.5 rounded-full border border-white/20" 
                      style={{ backgroundColor: colorMap[color] || '#ccc' }}
                      title={color}
                    />
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-[9px] tracking-extreme uppercase text-white/0 group-hover:text-white/80 transition-all duration-300">
                  Browse Store
                  <ArrowRight size={10} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Editorial Philosophy Banner */}
      <section id="philosophy" className="py-28 px-6 md:px-12 bg-luxury-dark border-t border-white/5 flex items-center justify-center scroll-mt-20">
        <div className="max-w-3xl text-center space-y-6">
          <span className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Our Philosophy</span>
          <p className="text-lg md:text-2xl font-light tracking-wide text-white/95 leading-relaxed font-editorial">
            “Fashion is not about decoration, it is about refinement. We strip away the noise to expose the integrity of premium cuts, drape, and material structure.”
          </p>
          <p className="text-xs md:text-sm text-luxury-warmGray font-light leading-relaxed max-w-2xl mx-auto pt-2">
            Our design practice centers on the preservation of material integrity and structural form. Each seasonal collection is produced in highly limited runs to minimize environmental impact and eliminate excess production. We curate wardrobes that exist beyond trends, focusing instead on the tactile synergy of fine fibers and clean architectural silhouettes.
          </p>
          <div className="w-12 h-[1px] bg-white/20 mx-auto pt-2" />
          <p className="text-[9px] tracking-extreme text-luxury-warmGray uppercase">RYNTRAH DESIGN STUDIO</p>
        </div>
      </section>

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
