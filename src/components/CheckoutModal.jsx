"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Loader2 } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';

export default function CheckoutModal() {
  const router = useRouter();
  const { 
    cart, 
    isCheckoutOpen, 
    setCheckoutOpen, 
    clearCart,
    setTempOrder
  } = useCartStore();

  const [copied, setCopied] = useState(false);
  const [paymentState, setPaymentState] = useState("idle"); // idle, processing, success

  const upiId = "ryntrah@upi";
  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  useEffect(() => {
    if (isCheckoutOpen) {
      document.body.style.overflow = 'hidden';
      setPaymentState("idle");
      setCopied(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen || cart.length === 0) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleIHavePaid = () => {
    setPaymentState("processing");

    // Simulate payment verification
    setTimeout(() => {
      setPaymentState("success");
      
      // Generate simulated order receipt
      const orderId = `RYN-${Math.floor(100000 + Math.random() * 900000)}-AW26`;
      
      const orderDetails = {
        orderId,
        items: [...cart],
        amount: totalAmount,
        date: new Date().toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        deliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
          weekday: 'long',
          month: 'long',
          day: 'numeric'
        })
      };

      setTempOrder(orderDetails);
      clearCart();

      // Redirect after success checkmark animation
      setTimeout(() => {
        setCheckoutOpen(false);
        router.push('/order-confirmed');
      }, 2000);

    }, 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
        
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md"
          onClick={() => paymentState === "idle" && setCheckoutOpen(false)}
        />

        {/* Modal Panel */}
        <div 
          className="relative w-full max-w-md bg-luxury-black border border-white/5 shadow-2xl p-6 md:p-8 flex flex-col items-center text-white z-10 rounded-sm"
        >
          {/* Close Button (Disabled during processing) */}
          {paymentState === "idle" && (
            <button 
              onClick={() => setCheckoutOpen(false)}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors duration-200"
              aria-label="Close checkout"
            >
              <X size={16} />
            </button>
          )}

          {/* Heading */}
          <div className="text-center space-y-1.5 mb-6">
            <h2 className="text-sm font-semibold tracking-editorial uppercase">Scan & Pay</h2>
            <p className="text-[10px] text-luxury-warmGray tracking-wider uppercase">UPI Checkout Portal</p>
          </div>

          {paymentState === "idle" && (
            <div className="w-full flex flex-col items-center space-y-6">
              {/* QR Code Container */}
              <div className="p-4 bg-white rounded-md shadow-lg border border-white/10 flex flex-col items-center justify-center">
                <img
                  src="/images/upi-qr-code.jpg"
                  alt="UPI QR Code - Scan to Pay"
                  className="w-44 h-44 object-contain"
                />
                <span className="text-[9px] text-luxury-lightGray font-mono mt-2 select-none uppercase tracking-widest">
                  RYNTRAH DIGITAL RECEIPT QR
                </span>
              </div>

              {/* Order Info & UPI ID Details */}
              <div className="w-full space-y-4">
                <div className="flex justify-between items-center text-xs pb-3 border-b border-white/5">
                  <span className="text-luxury-warmGray font-light">TOTAL DUE:</span>
                  <span className="font-mono font-semibold text-sm">₹{totalAmount.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between bg-luxury-dark border border-white/5 px-4 py-3 rounded-sm">
                  <div className="flex flex-col space-y-0.5">
                    <span className="text-[8px] text-luxury-lightGray tracking-widest uppercase">UPI ID</span>
                    <span className="text-xs font-mono font-medium text-white/95">{upiId}</span>
                  </div>
                  <button 
                    onClick={handleCopyUpi}
                    className="p-2 hover:bg-white/5 rounded transition-colors duration-200 text-luxury-warmGray hover:text-white flex items-center gap-1.5 text-[10px] uppercase tracking-wider"
                  >
                    {copied ? (
                      <>
                        <Check size={12} className="text-green-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instructions & Action button */}
              <div className="w-full text-center space-y-3 pt-2">
                <p className="text-[10px] text-luxury-lightGray font-light leading-relaxed">
                  Open any UPI-enabled payment app (GPay, PhonePe, Paytm), scan the code above or transfer to the UPI ID, then click confirmation below.
                </p>
                <button 
                  onClick={handleIHavePaid}
                  className="w-full py-3.5 bg-white text-luxury-black font-semibold text-xs tracking-extreme uppercase hover:bg-luxury-warmGray transition-colors duration-300 rounded-sm"
                >
                  I Have Paid
                </button>
              </div>
            </div>
          )}

          {paymentState === "processing" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-white" />
              <div className="space-y-1">
                <p className="text-xs tracking-widest uppercase font-medium">Verifying Transaction</p>
                <p className="text-[9px] text-luxury-lightGray tracking-widest">DO NOT REFRESH OR CLOSE WINDOW</p>
              </div>
            </div>
          )}

          {paymentState === "success" && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-12 h-12 rounded-full border border-green-500 flex items-center justify-center text-green-500 animate-[pulse_1.5s_infinite]">
                <Check className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-xs tracking-widest uppercase font-semibold text-green-400">Payment Secured</p>
                <p className="text-[9px] text-luxury-lightGray tracking-widest">Generating Order Invoice...</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </AnimatePresence>
  );
}
