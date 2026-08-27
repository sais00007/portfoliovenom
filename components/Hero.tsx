"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { ArrowRight, Download, ChevronDown, Sparkles } from "lucide-react";
import PhysicsLanyardCard from "./PhysicsLanyardCard";

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden border-b border-graphite/40 z-10 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & CTAs (Matching Reference media_1787585083895.jpg) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Small Technical Label */}
            <div className="inline-flex items-center gap-2 font-mono text-[10px] text-venom-cyan font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan animate-pulse" />
              <span>HELLO, I'M</span>
            </div>

            {/* Oversized Display Name (Level 1 Display) */}
            <div className="space-y-0">
              <h1 className="font-display font-bold text-[4.5rem] sm:text-[6rem] md:text-[7.5rem] lg:text-[9rem] leading-[0.82] tracking-tight uppercase text-symbiote-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]">
                SAI<br />
                KUMAR<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                  CHUKKA
                </span>
              </h1>
            </div>

            {/* Subtitle Role & Strategic Statement */}
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm text-symbiote-white font-bold tracking-widest uppercase">
                ASSOCIATE PROJECT MANAGER <span className="text-venom-cyan">&</span> BUSINESS ANALYST
              </p>

              {/* High-Impact Statement matching reference media_1787668891712 */}
              <h3 className="font-display text-2xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase leading-tight">
                BRIDGING BUSINESS, PRODUCT & TECHNOLOGY TO DELIVER <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">REAL IMPACT.</span>
              </h3>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] text-venom-cyan font-bold tracking-wider uppercase">
                <span className="px-2.5 py-1 rounded bg-deep-blue/40 border border-venom-cyan/40">BUSINESS ANALYSIS</span>
                <span className="px-2.5 py-1 rounded bg-deep-blue/40 border border-venom-cyan/40">PRODUCT</span>
                <span className="px-2.5 py-1 rounded bg-deep-blue/40 border border-venom-cyan/40">TECHNOLOGY</span>
                <span className="px-2.5 py-1 rounded bg-deep-blue/40 border border-venom-cyan/40">AI</span>
              </div>
            </div>

            {/* Concise Bio Narrative */}
            <p className="text-text-secondary text-sm md:text-base max-w-lg leading-relaxed font-sans font-normal">
              I help organizations turn complexity into clarity. With a strong foundation in Business Analysis, Product Management and Technology, I drive data-informed decisions, build scalable solutions and deliver real business impact.
            </p>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={scrollToProjects}
                data-cursor="WORK"
                className="px-6 py-3.5 rounded-xl font-mono text-xs md:text-sm font-bold tracking-wider text-symbiote-white bg-gradient-to-r from-deep-blue via-electric-blue to-venom-cyan border border-venom-cyan/70 hover:brightness-110 transition-all shadow-[0_0_25px_rgba(0,168,214,0.6)] flex items-center gap-2 group"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={personalInfo.socialLinks.resume}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="DOWNLOAD"
                className="px-6 py-3.5 rounded-xl font-mono text-xs md:text-sm font-bold tracking-wider text-symbiote-white bg-card-dark border border-graphite hover:border-venom-cyan transition-all hover:bg-bio-dark shadow-xl flex items-center gap-2"
              >
                <span>DOWNLOAD CV</span>
                <Download className="w-4 h-4 text-venom-cyan" />
              </a>
            </div>

            {/* Scroll Indicator */}
            <div className="pt-4 flex items-center gap-2 font-mono text-[10px] text-text-muted tracking-widest uppercase">
              <ChevronDown className="w-3.5 h-3.5 text-venom-cyan animate-bounce" />
              <span>SCROLL TO EXPLORE</span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN / CENTER-RIGHT: Physics Lanyard ID Card & Vertical Stats Stack (Matching Reference media_1787585083895.jpg) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6 relative flex flex-col items-center lg:items-end justify-center space-y-6"
          >
            {/* Hanging Physics Lanyard ID Card */}
            <PhysicsLanyardCard />

            {/* Vertical Stats Stack (Matching Reference media_1787585083895.jpg) */}
            <div className="w-full max-w-xs space-y-4 pt-2 text-right">
              {/* Stat 1: 7+ */}
              <div className="p-4 rounded-2xl bg-card-dark/80 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 transition-all space-y-1">
                <div className="font-display text-4xl text-symbiote-white font-extrabold tracking-wide flex items-center justify-end gap-1">
                  <span className="text-venom-cyan">7+</span>
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  YEARS EXPERIENCE
                </div>
                <div className="font-mono text-[9px] text-text-muted">Joined Jan 2, 2019 at HiddenBrains</div>
              </div>

              {/* Stat 2: 48+ */}
              <div className="p-4 rounded-2xl bg-card-dark/80 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 transition-all space-y-1">
                <div className="font-display text-4xl text-symbiote-white font-extrabold tracking-wide flex items-center justify-end gap-1">
                  <span className="text-venom-cyan">48+</span>
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  PROJECTS DELIVERED
                </div>
                <div className="font-mono text-[9px] text-text-muted">Across Diverse Domains & Tech</div>
              </div>

              {/* Stat 3: BA -> PM */}
              <div className="p-4 rounded-2xl bg-card-dark/80 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 transition-all space-y-1">
                <div className="font-display text-3xl text-venom-cyan font-extrabold tracking-wide">
                  BA → PM
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  BUSINESS TO PRODUCT MINDSET
                </div>
                <div className="font-mono text-[9px] text-text-muted">Cross-Functional Ownership</div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
