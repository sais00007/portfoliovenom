"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const tickerWords = [
  "BUSINESS ANALYSIS",
  "PRODUCT MANAGEMENT",
  "PROJECT DELIVERY",
  "REQUIREMENTS ENGINEERING",
  "PROCESS GOVERNANCE",
  "AI WORKFLOWS",
  "TECHNOLOGY INTEGRATION",
  "STAKEHOLDER ALIGNMENT",
];

interface KineticTickerProps {
  className?: string;
}

export default function KineticTicker({ className = "" }: KineticTickerProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  if (prefersReducedMotion) {
    return (
      <div
        aria-label="Core professional capabilities"
        className={`relative z-20 w-full bg-bio-dark/90 border-y border-graphite/60 py-2.5 px-4 backdrop-blur-md select-none ${className}`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
          {tickerWords.map((word, idx) => (
            <div key={word} className="flex items-center gap-5">
              <span
                className={`font-display text-sm sm:text-base font-bold tracking-wider uppercase ${
                  idx % 2 === 1 ? "text-venom-cyan" : "text-symbiote-white/85"
                }`}
              >
                {word}
              </span>
              {idx < tickerWords.length - 1 && (
                <span className="w-1 h-1 rounded-full bg-venom-cyan/70" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden bg-bio-dark/85 border-y border-graphite/50 py-2 sm:py-2.5 backdrop-blur-md select-none ${className}`}
    >
      <div className="flex w-max">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex items-center gap-7 sm:gap-10 whitespace-nowrap"
        >
          {/* Double set for seamless -50% loop */}
          {[...tickerWords, ...tickerWords].map((word, idx) => {
            const isCyan = idx % 2 === 1;
            return (
              <div key={idx} className="flex items-center gap-7 sm:gap-10">
                <span
                  className={`font-display text-sm sm:text-base md:text-lg font-bold tracking-wider uppercase transition-colors ${
                    isCyan
                      ? "text-venom-cyan/95 drop-shadow-[0_0_8px_rgba(0,168,214,0.3)]"
                      : "text-symbiote-white/80"
                  }`}
                >
                  {word}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan/80 shadow-[0_0_6px_#00A8D6]" />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
