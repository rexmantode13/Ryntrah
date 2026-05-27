import React from 'react';
import { Outfit, Inter } from 'next/font/google';
import '@/app/globals.css';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import { Instagram, Facebook } from 'lucide-react';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-editorial',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
});

export const metadata = {
  title: 'RYNTRAH | Elevated Everyday Wear',
  description: 'A premium fashion eCommerce experience with a luxury minimalist aesthetic. Discover elevated clothing designed to integrate seamlessly into your daily wardrobe.',
  keywords: ['fashion', 'streetwear', 'minimalist', 'luxury brand', 'clothing', 'essentials', 'menswear', 'womenswear', 'ryntrah'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-luxury-black text-white antialiased flex flex-col min-h-screen">
        
        {/* Global Navigation & Modals */}
        <Navbar />
        <CartDrawer />
        <SearchOverlay />
        <CheckoutModal />

        {/* Page Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Global Editorial Footer */}
        <footer id="about" className="bg-luxury-black border-t border-white/5 pt-20 pb-10 px-6 md:px-12 text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Column 1: Brand details */}
            <div className="space-y-4 md:col-span-2">
              <span className="text-base font-semibold tracking-extreme uppercase font-editorial">RYNTRAH</span>
              <p className="text-xs text-luxury-warmGray font-light max-w-sm leading-relaxed">
                Elevated Everyday Wear. Inspired by luxury architectural lines, classic structures, and raw streetwear aesthetics. Crafting minimal, timeless pieces of unmatched material excellence.
              </p>
              
              {/* Social links */}
              <div className="flex items-center space-x-5 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-200" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-200" aria-label="X (formerly Twitter)">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-200" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Store Directory</h4>
              <div className="flex flex-col space-y-2.5 text-xs text-luxury-warmGray font-light">
                <a href="/shop" className="hover:text-white transition-colors duration-200">Shop All Collection</a>
                <a href="/shop?category=shirts" className="hover:text-white transition-colors duration-200">Tailored Shirts</a>
                <a href="/shop?category=t-shirts" className="hover:text-white transition-colors duration-200">Heavyweight Tees</a>
                <a href="/shop?category=sweatshirts" className="hover:text-white transition-colors duration-200">French Terry Pullovers</a>
                <a href="/shop?category=pants" className="hover:text-white transition-colors duration-200">Pleated Pants</a>
              </div>
            </div>

            {/* Column 3: Legal & Support */}
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Customer Relations</h4>
              <div className="flex flex-col space-y-2.5 text-xs text-luxury-warmGray font-light">
                <a href="#" className="hover:text-white transition-colors duration-200">Shipping & Returns</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Sizing Reference</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Contact Support</a>
                <p className="text-[10px] text-luxury-lightGray pt-2">
                  UPI Support: <span className="font-mono">ryntrah@upi</span>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Footer Section */}
          <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-luxury-lightGray tracking-widest uppercase">
            <span>© 2026 RYNTRAH STUDIO. ALL RIGHTS RESERVED.</span>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Use</a>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
