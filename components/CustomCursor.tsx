"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [trail, setTrail] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    let particleCounter = 0;

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Liquid symbiote trailing particles
      particleCounter++;
      if (particleCounter % 3 === 0) {
        setTrail((prev) => [
          ...prev.slice(-8),
          { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY },
        ]);
      }

      // Check hover targets
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("a, button, [data-cursor], input, textarea");
      if (interactive) {
        setIsPointer(true);
        const cursorData = interactive.getAttribute("data-cursor");
        if (cursorData) {
          setCursorText(cursorData);
          setIsHovered(true);
        } else {
          setCursorText("");
          setIsHovered(false);
        }
      } else {
        setIsPointer(false);
        setIsHovered(false);
        setCursorText("");
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden hidden md:block">
      
      {/* Liquid Symbiote Trail Particles */}
      <AnimatePresence>
        {trail.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ left: `${p.x}px`, top: `${p.y}px` }}
            className="fixed w-2 h-2 -ml-1 -mt-1 rounded-full bg-venom-cyan/70 shadow-[0_0_8px_#00A8D6]"
          />
        ))}
      </AnimatePresence>

      {/* Abstract Minimal Symbiote Eye Cursor */}
      <motion.div
        animate={{
          x: mousePosition.x - (isHovered ? 40 : isPointer ? 20 : 12),
          y: mousePosition.y - (isHovered ? 40 : isPointer ? 20 : 12),
          scale: isHovered ? 1.2 : isPointer ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 28, mass: 0.4 }}
        className={`fixed flex items-center justify-center rounded-full border transition-colors ${
          isHovered
            ? "w-20 h-20 bg-card-dark/95 border-venom-cyan/90 shadow-[0_0_25px_rgba(0,168,214,0.7)]"
            : isPointer
            ? "w-10 h-10 bg-deep-blue/40 border-venom-cyan/70 shadow-[0_0_15px_rgba(0,168,214,0.5)]"
            : "w-6 h-6 bg-obsidian border-symbiote-white/90 shadow-[0_0_10px_rgba(242,244,241,0.5)]"
        }`}
      >
        {/* Symbiote Eye Center Iris & Tiny Blood Red Pupil */}
        {!isHovered && (
          <div className="relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-venom-cyan animate-ping opacity-75" />
            <div className="absolute w-1 h-1 rounded-full bg-accent-red" />
          </div>
        )}

        {/* Hover Action Label */}
        {isHovered && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] text-symbiote-white font-bold tracking-widest uppercase text-center px-1"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
