"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  loadedFrames?: number;
  totalFrames?: number;
  isReady?: boolean;
}

export default function LoadingScreen({
  loadedFrames = 0,
  totalFrames = 300,
  isReady = false,
}: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  const pct = Math.min(
    100,
    Math.max(0, Math.floor((loadedFrames / (totalFrames || 300)) * 100))
  );

  useEffect(() => {
    if (isReady || pct >= 100) {
      const timeout = setTimeout(() => {
        setIsVisible(false);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [isReady, pct]);

  // Safety fallback: Never freeze indefinitely if an asset network error occurs
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      setIsVisible(false);
    }, 8000);
    return () => clearTimeout(fallbackTimeout);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-text-primary select-none overflow-hidden"
        >
          {/* Background symbiote organic pulse */}
          <div className="absolute w-96 h-96 bg-electric-blue/15 rounded-full blur-[120px] animate-pulse-glow" />

          {/* Central Logo & Tech Header */}
          <div className="relative z-10 text-center space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative inline-block"
            >
              <h1 className="font-display text-6xl md:text-8xl tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-symbiote-white to-venom-cyan drop-shadow-[0_0_25px_rgba(0,168,214,0.5)]">
                SKC
              </h1>
              {/* Organic tendril border ring */}
              <svg
                className="absolute -inset-4 w-[130%] h-[130%] -left-[15%] -top-[15%] pointer-events-none opacity-40 animate-spin"
                style={{ animationDuration: "12s" }}
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#00A8D6"
                  strokeWidth="0.8"
                  strokeDasharray="8 12"
                />
              </svg>
            </motion.div>

            <div className="space-y-2">
              <p className="font-mono text-xs md:text-sm text-venom-cyan tracking-[0.3em] uppercase font-bold">
                VENOM SYSTEM INITIALIZATION
              </p>
              <div className="font-mono text-[10px] text-text-muted tracking-widest uppercase flex items-center justify-center gap-1.5">
                <span>LOADING VISUAL SEQUENCE</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-venom-cyan animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1 h-1 rounded-full bg-venom-cyan animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1 h-1 rounded-full bg-venom-cyan animate-bounce" style={{ animationDelay: "300ms" }} />
                </span>
              </div>
            </div>

            {/* Progress Bar & Real Numeric Indicator */}
            <div className="w-64 md:w-80 mx-auto space-y-2 pt-4">
              <div className="h-[4px] w-full bg-card-dark rounded-full overflow-hidden relative border border-graphite">
                <motion.div
                  className="h-full bg-gradient-to-r from-electric-blue via-venom-cyan to-symbiote-white shadow-[0_0_12px_rgba(0,168,214,0.8)]"
                  style={{ width: `${pct}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
              <div className="flex justify-between items-center font-mono text-[11px] text-text-secondary px-1">
                <span className="text-venom-cyan font-bold">
                  {pct < 100 ? "DECODING FRAMES..." : "SYSTEM READY"}
                </span>
                <span className="font-bold text-symbiote-white">{pct}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
