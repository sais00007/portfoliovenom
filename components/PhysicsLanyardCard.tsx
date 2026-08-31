"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Sparkles, Terminal } from "lucide-react";
import { SAI_PROFILE_IMAGE } from "@/data/portfolioData";

export default function PhysicsLanyardCard() {
  return (
    <div className="relative flex flex-col items-center justify-center pt-2">
      
      {/* Top Lanyard Hanger Clip & Large Rotating Circular Text Badge */}
      <div className="relative flex flex-col items-center z-20">
        
        {/* Large Rotating Circular Text Ring */}
        <div className="relative flex items-center justify-center">
          {/* Ambient Glow behind the ring */}
          <div className="absolute w-32 h-32 rounded-full bg-venom-cyan/20 blur-xl pointer-events-none" />

          {/* Rotating Text Disc */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-venom-cyan/50 flex items-center justify-center relative bg-bio-dark/95 backdrop-blur-md shadow-[0_0_25px_rgba(0,168,214,0.5)] cursor-pointer"
          >
            <svg className="w-full h-full p-1.5" viewBox="0 0 120 120">
              <path
                id="circlePathLarge"
                d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                fill="none"
              />
              <text className="text-[10px] font-mono fill-symbiote-white tracking-[0.24em] uppercase font-bold">
                <textPath href="#circlePathLarge">
                  • AGILE • REQUIREMENTS • PRODUCT • DELIVERY
                </textPath>
              </text>
            </svg>

            {/* Inner Ring Glow */}
            <div className="absolute inset-2.5 rounded-full border border-symbiote-white/10 pointer-events-none" />
          </motion.div>

          {/* Inner Static Core Hub */}
          <div className="absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-card-dark border border-venom-cyan/70 flex items-center justify-center shadow-[0_0_15px_rgba(0,168,214,0.6)] z-10 pointer-events-none">
            <div className="relative flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-venom-cyan animate-ping absolute opacity-60" />
              <span className="w-2 h-2 rounded-full bg-venom-cyan relative" />
            </div>
          </div>
        </div>

        {/* Top Metallic Clip & Strap */}
        <div className="w-7 h-9 bg-gradient-to-b from-neutral-500 via-neutral-200 to-neutral-700 rounded-sm border border-symbiote-white/50 shadow-lg -mt-3.5 z-10" />
        <div className="w-1.5 h-10 bg-gradient-to-b from-electric-blue to-venom-cyan opacity-90 shadow-[0_0_10px_#00A8D6]" />
      </div>

      {/* Hanging Physics Drag Card */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -20, bottom: 50 }}
        dragElastic={0.25}
        whileDrag={{ scale: 1.04 }}
        whileTap={{ scale: 1.04 }}
        animate={{ rotate: [0, -2, 2, 0] }}
        transition={{
          rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        data-cursor="SWING ID"
        className="relative w-64 sm:w-72 aspect-[3/4.2] rounded-3xl bg-card-dark border-2 border-symbiote-white/40 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.95)] overflow-hidden cursor-grab z-10 group -mt-1"
      >
        {/* Cyan Glossy Rim Lighting Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue/40 via-transparent to-venom-cyan/30 rounded-3xl opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />

        {/* Card Content Outer Box */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-obsidian flex flex-col justify-between p-4 border border-graphite">
          
          {/* Header ID Badge */}
          <div className="flex items-center justify-between z-20">
            <div className="px-2.5 py-1 rounded-md bg-deep-blue/60 border border-venom-cyan/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-red animate-pulse" />
              <span className="font-mono text-[9px] font-bold text-symbiote-white tracking-widest uppercase">
                SYMBIOTE ID // 01
              </span>
            </div>
            <Shield className="w-4 h-4 text-venom-cyan" />
          </div>

          {/* Center Portrait Image Frame */}
          <div className="relative my-2 w-full aspect-square rounded-xl overflow-hidden border border-symbiote-white/20 bg-bio-dark">
            <Image
              src={SAI_PROFILE_IMAGE}
              alt="Sai Kumar Chukka"
              fill
              sizes="300px"
              className="object-contain object-center filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500 p-1"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Bottom Card Footer Name & Role */}
          <div className="bg-card-dark/95 backdrop-blur-md p-3 rounded-xl border border-graphite space-y-1.5 z-20">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xl text-symbiote-white font-bold tracking-wide">
                SAI KUMAR CHUKKA
              </h4>
              <Sparkles className="w-3.5 h-3.5 text-venom-cyan animate-pulse" />
            </div>
            
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded bg-deep-blue border border-venom-cyan/60 text-symbiote-white font-bold uppercase tracking-wider">
                SAI
              </span>
              <span className="text-venom-cyan font-bold uppercase tracking-wider">
                ASSOCIATE PM / BA
              </span>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
