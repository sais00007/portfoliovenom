"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { expertiseData } from "@/data/portfolioData";
import { FileText, Kanban, Layout, Cpu, Sparkles, CheckCircle2, ChevronRight } from "lucide-react";

const iconMap = {
  FileText: FileText,
  Kanban: Kanban,
  Layout: Layout,
  Cpu: Cpu,
  Sparkles: Sparkles,
  CheckCircle2: CheckCircle2,
};

export default function Expertise() {
  const [activeId, setActiveId] = useState<string>("ba");

  const dominantItem = expertiseData.find((item) => item.id === activeId) || expertiseData[0];
  const secondaryItems = expertiseData.filter((item) => item.id !== activeId);

  return (
    <section id="expertise" className="py-28 relative border-b border-white/10 bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-bio-dark border border-white/15 text-accent-bright font-mono text-xs tracking-widest uppercase">
              <span>02 // CAPABILITIES</span>
            </div>
            <h2 className="font-display text-6xl sm:text-7xl md:text-8xl text-white tracking-wide uppercase font-extrabold">
              WHAT I DO.
            </h2>
          </div>
          <p className="font-mono text-xs text-text-secondary max-w-md leading-relaxed uppercase tracking-wider">
            Select a capability domain to inspect functional deliverables and operational methodology.
          </p>
        </div>

        {/* Asymmetric Expertise Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Dominant Feature Card (Large Typography & Deep Details) */}
          <motion.div
            key={dominantItem.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl bg-card-dark border border-accent-bright/50 p-8 md:p-12 flex flex-col justify-between shadow-[0_10px_40px_rgba(0,0,0,0.9)] relative overflow-hidden group"
          >
            {/* Ambient Symbiote Background Glow */}
            <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-accent-blue/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-bright via-accent-blue to-accent-cyan" />

            <div className="space-y-8 relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-accent-bright tracking-widest bg-accent-blue/20 border border-accent-blue/40 px-3 py-1 rounded-full">
                  DOMINANT FOCUS // {dominantItem.number}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-bio-dark border border-accent-bright/50 flex items-center justify-center text-accent-bright shadow-[0_0_20px_rgba(57,169,255,0.3)]">
                  {(() => {
                    const IconComp = iconMap[dominantItem.icon as keyof typeof iconMap] || FileText;
                    return <IconComp className="w-7 h-7" />;
                  })()}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-wide uppercase font-bold leading-tight">
                  {dominantItem.title}
                </h3>
                <p className="font-mono text-sm text-accent-bright font-semibold tracking-wider">
                  {dominantItem.subtitle}
                </p>
              </div>

              <p className="text-text-secondary text-base md:text-lg leading-relaxed font-sans font-normal">
                {dominantItem.description}
              </p>
            </div>

            {/* Core Deliverables Matrix */}
            <div className="pt-8 border-t border-white/15 mt-8 relative z-10 space-y-4">
              <p className="font-mono text-xs text-text-muted uppercase tracking-widest font-bold">
                KEY FUNCTIONAL DELIVERABLES
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dominantItem.deliverables.map((del, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-3.5 rounded-xl bg-bio-dark border border-white/10 font-mono text-xs text-white font-medium flex items-center gap-2.5 shadow-md"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-bright" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Secondary Capability Selection Grid */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {secondaryItems.map((item) => {
              const IconComp = iconMap[item.icon as keyof typeof iconMap] || FileText;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  whileHover={{ x: 4 }}
                  data-cursor="SELECT"
                  className="w-full text-left p-6 rounded-2xl bg-card-dark/80 border border-white/10 hover:border-accent-bright/60 hover:bg-elevated-dark transition-all duration-300 flex items-center justify-between group shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-bio-dark border border-white/15 flex items-center justify-center text-text-secondary group-hover:text-accent-bright group-hover:border-accent-bright/50 transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-accent-bright font-bold tracking-wider">
                        {item.number}
                      </div>
                      <div className="font-display text-xl text-white group-hover:text-accent-bright transition-colors uppercase">
                        {item.title}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-accent-bright group-hover:translate-x-1 transition-transform" />
                </motion.button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
