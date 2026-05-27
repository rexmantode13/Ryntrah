"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { 
    cart, 
    wishlist, 
    setCartOpen, 
    setSearchOpen,
    hydrateFromStorage
  } = useCartStore();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Hydrate cart/wishlist from localStorage on client mount
  useEffect(() => {
    hydrateFromStorage();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/shop?category=all' },
    { name: 'About', href: '#philosophy' }
  ];

  const handleNavClick = (e, href) => {
    if (pathname === '/') {
      // If we're on the home page, scroll smoothly to sections
      if (href === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (href === '/shop') {
        e.preventDefault();
        const element = document.getElementById('new-arrivals');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (href.includes('category=all')) {
        e.preventDefault();
        const element = document.getElementById('collections');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (href === '#philosophy') {
        e.preventDefault();
        const element = document.getElementById('philosophy');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      // If not on homepage, handle transitions or local anchors
      if (href === '#philosophy') {
        e.preventDefault();
        const element = document.getElementById('philosophy');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          router.push('/#philosophy');
        }
      }
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-luxury-black/95 backdrop-blur-md py-4 border-b border-white/5' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between relative">
          
          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-white hover:text-luxury-warmGray transition-colors duration-200"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Navigation Links - Left (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative text-xs tracking-widest text-white/90 hover:text-white uppercase transition-colors duration-300 py-1 group"
                >
                  {link.name}
                  <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-white transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </Link>
              );
            })}
          </div>

          {/* Logo - Center */}
          <Link 
            href="/" 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-center"
          >
            <span 
              className="text-sm md:text-base font-semibold tracking-extreme text-white uppercase font-editorial"
            >
              RYNTRAH
            </span>
          </Link>

          {/* Actions - Right */}
          <div className="flex items-center space-x-6 z-10">
            {/* Search Toggle */}
            <button 
              onClick={() => setSearchOpen(true)}
              className="text-white/80 hover:text-white transition-colors duration-300 p-1"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {/* Wishlist Link */}
            <Link 
              href="/shop?wishlist=true" 
              className="relative text-white/80 hover:text-white transition-colors duration-300 p-1"
              aria-label="Wishlist"
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-luxury-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button 
              onClick={() => setCartOpen(true)}
              className="relative text-white/80 hover:text-white transition-colors duration-300 p-1"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-luxury-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-luxury-black/90 backdrop-blur-md flex flex-col justify-between p-8 md:hidden">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium tracking-extreme text-white uppercase font-editorial">RYNTRAH</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white hover:text-luxury-warmGray p-1"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  handleNavClick(e, link.href);
                }}
                className="text-2xl tracking-widest text-white hover:text-luxury-warmGray uppercase transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="text-center text-xs tracking-widest text-luxury-lightGray uppercase">
            © RYNTRAH STUDIO. All Rights Reserved.
          </div>
        </div>
      )}
    </>
  );
}
