"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, FileCheck, Sparkles } from "lucide-react";

const leadershipPrinciples = [
  {
    title: "OWNERSHIP",
    description: "Take initiative and deliver.",
  },
  {
    title: "STAKEHOLDER TRUST",
    description: "Build strong partnerships.",
  },
  {
    title: "IMPACT DRIVEN",
    description: "Create lasting value.",
  },
];

const systemNodes = [
  {
    icon: Zap,
    title: "PROCESS EXCELLENCE",
    description: "Standardize workflows and drive efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "GOVERNANCE & RISK",
    description: "Mitigate risks and ensure compliance.",
  },
  {
    icon: Sparkles,
    title: "AI ENABLED WORKFLOWS",
    description: "Automate tasks and augment decisions.",
  },
  {
    icon: FileCheck,
    title: "DATA DRIVEN INSIGHTS",
    description: "Turning data into insights that drive action.",
  },
];

export default function LeadershipAwards() {
  return (
    <section id="awards" className="py-28 relative border-b border-graphite/40 z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-28">
        
        {/* SECTION 1: 03 // LEADERSHIP THROUGH OWNERSHIP */}
        <div className="space-y-10">
          
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>03 // LEADERSHIP THROUGH OWNERSHIP</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Headline & Statement */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                LEADERSHIP<br />
                THROUGH<br />
                OWNERSHIP
              </h2>
              <p className="font-sans text-xs text-text-secondary leading-relaxed">
                I take ownership, drive clarity and empower teams to achieve more together.
              </p>
            </div>

            {/* 3 Leadership Principle HUD Nodes (8 Cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {leadershipPrinciples.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-2 hover:border-venom-cyan/80 transition-all shadow-xl"
                >
                  <h3 className="font-display text-xl text-symbiote-white font-bold tracking-wide uppercase">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

        {/* SECTION 2: 04 // PROCESS, GOVERNANCE & AI */}
        <div className="space-y-10">
          
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>04 // PROCESS, GOVERNANCE & AI</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Headline */}
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                PROCESS,<br />
                GOVERNANCE & AI
              </h2>
            </div>

            {/* 4 Connected System Nodes (8 Cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-4 gap-4">
              {systemNodes.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 space-y-3 hover:border-venom-cyan/80 transition-all shadow-xl group text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-obsidian border border-graphite mx-auto flex items-center justify-center text-venom-cyan group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <h3 className="font-display text-lg text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                      {item.title}
                    </h3>

                    <p className="font-sans text-[11px] text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
