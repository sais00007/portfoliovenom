"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GalleryItem } from "@/data/portfolioData";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export default function Lightbox({ item, items, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        const currIdx = items.findIndex((i) => i.id === item.id);
        const prevIdx = (currIdx - 1 + items.length) % items.length;
        onNavigate(items[prevIdx]);
      }
      if (e.key === "ArrowRight") {
        const currIdx = items.findIndex((i) => i.id === item.id);
        const nextIdx = (currIdx + 1) % items.length;
        onNavigate(items[nextIdx]);
      }
    };

    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, items, onClose, onNavigate]);

  if (!item) return null;

  const currIdx = items.findIndex((i) => i.id === item.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-obsidian/95 backdrop-blur-2xl">
        <div className="fixed inset-0" onClick={onClose} />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close Lightbox"
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-card-dark border border-white/15 text-text-primary hover:border-accent-bright hover:text-accent-bright transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Arrow */}
        <button
          onClick={() => {
            const prevIdx = (currIdx - 1 + items.length) % items.length;
            onNavigate(items[prevIdx]);
          }}
          aria-label="Previous Image"
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-card-dark border border-white/15 text-text-primary hover:border-accent-bright transition-colors hidden sm:flex"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => {
            const nextIdx = (currIdx + 1) % items.length;
            onNavigate(items[nextIdx]);
          }}
          aria-label="Next Image"
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-card-dark border border-white/15 text-text-primary hover:border-accent-bright transition-colors hidden sm:flex"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Modal Main Content Container */}
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-5xl w-full max-h-[85vh] bg-card-dark border border-white/15 rounded-2xl overflow-hidden z-10 flex flex-col shadow-[0_0_60px_rgba(22,119,255,0.3)]"
        >
          {/* Main Image Frame */}
          <div className="relative w-full h-[60vh] bg-bio-dark flex items-center justify-center">
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              sizes="(max-width: 1280px) 100vw, 80vw"
              className="object-contain p-4"
            />
          </div>

          {/* Caption & Metadata Footer */}
          <div className="p-6 bg-card-dark border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-accent-bright font-bold bg-accent-blue/20 border border-accent-blue/40 px-2.5 py-0.5 rounded">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-text-muted">
                  0{currIdx + 1} / 0{items.length}
                </span>
              </div>
              <h3 className="font-display text-2xl text-text-primary">
                {item.title}
              </h3>
              <p className="font-sans text-xs text-text-secondary">
                {item.description}
              </p>
            </div>

            <div className="font-mono text-[10px] text-text-muted">
              PRESS ESC TO CLOSE • USE ARROWS TO NAVIGATE
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
