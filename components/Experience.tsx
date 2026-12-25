"use client";

import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolioData";
import { Briefcase, MapPin, TrendingUp, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28 relative z-10 bg-obsidian/75 md:bg-obsidian/65 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>07 // CAREER EVOLUTION</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Title & Progression Context (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              CAREER{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                EVOLUTION
              </span>
            </h2>
            <p className="font-sans text-sm text-text-secondary max-w-md leading-relaxed">
              8 years of experience starting in 2019, progressing from foundational Business Analysis into broader product thinking and cross-functional delivery coordination over the last 3 to 4 years.
            </p>

            {/* Trajectory Summary Card */}
            <div className="rounded-2xl bg-card-dark/95 border border-graphite p-5 sm:p-6 space-y-3 shadow-xl max-w-md">
              <div className="flex items-center gap-2 font-mono text-xs text-venom-cyan font-bold uppercase tracking-wider">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>PROGRESSION TRAJECTORY</span>
              </div>
              <p className="font-mono text-xs text-symbiote-white leading-relaxed">
                Business Analyst (2019) → Expanded Product &amp; Delivery Coordination → Senior Business Analyst
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-text-secondary pt-2 border-t border-graphite/70">
                <Briefcase className="w-3.5 h-3.5 text-venom-cyan shrink-0" />
                <span>Business Analysis | Product Thinking | Project Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Vertical HUD Timeline (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-8 shadow-2xl">
            <div className="space-y-6 relative pl-6 sm:pl-8 border-l-2 border-venom-cyan/40">
              {experienceData.map((entry, idx) => {
                const isCurrent = idx === 0;
                return (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className={`relative rounded-2xl border p-5 sm:p-6 space-y-4 transition-colors ${
                      isCurrent
                        ? "bg-bio-dark/95 border-venom-cyan/50 shadow-[0_0_24px_rgba(0,168,214,0.12)]"
                        : "bg-obsidian/65 border-graphite/80"
                    }`}
                  >
                    {/* Timeline Active Circle Node */}
                    <div
                      className={`absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-obsidian border-2 flex items-center justify-center ${
                        isCurrent
                          ? "border-venom-cyan shadow-[0_0_12px_#00A8D6]"
                          : "border-venom-cyan/60"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isCurrent ? "bg-venom-cyan" : "bg-venom-cyan/60"
                        }`}
                      />
                    </div>

                    {/* Stage Step + Period + Location Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-deep-blue/60 border border-venom-cyan/50 font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider">
                          {entry.period}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-text-secondary">
                          <MapPin className="w-3 h-3 text-venom-cyan" />
                          {entry.location}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-venom-cyan/80">
                        PHASE 0{experienceData.length - idx}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase leading-tight">
                        {entry.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-text-secondary">
                        <span className="text-symbiote-white font-semibold">
                          {entry.company}
                        </span>
                        <span className="text-text-muted">•</span>
                        <span className="text-venom-cyan">{entry.domain}</span>
                      </div>
                    </div>

                    {/* All Verified Responsibilities */}
                    <ul className="space-y-2 pt-1 font-sans text-[13px] sm:text-sm text-symbiote-white/85 leading-relaxed">
                      {entry.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-venom-cyan shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {/* All Verified Key Contributions */}
                    {entry.keyContributions.length > 0 && (
                      <div className="p-4 rounded-xl bg-card-dark/90 border border-graphite/80 space-y-2">
                        <span className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-widest block">
                          KEY CONTRIBUTIONS
                        </span>
                        <ul className="space-y-1.5 font-sans text-[13px] text-text-secondary leading-relaxed">
                          {entry.keyContributions.map((contrib, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-2" />
                              <span>{contrib}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Verified Highlights Tags */}
                    {entry.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {entry.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-obsidian border border-graphite font-mono text-[10px] text-venom-cyan uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
