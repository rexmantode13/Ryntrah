"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, Calendar, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function OrderConfirmedPage() {
  const router = useRouter();
  const { tempOrder, setTempOrder } = useCartStore();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Capture state safely on mount
    if (tempOrder) {
      setOrder(tempOrder);
      // Optional: Clear temp order after displaying, but let's keep it in local component state
    }
  }, [tempOrder]);

  // Handle direct navigation without order
  const handleGoToShop = () => {
    setTempOrder(null);
    router.push('/shop');
  };

  if (!order) {
    return (
      <div className="bg-luxury-black text-white min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <span className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Verification Alert</span>
        <h1 className="text-xl md:text-3xl font-light tracking-widest uppercase font-editorial">No Active Order Found</h1>
        <p className="text-xs text-luxury-warmGray font-light max-w-xs leading-relaxed">
          It appears you reached this page directly without checking out or completing a transaction.
        </p>
        <button 
          onClick={handleGoToShop}
          className="px-8 py-3.5 bg-white text-luxury-black text-xs font-semibold tracking-extreme uppercase hover:bg-luxury-warmGray transition-colors duration-300 rounded-sm"
        >
          Browse Shop
        </button>
      </div>
    );
  }

  return (
    <div className="bg-luxury-black text-white pt-32 pb-24 px-6 md:px-12 min-h-screen flex items-center justify-center">
      <div className="max-w-xl w-full border border-white/5 bg-luxury-dark/40 p-8 md:p-12 shadow-2xl relative rounded-sm">
        
        {/* Animated Checkmark Indicator */}
        <div className="mx-auto w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white mb-8 animate-[fadeIn_1.2s_ease-out_forwards]">
          <Check className="w-8 h-8" />
        </div>

        {/* Core Success Text */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] tracking-extreme text-luxury-lightGray uppercase font-semibold">Transaction Complete</span>
          <h1 className="text-2xl md:text-4xl font-light tracking-widest uppercase font-editorial">Order Confirmed</h1>
          <p className="text-xs text-luxury-warmGray font-light max-w-xs mx-auto leading-relaxed">
            Thank you for shopping with Ryntrah. Your order has been placed successfully and is being prepared.
          </p>
        </div>

        {/* Invoice Summary Card */}
        <div className="border-t border-white/10 pt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-luxury-lightGray uppercase tracking-widest text-[9px] block">Order Identifier</span>
              <span className="font-mono font-medium text-white/95">{order.orderId}</span>
            </div>
            <div>
              <span className="text-luxury-lightGray uppercase tracking-widest text-[9px] block">Estimated Delivery</span>
              <span className="font-medium text-white/95 flex items-center gap-1 mt-0.5">
                <Calendar size={12} className="text-luxury-warmGray" />
                {order.deliveryDate}
              </span>
            </div>
          </div>

          {/* Itemized list of purchases */}
          <div className="border-t border-white/5 pt-4 space-y-3">
            <span className="text-luxury-lightGray uppercase tracking-widest text-[9px] block mb-2">Items Purchased</span>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-luxury-lightGray font-mono">[{item.quantity}x]</span>
                  <span className="font-light">{item.product.name}</span>
                  <span className="text-[10px] text-luxury-lightGray font-mono">({item.size})</span>
                </div>
                <span className="font-mono font-light text-luxury-warmGray">
                  ₹{(item.product.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-white/10 pt-4 flex justify-between items-center text-sm font-medium">
            <span className="text-luxury-lightGray uppercase tracking-widest text-[10px]">Total Paid</span>
            <span className="font-mono text-base text-white">₹{order.amount.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-10 border-t border-white/5 mt-10">
          <button 
            onClick={handleGoToShop}
            className="w-full py-4 bg-white text-luxury-black font-semibold text-xs tracking-extreme uppercase hover:bg-luxury-warmGray transition-colors duration-300 flex items-center justify-center gap-2 group rounded-sm"
          >
            Continue Shopping
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

      </div>
    </div>
  );
}
