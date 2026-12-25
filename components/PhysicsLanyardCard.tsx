"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Shield, Sparkles } from "lucide-react";
import { SAI_PROFILE_IMAGE } from "@/data/portfolioData";

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.5 };
const REST_STRING_LENGTH = 44;

export default function PhysicsLanyardCard() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Drag position motion values (drive both card displacement and elastic string stretch)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Smooth 3D hover tilt motion values
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, TILT_SPRING);
  const smoothRotateY = useSpring(tiltY, TILT_SPRING);

  // Reactive SVG path & stroke width for the elastic lanyard string
  const stringPath = useTransform([dragX, dragY], ([x, y]: number[]) => {
    const endX = 4 + x;
    const endY = Math.max(6, REST_STRING_LENGTH + y);
    return `M 4 0 L ${endX.toFixed(2)} ${endY.toFixed(2)}`;
  });

  const stringWidth = useTransform([dragX, dragY], ([x, y]: number[]) => {
    const currentLen = Math.hypot(x, Math.max(6, REST_STRING_LENGTH + y));
    const stretch = Math.max(0, (currentLen - REST_STRING_LENGTH) / 140);
    return Math.max(2.2, 4 - stretch * 1.6);
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = "matchMedia" in window && window.matchMedia("(pointer: fine)").matches;
    setIsTouchDevice(!finePointer);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        tiltX.set(0);
        tiltY.set(0);
      }
    };
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, [tiltX, tiltY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const normY = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    tiltX.set(-normY * 3.5);
    tiltY.set(normX * 3.5);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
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
                BUSINESS ANALYSIS • PRODUCT THINKING • PROJECT DELIVERY •
              </textPath>
            </text>
          </svg>
          {/* Subtle glowing center cyan accent dot */}
          <div className="absolute w-2 h-2 rounded-full bg-venom-cyan shadow-[0_0_8px_#00A8D6] pointer-events-none" />
        </motion.div>

        {/* Top Metallic Clip */}
        <div className="w-6 h-8 bg-gradient-to-b from-neutral-600 via-neutral-300 to-neutral-700 rounded-sm border border-symbiote-white/40 shadow-lg -mt-3 z-10" />
      </div>

      {/* Elastic String + Hanging Card Assembly */}
      <div className="relative flex flex-col items-center">
        {/* Dynamic Elastic SVG String anchored from bottom of clip to card top-center */}
        <svg
          width="8"
          height={REST_STRING_LENGTH}
          viewBox={`0 0 8 ${REST_STRING_LENGTH}`}
          className="absolute top-0 left-1/2 -translate-x-1/2 overflow-visible pointer-events-none z-[15] drop-shadow-[0_0_8px_rgba(0,168,214,0.85)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="lanyardElasticGrad"
              gradientUnits="userSpaceOnUse"
              x1="4"
              y1="0"
              x2="4"
              y2={REST_STRING_LENGTH}
            >
              <stop offset="0%" stopColor="#0077A8" />
              <stop offset="100%" stopColor="#00A8D6" />
            </linearGradient>
          </defs>
          <motion.path
            d={stringPath}
            fill="none"
            stroke="url(#lanyardElasticGrad)"
            strokeWidth={stringWidth}
            strokeLinecap="round"
            opacity={0.95}
          />
        </svg>

        {/* Hanging Physics Drag Card (elastic snap-back + stretchable string) */}
        <motion.div
          drag={!isTouchDevice && !prefersReducedMotion}
          dragConstraints={{ left: -120, right: 120, top: -24, bottom: 110 }}
          dragElastic={0.45}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}
          whileDrag={{ scale: 1.04 }}
          whileTap={!isTouchDevice ? { scale: 1.04 } : undefined}
          transition={{
            x: { type: "spring", stiffness: 300, damping: 14, mass: 0.75 },
            y: { type: "spring", stiffness: 300, damping: 14, mass: 0.75 },
            scale: { type: "spring", stiffness: 350, damping: 24 },
          }}
          style={{ x: dragX, y: dragY, transformOrigin: "top center" }}
          onDragStart={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cursor="SWING ID"
          className={`relative mt-[44px] z-10 ${isTouchDevice ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
        >
          {/* Smooth Top-Pivoted Small Pendulum Swing (decoupled from drag & 3D tilt for zero wobble) */}
          <motion.div
            initial={{ rotate: 0 }}
            animate={
              prefersReducedMotion
                ? { rotate: 0 }
                : { rotate: [0, -1.5, 1.5, 0] }
            }
            transition={{
              rotate: {
                duration: 6,
                times: [0, 0.25, 0.75, 1],
                ease: ["easeOut", "easeInOut", "easeIn"],
                repeat: Infinity,
              },
            }}
            style={{ transformOrigin: "top center" }}
          >
            {/* 3D Hover Tilt Card Surface */}
            <motion.div
              style={{
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformPerspective: 1000,
              }}
              className="relative w-[272px] sm:w-72 rounded-3xl bg-card-dark border-2 border-symbiote-white/40 hover:border-venom-cyan/70 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.95)] hover:shadow-[0_20px_50px_rgba(0,168,214,0.25)] transition-[border-color,box-shadow] duration-300 overflow-hidden group"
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

                {/* Center Portrait Image Frame (pointer-events-none + draggable=false so native img drag doesn't cancel card drag) */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-symbiote-white/20 bg-bio-dark shrink-0 pointer-events-none select-none">
                  <Image
                    src={SAI_PROFILE_IMAGE}
                    alt="Sai Kumar Chukka"
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 272px, 300px"
                    className="object-cover object-top scale-125 origin-top filter brightness-105 contrast-105 group-hover:scale-[1.3] transition-transform duration-500 select-none pointer-events-none"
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
                      SENIOR BUSINESS ANALYST
                    </span>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
