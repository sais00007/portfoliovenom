"use client";

import { motion } from "framer-motion";
import { Zap, ShieldCheck, FileCheck, Sparkles, Award, Shield, CheckCircle2 } from "lucide-react";

const leadershipPrinciples = [
  {
    step: "01",
    title: "OWNERSHIP",
    description: "Take initiative and deliver.",
  },
  {
    step: "02",
    title: "STAKEHOLDER TRUST",
    description: "Build strong partnerships.",
  },
  {
    step: "03",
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
    <section id="awards" className="py-28 relative z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-28">
        
        {/* SECTION 1: 03 // LEADERSHIP THROUGH OWNERSHIP */}
        <div className="space-y-10">
          
          {/* Section Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
                <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
                <span>03 // LEADERSHIP THROUGH OWNERSHIP</span>
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                LEADERSHIP THROUGH<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                  OWNERSHIP
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
                I take ownership, drive clarity and empower cross-functional engineering and product teams to achieve more together.
              </p>
            </div>

            {/* Strategic Tag Badge */}
            <div className="px-5 py-3 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite flex items-center gap-3.5 shadow-xl self-start md:self-auto hover:border-venom-cyan/50 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan shadow-[0_0_10px_rgba(0,168,214,0.3)]">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-symbiote-white uppercase tracking-wider">
                  CORE PRINCIPLES
                </div>
                <div className="font-mono text-[10px] text-venom-cyan">
                  EXECUTION & DELIVERY
                </div>
              </div>
            </div>
          </div>

          {/* 3 Leadership Principle Cards Grid (Full Width 3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipPrinciples.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite p-6 sm:p-7 space-y-4 hover:border-venom-cyan/80 hover:shadow-[0_12px_35px_rgba(0,168,214,0.2)] hover:-translate-y-1.5 transition-all duration-300 shadow-xl group flex flex-col justify-between min-h-[170px]"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center font-mono text-xs font-bold text-venom-cyan shadow-[0_0_10px_rgba(0,168,214,0.25)] group-hover:border-venom-cyan group-hover:shadow-[0_0_15px_rgba(0,168,214,0.5)] transition-all">
                    {item.step}
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-venom-cyan/40 group-hover:text-venom-cyan transition-colors" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* SECTION 2: 04 // PROCESS, GOVERNANCE & AI */}
        <div className="space-y-10">
          
          {/* Section Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
                <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
                <span>04 // PROCESS, GOVERNANCE & AI</span>
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                PROCESS,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                  GOVERNANCE & AI
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
                Standardizing workflows, mitigating project risks, and augmenting business decisions through data-driven AI systems.
              </p>
            </div>

            {/* System Framework Tag Badge */}
            <div className="px-5 py-3 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite flex items-center gap-3.5 shadow-xl self-start md:self-auto hover:border-venom-cyan/50 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan shadow-[0_0_10px_rgba(0,168,214,0.3)]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-symbiote-white uppercase tracking-wider">
                  SYSTEM ECOSYSTEM
                </div>
                <div className="font-mono text-[10px] text-venom-cyan">
                  4 CONNECTED PILLARS
                </div>
              </div>
            </div>
          </div>

          {/* 4 Connected System Nodes Grid (Full Width 4 Columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {systemNodes.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite p-6 space-y-4 hover:border-venom-cyan/80 hover:shadow-[0_12px_35px_rgba(0,168,214,0.22)] hover:-translate-y-1.5 transition-all duration-300 shadow-xl group flex flex-col justify-between min-h-[195px]"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan shadow-[0_0_12px_rgba(0,168,214,0.3)] group-hover:scale-110 group-hover:border-venom-cyan group-hover:shadow-[0_0_18px_rgba(0,168,214,0.5)] transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-venom-cyan/70">
                      // 0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                      {item.title}
                    </h3>

                    <p className="font-sans text-xs text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
