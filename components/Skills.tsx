"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, personalInfo } from "@/data/portfolioData";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export default function Skills() {
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);

  const selectedCategory = skillCategories[selectedNodeIdx];

  return (
    <section id="skills" className="py-28 relative border-b border-graphite/40 z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>05 // TECHNICAL FLUENCY</span>
            </div>
            <h2 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              TECHNICAL<br />
              FLUENCY &<br />
              METHODOLOGY
            </h2>
          </div>
          <p className="font-mono text-xs text-text-secondary max-w-md uppercase tracking-wider leading-relaxed">
            Business professional with strong technical literacy, ability to communicate effectively with engineering teams, and AI-enabled analysis tools.
          </p>
        </div>

        {/* ECOSYSTEM VISUAL MAP CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-24">
          
          {/* Central Interactive Node Web (Left 7 Cols) */}
          <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl bg-card-dark/90 border border-graphite p-8 flex items-center justify-center overflow-hidden shadow-2xl">
            
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-radial from-deep-blue/30 via-transparent to-transparent pointer-events-none" />

            {/* Symbiote SVG Neural Connections */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g stroke="rgba(0, 168, 214, 0.4)" strokeWidth="1.5" fill="none">
                <path d="M250,210 Q120,100 80,80" strokeDasharray="4 4" />
                <path d="M250,210 Q380,100 420,80" strokeDasharray="4 4" />
                <path d="M250,210 Q100,210 60,210" strokeDasharray="4 4" />
                <path d="M250,210 Q400,210 440,210" strokeDasharray="4 4" />
                <path d="M250,210 Q120,320 80,340" strokeDasharray="4 4" />
                <path d="M250,210 Q380,320 420,340" strokeDasharray="4 4" />
              </g>
            </svg>

            {/* CENTRAL NODE: SAI */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-28 h-28 rounded-full bg-gradient-to-tr from-deep-blue via-electric-blue to-venom-cyan flex flex-col items-center justify-center text-symbiote-white shadow-[0_0_40px_rgba(0,168,214,0.6)] border-2 border-symbiote-white"
            >
              <span className="font-display text-3xl font-extrabold tracking-wider">SAI</span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-symbiote-white">HUB</span>
            </motion.div>

            {/* DOMAIN NODES CIRCLES */}
            <div className="absolute inset-0 z-10 p-6 flex flex-wrap items-center justify-between pointer-events-none">
              {skillCategories.map((cat, idx) => {
                const isSelected = selectedNodeIdx === idx;
                return (
                  <motion.button
                    key={cat.category}
                    onClick={() => setSelectedNodeIdx(idx)}
                    whileHover={{ scale: 1.1 }}
                    data-cursor="NODE"
                    className={`pointer-events-auto px-4 py-2.5 rounded-2xl font-mono text-xs font-bold tracking-wider transition-all border shadow-xl flex items-center gap-2 ${
                      isSelected
                        ? "bg-card-dark border-venom-cyan text-symbiote-white shadow-[0_0_25px_rgba(0,168,214,0.6)]"
                        : "bg-bio-dark border-graphite text-text-secondary hover:border-venom-cyan hover:text-symbiote-white"
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-venom-cyan animate-pulse" />
                    <span>{cat.category}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Node Skill Breakdown Panel (Right 5 Cols) */}
          <motion.div
            key={selectedCategory.category}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 rounded-3xl bg-card-dark/90 backdrop-blur-xl border border-graphite p-8 space-y-6 shadow-2xl"
          >
            <div className="space-y-2 border-b border-graphite pb-4">
              <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                DOMAIN ECOSYSTEM // 0{selectedNodeIdx + 1}
              </span>
              <h3 className="font-display text-3xl text-symbiote-white tracking-wide uppercase">
                {selectedCategory.category}
              </h3>
              <p className="font-sans text-xs text-text-secondary leading-relaxed">
                {selectedCategory.description}
              </p>
            </div>

            {/* Skill Items */}
            <div className="space-y-4">
              {selectedCategory.skills.map((skill, sIdx) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl bg-obsidian border border-graphite space-y-2 hover:border-venom-cyan/50 transition-colors"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-symbiote-white font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-venom-cyan" />
                      {skill.name}
                    </span>
                    <span className="text-venom-cyan font-bold">{skill.level}%</span>
                  </div>

                  {/* Level Progress Bar */}
                  <div className="h-1.5 w-full bg-bio-dark rounded-full overflow-hidden border border-graphite">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: sIdx * 0.08 }}
                      className="h-full bg-gradient-to-r from-electric-blue to-venom-cyan shadow-[0_0_10px_#00A8D6]"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skill.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-card-dark border border-graphite font-mono text-[9px] text-text-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* PERSONAL WORKING PRINCIPLES SECTION */}
        <div className="space-y-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>PERSONAL WORKING PRINCIPLES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-symbiote-white tracking-wide uppercase font-bold">
              HOW I APPROACH WORK & PROBLEM SOLVING
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalInfo.workingPrinciples.map((principle, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite space-y-3 hover:border-venom-cyan/80 transition-colors shadow-lg"
              >
                <div className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>0{idx + 1} // PRINCIPLE</span>
                </div>
                <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase">
                  {principle.title}
                </h3>
                <p className="font-sans text-xs text-text-secondary leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
