"use client";

import { useState, useEffect } from "react";
import { Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function StickyContactBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const phoneNumber = "+91-9842478555";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 300 && !isDismissed) {
        setIsVisible(true);
      } else if (scrollY <= 300) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-16 left-0 right-0 z-40 bg-brand-teal shadow-md"
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-2">
              <a
                href={`tel:${phoneNumber.replace(/-/g, "")}`}
                className="flex items-center gap-2 text-white hover:text-white/90 transition-colors flex-1"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
                  <span className="text-xs sm:text-sm font-medium">Call Our Experts:</span>
                  <span className="text-sm sm:text-base font-bold">{phoneNumber}</span>
                </div>
              </a>
              <button
                onClick={handleDismiss}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors text-white/80 hover:text-white"
                aria-label="Dismiss contact bar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
