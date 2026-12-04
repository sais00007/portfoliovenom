"use client";

import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolioData";
import { Building2, MapPin, TrendingUp, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 md:py-24 lg:py-28 relative z-10 bg-obsidian/70 md:bg-obsidian/60 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>07 // CAREER EVOLUTION</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Title & Progression Context (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <h2 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              CAREER<br />
              EVOLUTION
            </h2>
            <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-md leading-relaxed">
              Over 7 years at HiddenBrains InfoTech Pvt. Ltd., progressing from foundational Business Analysis into cross-functional Project Management, QA validation, and delivery ownership.
            </p>

            {/* Trajectory Summary Card */}
            <div className="rounded-2xl bg-card-dark/95 border border-graphite p-5 space-y-3 shadow-xl max-w-md">
              <div className="flex items-center gap-2 font-mono text-xs text-venom-cyan font-bold uppercase tracking-wider">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>PROGRESSION TRAJECTORY</span>
              </div>
              <p className="font-mono text-[11px] text-symbiote-white leading-relaxed">
                Business Analyst (Jan 2019) → BA &amp; Project Coordinator → Associate Project Manager &amp; Business Analyst
              </p>
              <div className="flex items-center gap-2 font-mono text-[10px] text-text-muted pt-1 border-t border-graphite/70">
                <Building2 className="w-3.5 h-3.5 text-venom-cyan shrink-0" />
                <span>HiddenBrains InfoTech Pvt. Ltd.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Vertical HUD Timeline (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-8 space-y-8 shadow-2xl">
            <div className="space-y-8 relative pl-5 sm:pl-6 border-l-2 border-venom-cyan/40">
              {experienceData.map((entry, idx) => (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative space-y-3 pb-6 border-b border-graphite/60 last:border-b-0 last:pb-0"
                >
                  {/* Timeline Active Circle Node */}
                  <div className="absolute -left-[29px] sm:-left-[33px] top-1 w-4 h-4 rounded-full bg-obsidian border-2 border-venom-cyan flex items-center justify-center shadow-[0_0_10px_#00A8D6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan" />
                  </div>

                  {/* Period + Location Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-deep-blue/50 border border-venom-cyan/50 font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider">
                      {entry.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted">
                      <MapPin className="w-3 h-3 text-venom-cyan" />
                      {entry.location}
                    </span>
                  </div>

                  {/* Role & Company */}
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase leading-tight">
                      {entry.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-text-secondary">
                      <span className="text-symbiote-white font-semibold">
                        {entry.company}
                      </span>
                      <span className="text-text-muted">•</span>
                      <span className="text-venom-cyan">{entry.domain}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-1.5 pt-1 font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {entry.responsibilities.slice(0, 3).map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-venom-cyan shrink-0 mt-1" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Key Contributions */}
                  {entry.keyContributions.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-bio-dark/80 border border-graphite/70 space-y-1">
                      <span className="font-mono text-[9px] text-venom-cyan font-bold uppercase tracking-widest block">
                        KEY CONTRIBUTION
                      </span>
                      <p className="font-sans text-xs text-symbiote-white/90 leading-relaxed">
                        {entry.keyContributions[0]}
                      </p>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
