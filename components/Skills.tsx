"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolioData";
import ToolsPlatforms from "./ToolsPlatforms";
import {
  Network,
  Database,
  Cloud,
  Sparkles,
  Layers,
} from "lucide-react";

const iconMap = {
  Network,
  Database,
  Cloud,
  Sparkles,
  Layers,
};

export default function Skills() {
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
            Practical technical understanding across APIs, data workflows, cloud deployment operations, AI workflows, and digital platforms to collaborate effectively with engineering and QA teams.
          </p>
        </div>

        {/* 5 Capability Cards: 3 on first row + 2 balanced on second row on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
          {skillCategories.map((item, idx) => {
            const IconComp =
              iconMap[item.icon as keyof typeof iconMap] || Network;
            const colSpanClass =
              idx < 3
                ? "md:col-span-1 lg:col-span-2"
                : idx === 4
                ? "md:col-span-2 lg:col-span-3"
                : "md:col-span-1 lg:col-span-3";

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`${colSpanClass} rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 sm:p-7 space-y-5 hover:border-venom-cyan/70 hover:shadow-[0_10px_28px_rgba(0,168,214,0.14)] transition-all duration-300 shadow-xl group flex flex-col justify-between h-full`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 group-hover:border-venom-cyan flex items-center justify-center text-venom-cyan shrink-0 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-venom-cyan tracking-widest">
                      {item.number}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] text-symbiote-white font-bold tracking-wide leading-tight group-hover:text-venom-cyan transition-colors">
                      {item.category}
                    </h3>
                    <p className="font-sans text-sm text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-graphite/70 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-obsidian border border-graphite group-hover:border-venom-cyan/30 font-mono text-[11px] text-symbiote-white/95 inline-flex items-center gap-1.5 max-w-full break-words transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Tools & Workspace Platforms Showcase */}
        <ToolsPlatforms />
      </div>
    </section>
  );
}
