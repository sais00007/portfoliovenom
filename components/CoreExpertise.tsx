"use client";

import { motion } from "framer-motion";
import { expertiseData } from "@/data/portfolioData";
import {
  FileText,
  Kanban,
  MessageSquare,
  Compass,
  Users,
  ShieldCheck,
} from "lucide-react";

const iconMap = {
  FileText,
  Kanban,
  MessageSquare,
  Compass,
  Users,
  ShieldCheck,
};

export default function CoreExpertise() {
  return (
    <div id="expertise" className="py-20 md:py-28 bg-obsidian/75 md:bg-obsidian/65 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>02 // CORE EXPERTISE</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              SIX CAPABILITY{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                PILLARS
              </span>
            </h2>
          </div>
          <p className="font-sans text-sm text-text-secondary max-w-md leading-relaxed">
            Core capabilities built across 8 years of business analysis, product discovery, cross-functional delivery coordination, and BA mentoring.
          </p>
        </div>

        {/* 6 Capability Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseData.map((pillar, idx) => {
            const IconComp =
              iconMap[pillar.icon as keyof typeof iconMap] || FileText;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-5 hover:border-venom-cyan/70 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-venom-cyan/90">
                      {pillar.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[11px] text-text-secondary uppercase tracking-wider">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-graphite/70 font-sans text-[13px] sm:text-sm text-symbiote-white/85 leading-relaxed">
                  {pillar.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
