"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { SAI_PROFILE_IMAGE } from "@/data/portfolioData";

export default function ScrollPortraitBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const portraitScale = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [1, 1.05, 1.1, 1.08, 1.12, 1.05]);
  const portraitY = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], ["0%", "-3%", "-6%", "-3%", "0%"]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.15, 0.4, 0.75, 0.9, 1], [0.95, 0.8, 0.7, 0.75, 0.6, 0.4]);
  const darkVignetteOpacity = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0.35, 0.5, 0.6, 0.7, 0.85]);
  const veinOpacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.9, 1], [0.3, 0.6, 0.8, 0.5, 0.25]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-obsidian">
      
      {/* LAYER 1: Deep Venom Blue & Electric Cyan Atmospheric Lighting */}
      <div className="absolute inset-0 bg-gradient-radial from-deep-blue/40 via-bio-dark to-obsidian opacity-95" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-electric-blue/15 rounded-full blur-[200px]" />

      {/* LAYER 2: Background Symbiote Tendril SVG Network (Behind Sai) */}
      <motion.svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        style={{ opacity: veinOpacity }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path
          d="M-50,150 C250,50 550,350 850,100 C1150,50 1350,250 1490,200"
          stroke="#F2F4F1"
          strokeWidth="1.8"
          strokeDasharray="4 8"
        />
        <path
          d="M-50,650 C350,450 650,750 1050,550 C1250,450 1400,650 1490,600"
          stroke="#00A8D6"
          strokeWidth="1.5"
          strokeDasharray="6 10"
        />
        <path
          d="M720,-50 C600,250 840,550 720,950"
          stroke="#063447"
          strokeWidth="2"
          strokeDasharray="8 12"
        />
      </motion.svg>

      {/* LAYER 3: Transparent Sai Portrait Cutout */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center z-[2]"
        style={{
          scale: portraitScale,
          y: portraitY,
          opacity: portraitOpacity,
        }}
      >
        <div className="relative w-[90vw] max-w-[850px] h-[85vh] max-h-[950px] flex items-center justify-center">
          <Image
            src={SAI_PROFILE_IMAGE}
            alt="Sai Kumar Chukka"
            fill
            priority
            sizes="100vw"
            className="object-contain object-center filter brightness-105 contrast-110 drop-shadow-[0_0_40px_rgba(0,168,214,0.35)]"
          />

          {/* Environmental Venom Cyan Rim Glow around Subject */}
          <div className="absolute inset-0 bg-gradient-radial from-venom-cyan/25 via-transparent to-transparent opacity-60 mix-blend-screen pointer-events-none" />
        </div>
      </motion.div>

      {/* LAYER 4: Dark Vignette Overlay for Foreground Contrast */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-transparent to-obsidian/95 z-[3]"
        style={{ opacity: darkVignetteOpacity }}
      />
    </div>
  );
}
