"use client";

import { motion } from "framer-motion";
import { careerJourneyNodes } from "@/data/portfolioData";
import { Compass, Search, Layout, Code2, ShieldCheck, Rocket, TrendingUp, ArrowRight } from "lucide-react";

const iconMap = {
  Compass: Compass,
  Search: Search,
  Layout: Layout,
  Code2: Code2,
  ShieldCheck: ShieldCheck,
  Rocket: Rocket,
  TrendingUp: TrendingUp,
};

export default function CareerJourney() {
  return (
    <section id="process" className="py-24 relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-elevated-dark border border-white/10 text-accent-bright font-mono text-xs tracking-widest uppercase">
            <span>05 // SYSTEM LIFECYCLE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-wide">
            PROJECT <span className="text-accent-bright">DELIVERY</span> LIFECYCLE
          </h2>
          <p className="font-mono text-xs text-text-muted max-w-xl">
            A repeatable 7-stage neural process flow transforming ambiguous business requirements into high-quality software releases.
          </p>
        </div>

        {/* Neural Node Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 relative">
          {careerJourneyNodes.map((node, idx) => {
            const IconComponent = iconMap[node.icon as keyof typeof iconMap] || Compass;
            return (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative rounded-xl bg-card-dark border border-white/10 p-5 space-y-4 hover:border-accent-bright/60 transition-all shadow-lg flex flex-col justify-between"
              >
                {/* Connector Arrow (Desktop) */}
                {idx < careerJourneyNodes.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-accent-bright/40 group-hover:text-accent-bright transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-accent-bright bg-accent-blue/20 border border-accent-blue/40 px-2 py-0.5 rounded">
                      STAGE {node.step}
                    </span>
                    <IconComponent className="w-5 h-5 text-accent-bright group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="font-display text-xl text-text-primary tracking-wider group-hover:text-accent-bright transition-colors">
                    {node.title}
                  </h3>

                  <p className="text-text-secondary font-sans text-xs leading-relaxed">
                    {node.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-1.5">
                  <p className="font-mono text-[9px] text-text-muted uppercase tracking-wider">
                    OUTPUT ARTIFACTS
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {node.deliverables.map((del, dIdx) => (
                      <span
                        key={dIdx}
                        className="px-1.5 py-0.5 rounded bg-bio-dark border border-white/5 font-mono text-[9px] text-text-secondary"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
