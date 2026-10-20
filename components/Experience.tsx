"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, ChevronRight, Zap } from "lucide-react";

const timelineEntries = [
  {
    period: "2022 - PRESENT",
    role: "ASSOCIATE PROJECT MANAGER & BUSINESS ANALYST",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    summary: "Leading BA and PM activities, stakeholder management, solution design and delivery across 48 enterprise initiatives.",
  },
  {
    period: "2020 - 2022",
    role: "BUSINESS ANALYST & PROJECT COORDINATOR",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    summary: "Gathered requirements, analyzed business processes and coordinated cross-functional engineering & QA teams.",
  },
  {
    period: "2018 - 2020",
    role: "BUSINESS ANALYST",
    company: "HiddenBrains InfoTech Pvt. Ltd.",
    summary: "Joined Jan 2, 2019. Supported core business analysis, SRS/FRD documentation and reporting for key initiatives.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>07 // CAREER EVOLUTION</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Title */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              CAREER<br />
              EVOLUTION
            </h2>
            <p className="font-sans text-xs text-text-secondary max-w-md leading-relaxed">
              7+ years of continuous growth at HiddenBrains InfoTech Pvt. Ltd. advancing from core Business Analysis to cross-functional Project Ownership.
            </p>
          </div>

          {/* Right Column: Vertical HUD Timeline Box (7 Cols) (Matching Reference media_1787585083895.jpg) */}
          <div className="lg:col-span-7 rounded-3xl bg-card-dark/95 backdrop-blur-xl border border-graphite hover:border-venom-cyan/60 hover:shadow-[0_15px_40px_rgba(0,168,214,0.15)] transition-all duration-300 p-8 space-y-8 shadow-2xl">
            
            <div className="space-y-6 relative pl-6 border-l-2 border-venom-cyan/40">
              {timelineEntries.map((entry, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative space-y-1.5 group"
                >
                  {/* Timeline Active Circle Node */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-obsidian border-2 border-venom-cyan flex items-center justify-center shadow-[0_0_10px_#00A8D6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan" />
                  </div>

                  <div className="px-2.5 py-0.5 rounded bg-deep-blue/40 border border-venom-cyan/40 font-mono text-[10px] text-venom-cyan font-bold inline-block">
                    {entry.period}
                  </div>

                  <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors">
                    {entry.role}
                  </h3>

                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    {entry.summary}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="pt-4 font-mono text-xs text-venom-cyan font-bold uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>7+ YEARS OF GROWTH & IMPACT AT HIDDENBRAINS</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
