"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { ArrowRight, Send, ChevronDown } from "lucide-react";
import PhysicsLanyardCard from "./PhysicsLanyardCard";
import KineticTicker from "./KineticTicker";

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 pb-20 sm:pt-22 sm:pb-24 md:pt-24 xl:pb-0 flex flex-col justify-between overflow-hidden z-10 scroll-mt-20"
    >
      {/* Contrast Scrim over Portrait Background for Readability Across Viewports */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-obsidian/80 via-obsidian/55 to-obsidian/85 lg:bg-gradient-to-r lg:from-obsidian/85 lg:via-obsidian/45 lg:to-obsidian/25"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10 my-auto py-3 sm:py-6 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4 sm:space-y-5 text-left"
          >
            {/* Small Technical Label */}
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan animate-pulse" />
              <span>HELLO, I&apos;M</span>
            </div>

            {/* Oversized Display Name (Level 1 Display) */}
            <div className="space-y-0">
              <h1 className="font-display font-bold text-[3.75rem] sm:text-[5.5rem] md:text-[6.75rem] lg:text-[8.25rem] leading-[0.84] tracking-tight uppercase text-symbiote-white drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]">
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  SAI
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  KUMAR
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue"
                >
                  CHUKKA
                </motion.span>
              </h1>
            </div>

            {/* Subtitle Role & Strategic Statement */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-obsidian/80 border border-venom-cyan/50 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan" />
                <p className="font-mono text-xs sm:text-sm text-symbiote-white font-bold tracking-widest uppercase">
                  {personalInfo.primaryTitle}
                </p>
              </div>

              {/* High-Impact Statement */}
              <h2 className="font-display text-xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase leading-snug drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                BRIDGING BUSINESS ANALYSIS, PRODUCT THINKING &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">PROJECT DELIVERY.</span>
              </h2>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 pt-0.5 font-mono text-[10px] text-venom-cyan font-bold tracking-wider uppercase">
                <span className="px-2.5 py-1 rounded bg-deep-blue/50 border border-venom-cyan/45">BUSINESS ANALYSIS</span>
                <span className="px-2.5 py-1 rounded bg-deep-blue/50 border border-venom-cyan/45">PRODUCT THINKING</span>
                <span className="px-2.5 py-1 rounded bg-deep-blue/50 border border-venom-cyan/45">PROJECT DELIVERY</span>
              </div>
            </div>

            {/* Concise Bio Narrative */}
            <p className="text-symbiote-white/90 text-sm sm:text-[15px] md:text-base max-w-xl leading-relaxed font-sans font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
              {personalInfo.shortBio}
            </p>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                data-cursor="WORK"
                className="sm:min-w-[178px] justify-center px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-mono text-xs md:text-sm font-bold tracking-wider text-symbiote-white bg-gradient-to-r from-deep-blue via-electric-blue to-venom-cyan border border-venom-cyan/70 hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-[0_0_20px_rgba(0,168,214,0.45)] flex items-center gap-2 group"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                data-cursor="CONNECT"
                className="sm:min-w-[178px] justify-center px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-mono text-xs md:text-sm font-bold tracking-wider text-symbiote-white bg-card-dark/95 border border-graphite hover:border-venom-cyan hover:-translate-y-0.5 transition-all hover:bg-bio-dark shadow-xl flex items-center gap-2"
              >
                <span>LET&apos;S CONNECT</span>
                <Send className="w-4 h-4 text-venom-cyan" />
              </a>
            </div>

            {/* Scroll Indicator */}
            <div className="pt-2 sm:pt-4 flex items-center gap-2 font-mono text-[10px] text-text-muted tracking-widest uppercase">
              <ChevronDown className="w-3.5 h-3.5 text-venom-cyan animate-bounce" />
              <span>SCROLL TO EXPLORE</span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN / CENTER-RIGHT: Physics Lanyard ID Card & Vertical Stats Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-6 relative flex flex-col items-center lg:items-end justify-center space-y-5 pt-2 lg:pt-0"
          >
            {/* Outlined Oversized Name Backdrop (Subordinate behind portrait card) */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:-top-16 lg:right-0 select-none pointer-events-none z-0 overflow-hidden max-w-full opacity-15 sm:opacity-20"
              aria-hidden="true"
            >
              <span className="font-display font-extrabold text-[4.5rem] sm:text-[7.5rem] lg:text-[10.5rem] tracking-tighter uppercase leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(0,168,214,0.35)] block whitespace-nowrap">
                CHUKKAJI
              </span>
            </div>

            {/* Hanging Physics Lanyard ID Card */}
            <PhysicsLanyardCard />

            {/* Vertical Stats Stack */}
            <div className="w-full max-w-xl lg:max-w-xs grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 lg:gap-3 pt-1 text-center lg:text-right relative z-10">
              {/* Stat 1: 8 Years */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 hover:shadow-[0_0_20px_rgba(0,168,214,0.2)] hover:-translate-y-0.5 transition-all duration-300 space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl text-symbiote-white font-extrabold tracking-wide flex items-center justify-center lg:justify-end gap-1">
                  <span className="text-venom-cyan">8 YRS</span>
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  8 YEARS EXPERIENCE
                </div>
                <div className="font-mono text-[10px] text-text-secondary">Business Analysis &amp; Delivery</div>
              </div>

              {/* Stat 2: 50+ Projects in Portfolio */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 hover:shadow-[0_0_20px_rgba(0,168,214,0.2)] hover:-translate-y-0.5 transition-all duration-300 space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl text-symbiote-white font-extrabold tracking-wide flex items-center justify-center lg:justify-end gap-1">
                  <span className="text-venom-cyan">50+</span>
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  PROJECTS IN PORTFOLIO
                </div>
                <div className="font-mono text-[10px] text-text-secondary">Multi-Domain Archive</div>
              </div>

              {/* Stat 3: Business Analysis & Project Delivery */}
              <div className="p-3 sm:p-3.5 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 hover:shadow-[0_0_20px_rgba(0,168,214,0.2)] hover:-translate-y-0.5 transition-all duration-300 space-y-0.5">
                <div className="font-display text-xl sm:text-2xl text-venom-cyan font-extrabold tracking-wide">
                  BA + DELIVERY
                </div>
                <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  BUSINESS ANALYSIS &amp; PROJECT DELIVERY
                </div>
                <div className="font-mono text-[10px] text-text-secondary">3–4 Yrs Broader Coordination</div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>

      {/* Slim Integrated Hero Bottom Ticker Band (Visible within initial desktop viewport) */}
      <div className="w-full relative z-20 mt-4 sm:mt-auto">
        <KineticTicker />
      </div>
    </section>
  );
}
