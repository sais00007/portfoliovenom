"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  loadedFrames?: number;
  totalFrames?: number;
  isReady?: boolean;
}

export default function LoadingScreen({
  loadedFrames,
  totalFrames = 300,
  isReady = false,
}: LoadingScreenProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // If real frame loading progress is provided
    if (loadedFrames !== undefined && totalFrames > 0) {
      const realPct = Math.min(100, Math.round((loadedFrames / totalFrames) * 100));
      setProgress((prev) => Math.max(prev, realPct));

      if (realPct >= 100 || isReady) {
        const t = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(t);
      }
    }
  }, [loadedFrames, totalFrames, isReady]);

  useEffect(() => {
    // Synthetic smooth initial progress timer so loader starts moving immediately
    const startTime = Date.now();
    const duration = 800; // max 800ms

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress((prev) => Math.max(prev, pct));

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 250);
      }
    }, 40);

    // Guaranteed failsafe timeout - never gets stuck
    const safetyTimeout = setTimeout(() => {
      setProgress(100);
      setIsLoading(false);
    }, 1200);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, []);

  const handleDismiss = () => {
    setProgress(100);
    setIsLoading(false);
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          onClick={handleDismiss}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-text-primary select-none overflow-hidden cursor-pointer"
        >
          {/* Background symbiote organic pulse */}
          <div className="absolute w-96 h-96 bg-venom-cyan/15 rounded-full blur-[120px] animate-pulse" />

          {/* Central Logo & Tech Header */}
          <div className="relative z-10 text-center space-y-6">
            <div className="relative inline-block">
              <h1 className="font-display text-6xl md:text-8xl tracking-wider text-symbiote-white drop-shadow-[0_0_25px_rgba(0,168,214,0.6)] font-extrabold">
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
                  strokeWidth="1"
                  strokeDasharray="8 12"
                />
              </svg>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs md:text-sm text-venom-cyan tracking-[0.3em] uppercase font-bold">
                SYSTEM INITIALIZATION
              </p>
              <p className="font-mono text-[10px] text-text-muted tracking-widest uppercase">
                SAI KUMAR CHUKKA — PORTFOLIO
              </p>
            </div>

            {/* Progress Bar & Numeric Indicator */}
            <div className="w-64 md:w-80 mx-auto space-y-2 pt-4">
              <div className="h-[3px] w-full bg-card-dark rounded-full overflow-hidden relative border border-graphite">
                <div
                  className="h-full bg-gradient-to-r from-deep-blue via-electric-blue to-venom-cyan shadow-[0_0_12px_#00A8D6] transition-all duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center font-mono text-[11px] text-text-secondary px-1">
                <span className="text-venom-cyan">
                  {progress < 100 ? "INITIALIZING ASSETS..." : "SYSTEM READY"}
                </span>
                <span className="font-bold text-symbiote-white">{progress}%</span>
              </div>
            </div>

            <p className="font-mono text-[9px] text-text-muted/60 tracking-wider uppercase pt-2">
              Click anywhere to enter
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
