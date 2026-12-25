"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { FileText, Kanban, MessageSquare, Users, ArrowRight } from "lucide-react";

const capabilityIcons = [FileText, Kanban, MessageSquare, Users];

export default function AboutNarrative() {
  return (
    <div className="py-20 md:py-28 bg-obsidian/65 md:bg-obsidian/55 border-t border-graphite/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Eyebrow */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>01 // ABOUT &amp; POSITIONING</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Narrative Statement & Story (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 rounded-3xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 sm:p-8 space-y-6 shadow-2xl"
          >
            <div className="space-y-3 border-b border-graphite/70 pb-5">
              <span className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-widest block">
                // {personalInfo.primaryTitle} — {personalInfo.experienceYears.toUpperCase()} EXPERIENCE
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-symbiote-white tracking-tight uppercase leading-[0.92]">
                BEYOND REQUIREMENTS.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                  DRIVING PRODUCTS FORWARD.
                </span>
              </h2>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-[15px] text-text-secondary leading-relaxed max-w-[65ch]">
              {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-symbiote-white/95 font-medium" : "text-symbiote-white/80"}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-graphite/60">
              <span className="font-mono text-[11px] text-text-secondary uppercase tracking-wider">
                {personalInfo.secondaryTitle}
              </span>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors"
              >
                <span>EXPLORE SELECTED WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: 4 Supporting Capability Blocks (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {personalInfo.aboutCapabilities.map((cap, idx) => {
              const IconComp = capabilityIcons[idx % capabilityIcons.length] || FileText;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-6 hover:border-venom-cyan/70 transition-colors shadow-xl flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-venom-cyan">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl text-symbiote-white font-bold tracking-wide uppercase leading-none">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="font-sans text-[13px] sm:text-sm text-text-secondary leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
