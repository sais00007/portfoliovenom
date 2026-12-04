"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Sparkles } from "lucide-react";
import { SAI_PROFILE_IMAGE } from "@/data/portfolioData";

export default function PhysicsLanyardCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(
        !("matchMedia" in window) ||
        !window.matchMedia("(pointer: fine)").matches ||
        "ontouchstart" in window
      );
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const normX = (e.clientX - centerX) / (rect.width / 2);
    const normY = (e.clientY - centerY) / (rect.height / 2);
    setTilt({
      x: -normY * 3.5,
      y: normX * 3.5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Lanyard Hanger Clip & Rotating Circular Text */}
      <div className="relative flex flex-col items-center z-20">
        {/* Rotating Circular Text Ring */}
        <motion.div
          animate={prefersReducedMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-full border border-symbiote-white/30 flex items-center justify-center relative bg-card-dark/95 shadow-[0_0_15px_rgba(0,168,214,0.35)]"
        >
          <svg className="w-full h-full p-1" viewBox="0 0 100 100">
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="text-[7.6px] font-mono fill-symbiote-white tracking-widest uppercase font-bold">
              <textPath href="#circlePath">
                BUSINESS ANALYSIS • PROJECT DELIVERY • AI GOVERNANCE •
              </textPath>
            </text>
          </svg>
          {/* Subtle glowing center cyan accent dot */}
          <div className="absolute w-2 h-2 rounded-full bg-venom-cyan shadow-[0_0_8px_#00A8D6] pointer-events-none" />
        </motion.div>

        {/* Top Metallic Clip & Strap */}
        <div className="w-6 h-8 bg-gradient-to-b from-neutral-600 via-neutral-300 to-neutral-700 rounded-sm border border-symbiote-white/40 shadow-lg -mt-3 z-10" />
        <div className="w-1 h-8 sm:h-12 bg-gradient-to-b from-electric-blue to-venom-cyan opacity-90 shadow-[0_0_8px_#00A8D6]" />
      </div>

      {/* Hanging Physics Drag Card */}
      <motion.div
        drag={!isTouchDevice && !prefersReducedMotion}
        dragConstraints={{ left: -50, right: 50, top: -20, bottom: 50 }}
        dragElastic={0.25}
        whileDrag={{ scale: 1.04 }}
        whileTap={!isTouchDevice ? { scale: 1.04 } : undefined}
        animate={
          prefersReducedMotion
            ? { rotate: 0 }
            : { rotate: [0, -2, 2, 0] }
        }
        transition={{
          rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        data-cursor="SWING ID"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s",
        }}
        className={`relative w-[272px] sm:w-72 rounded-3xl bg-card-dark border-2 border-symbiote-white/40 hover:border-venom-cyan/70 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.95)] hover:shadow-[0_20px_50px_rgba(0,168,214,0.25)] overflow-hidden z-10 group ${
          isTouchDevice ? "cursor-default" : "cursor-grab"
        }`}
      >
        {/* Cyan Glossy Rim Lighting Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue/40 via-transparent to-venom-cyan/30 rounded-3xl opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />

        {/* Card Content Outer Box */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-obsidian flex flex-col justify-between gap-2.5 p-3.5 sm:p-4 border border-graphite">
          
          {/* Header ID Badge */}
          <div className="flex items-center justify-between z-20 shrink-0">
            <div className="px-2.5 py-1 rounded-md bg-deep-blue/60 border border-venom-cyan/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-red animate-pulse" />
              <span className="font-mono text-[9px] font-bold text-symbiote-white tracking-widest uppercase">
                SYMBIOTE ID // 01
              </span>
            </div>
            <Shield className="w-4 h-4 text-venom-cyan" />
          </div>

          {/* Center Portrait Image Frame */}
          <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-symbiote-white/20 bg-bio-dark shrink-0">
            <Image
              src={SAI_PROFILE_IMAGE}
              alt="Sai Kumar Chukka"
              fill
              sizes="(max-width: 640px) 272px, 300px"
              className="object-cover object-top scale-125 origin-top filter brightness-105 contrast-105 group-hover:scale-[1.3] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Bottom Card Footer Name & Role */}
          <div className="bg-card-dark/95 backdrop-blur-md p-3 rounded-xl border border-graphite space-y-1.5 z-20 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display text-lg sm:text-xl text-symbiote-white font-bold tracking-wide leading-none">
                SAI KUMAR CHUKKA
              </h4>
              <Sparkles className="w-3.5 h-3.5 text-venom-cyan animate-pulse shrink-0" />
            </div>
            
            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded bg-deep-blue border border-venom-cyan/60 text-symbiote-white font-bold uppercase tracking-wider shrink-0">
                SAI
              </span>
              <span className="text-venom-cyan font-bold uppercase tracking-wider text-right">
                ASSOCIATE PM / BA
              </span>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
