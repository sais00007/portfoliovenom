"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function FloatingTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScrollBoundary = () => {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Visible once scrolled past the Hero section boundary
        setVisible(rect.bottom <= 96);
      } else {
        setVisible(window.scrollY > window.innerHeight * 0.85);
      }
    };

    checkScrollBoundary();
    window.addEventListener("scroll", checkScrollBoundary, { passive: true });
    window.addEventListener("resize", checkScrollBoundary, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScrollBoundary);
      window.removeEventListener("resize", checkScrollBoundary);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="floating-top-btn"
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.22 }}
          data-cursor="TOP"
          className="fixed right-[calc(0.75rem+env(safe-area-inset-right))] sm:right-[calc(1.5rem+env(safe-area-inset-right))] bottom-[calc(0.75rem+env(safe-area-inset-bottom))] sm:bottom-[calc(1rem+env(safe-area-inset-bottom))] xl:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] xl:right-[calc(1.5rem+env(safe-area-inset-right))] z-40 inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl bg-card-dark/90 backdrop-blur-2xl border border-venom-cyan/50 text-symbiote-white hover:border-venom-cyan hover:text-venom-cyan hover:bg-bio-dark active:scale-95 transition-all duration-200 font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-[0_10px_30px_rgba(0,0,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-venom-cyan" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
