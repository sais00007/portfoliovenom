"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const tickerWords = [
  "ANALYZE",
  "ALIGN",
  "DELIVER",
  "IMPROVE",
  "BUSINESS",
  "TECHNOLOGY",
  "PROCESS",
  "GOVERNANCE",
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

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden bg-bio-dark/85 border-y border-graphite/50 py-2 sm:py-2.5 backdrop-blur-md select-none ${className}`}
    >
      <div className="flex w-max">
        <motion.div
          animate={prefersReducedMotion ? { x: 0 } : { x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex items-center gap-7 sm:gap-10 whitespace-nowrap"
        >
          {/* Double array so a -50% translateX loop is perfectly seamless */}
          {[...tickerWords, ...tickerWords, ...tickerWords, ...tickerWords].map((word, idx) => {
            const isCyan = idx % 2 === 1;
            return (
              <div key={idx} className="flex items-center gap-7 sm:gap-10">
                <span
                  className={`font-display text-base sm:text-lg md:text-xl font-bold tracking-wider uppercase transition-colors ${
                    isCyan
                      ? "text-venom-cyan/95 drop-shadow-[0_0_10px_rgba(0,168,214,0.35)]"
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
