"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skillCategories, personalInfo } from "@/data/portfolioData";
import {
  CheckCircle2,
  Network,
  Database,
  Cloud,
  Sparkles,
  Layers,
  Wrench,
} from "lucide-react";

const categoryIcons = [Network, Database, Cloud, Sparkles, Layers];

export default function Skills() {
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);

  const selectedCategory = skillCategories[selectedNodeIdx] || skillCategories[0];
  const ActiveCategoryIcon =
    categoryIcons[selectedNodeIdx % categoryIcons.length] || Network;

  return (
    <section
      id="skills"
      className="py-20 md:py-28 relative z-10 bg-obsidian/75 md:bg-obsidian/70 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>06 // TECHNICAL FLUENCY</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              TECHNICAL FLUENCY &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                PLATFORMS
              </span>
            </h2>
          </div>
          <p className="font-sans text-sm text-text-secondary max-w-md leading-relaxed">
            Practical technical understanding across APIs, data workflows, cloud deployment environments, AI workflows, and digital platforms to collaborate effectively with engineering and QA teams.
          </p>
        </div>

        {/* ECOSYSTEM VISUAL MAP CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Central Interactive Node Web (Left 6 Cols) */}
          <div className="lg:col-span-6 relative rounded-3xl bg-card-dark/95 border border-graphite p-5 sm:p-8 flex flex-col items-center justify-between gap-5 md:min-h-[450px] overflow-hidden shadow-2xl">
            {/* Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-radial from-deep-blue/25 via-transparent to-transparent pointer-events-none" />

            {/* Symbiote SVG Neural Connections (5 Nodes) */}
            <svg
              viewBox="0 0 500 440"
              preserveAspectRatio="none"
              className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g stroke="rgba(0, 168, 214, 0.45)" strokeWidth="1.5" fill="none">
                <path d="M250,195 Q160,100 110,60" strokeDasharray="4 4" />
                <path d="M250,195 Q340,100 390,60" strokeDasharray="4 4" />
                <path d="M250,195 Q160,260 110,305" strokeDasharray="4 4" />
                <path d="M250,195 Q340,260 390,305" strokeDasharray="4 4" />
                <path d="M250,195 L250,395" strokeDasharray="4 4" />
              </g>
            </svg>

            {/* Top 2 Technical Fluency Groups */}
            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {skillCategories.slice(0, 2).map((cat, idx) => {
                const isSelected = selectedNodeIdx === idx;
                const CatIcon = categoryIcons[idx] || Network;
                return (
                  <button
                    key={cat.category}
                    type="button"
                    onClick={() => setSelectedNodeIdx(idx)}
                    data-cursor="NODE"
                    className={`w-full p-3.5 rounded-2xl font-mono text-xs font-bold tracking-wider transition-all border shadow-xl flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                      isSelected
                        ? "bg-bio-dark border-venom-cyan text-symbiote-white shadow-[0_0_20px_rgba(0,168,214,0.35)]"
                        : "bg-obsidian/90 border-graphite text-text-secondary hover:border-venom-cyan/60 hover:text-symbiote-white"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-obsidian border-venom-cyan text-venom-cyan"
                          : "bg-bio-dark border-graphite text-text-muted"
                      }`}
                    >
                      <CatIcon className="w-4 h-4" />
                    </div>
                    <span className="leading-snug">{cat.category}</span>
                  </button>
                );
              })}
            </div>

            {/* CENTRAL NODE: SAI */}
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-deep-blue via-electric-blue to-venom-cyan flex flex-col items-center justify-center text-symbiote-white shadow-[0_0_35px_rgba(0,168,214,0.45)] border-2 border-symbiote-white shrink-0"
            >
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider">
                SAI
              </span>
              <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-symbiote-white">
                TECH FLUENCY
              </span>
            </motion.div>

            {/* Bottom 3 Technical Fluency Groups */}
            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {skillCategories.slice(2).map((cat, offsetIdx) => {
                const idx = offsetIdx + 2;
                const isSelected = selectedNodeIdx === idx;
                const CatIcon = categoryIcons[idx] || Cloud;
                const isFifth = idx === 4;
                return (
                  <button
                    key={cat.category}
                    type="button"
                    onClick={() => setSelectedNodeIdx(idx)}
                    data-cursor="NODE"
                    className={`w-full p-3.5 rounded-2xl font-mono text-xs font-bold tracking-wider transition-all border shadow-xl flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                      isFifth ? "sm:col-span-2" : ""
                    } ${
                      isSelected
                        ? "bg-bio-dark border-venom-cyan text-symbiote-white shadow-[0_0_20px_rgba(0,168,214,0.35)]"
                        : "bg-obsidian/90 border-graphite text-text-secondary hover:border-venom-cyan/60 hover:text-symbiote-white"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-obsidian border-venom-cyan text-venom-cyan"
                          : "bg-bio-dark border-graphite text-text-muted"
                      }`}
                    >
                      <CatIcon className="w-4 h-4" />
                    </div>
                    <span className="leading-snug">{cat.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped Competency Breakdown Panel (Right 6 Cols) */}
          <motion.div
            key={selectedCategory.category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-6 rounded-3xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-8 space-y-6 shadow-2xl flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4 border-b border-graphite/70 pb-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase block">
                  FLUENCY AREA // 0{selectedNodeIdx + 1}
                </span>
                <h3 className="font-display text-3xl text-symbiote-white tracking-wide uppercase">
                  {selectedCategory.category}
                </h3>
                <p className="font-sans text-sm text-text-secondary leading-relaxed">
                  {selectedCategory.description}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-obsidian border border-venom-cyan/60 flex items-center justify-center text-venom-cyan shrink-0">
                <ActiveCategoryIcon className="w-5 h-5" />
              </div>
            </div>

            {/* Clean Competency Cards (No proficiency percentages or bars) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {selectedCategory.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl bg-obsidian border border-graphite space-y-2.5 hover:border-venom-cyan/50 transition-colors"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-venom-cyan shrink-0 mt-0.5" />
                    <span className="font-sans text-sm text-symbiote-white font-semibold leading-snug">
                      {skill.name}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pl-6">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-bio-dark border border-graphite font-mono text-[11px] text-venom-cyan"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Verified Delivery & Collaboration Tools Bar */}
        <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-venom-cyan uppercase tracking-widest">
                // TOOLS &amp; WORKSPACE PLATFORMS
              </div>
              <div className="font-sans text-xs text-text-secondary">
                Day-to-day requirement tracking, delivery coordination, and stakeholder alignment
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {personalInfo.approvedTools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 rounded-lg bg-bio-dark border border-graphite text-symbiote-white hover:border-venom-cyan/60 hover:text-venom-cyan transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
