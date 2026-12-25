"use client";

import { useState } from "react";
import { howIWorkStages, howIWorkAdaptiveNote } from "@/data/portfolioData";
import {
  Compass,
  FileText,
  Kanban,
  Code2,
  ShieldCheck,
  Info,
} from "lucide-react";

const stageIcons = [Compass, FileText, Kanban, Code2, ShieldCheck];

export default function HowIWork() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeStage = howIWorkStages[activeStageIdx] || howIWorkStages[0];
  const ActiveStageIcon =
    stageIcons[activeStageIdx % stageIcons.length] || Compass;

  return (
    <div id="approach" className="py-20 md:py-28 bg-obsidian/80 md:bg-obsidian/70 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>03 // HOW I WORK</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              FROM BUSINESS CHALLENGES TO{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                WORKING SOLUTIONS.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-4 sm:p-5 flex items-start gap-3 shadow-xl">
            <Info className="w-4 h-4 text-venom-cyan shrink-0 mt-0.5" />
            <p className="font-sans text-[13px] sm:text-sm text-symbiote-white/85 leading-relaxed">
              {howIWorkAdaptiveNote}
            </p>
          </div>
        </div>

        {/* Connected 5-Stage Lifecycle Visualization */}
        <div className="space-y-5 pt-2">
          {/* Desktop (lg+) Horizontal Connected Timeline & Tablet (md) Grid */}
          <div className="hidden md:block relative">
            <div className="hidden lg:block absolute top-[2.5rem] left-10 right-10 h-[2px] bg-gradient-to-r from-deep-blue via-venom-cyan/50 to-deep-blue/40 z-0 pointer-events-none" />

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 relative z-10">
              {howIWorkStages.map((stage, idx) => {
                const StageIcon = stageIcons[idx % stageIcons.length] || Compass;
                const isActive = activeStageIdx === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    className={`text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-4 min-h-[180px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                      isActive
                        ? "bg-bio-dark border-venom-cyan shadow-[0_10px_28px_rgba(0,168,214,0.2)] -translate-y-1"
                        : "bg-card-dark/90 border-graphite opacity-85 hover:opacity-100 hover:border-venom-cyan/50"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div
                        className={`w-8 h-8 rounded-xl border flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-obsidian border-venom-cyan text-venom-cyan shadow-[0_0_12px_rgba(0,168,214,0.45)]"
                            : "bg-obsidian border-graphite text-text-secondary"
                        }`}
                      >
                        {stage.step}
                      </div>
                      <StageIcon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? "text-venom-cyan" : "text-text-muted"
                        }`}
                      />
                    </div>

                    <div className="space-y-1.5 flex-1 flex flex-col justify-end">
                      <h3
                        className={`font-display text-xl sm:text-2xl font-bold tracking-wide uppercase leading-tight ${
                          isActive ? "text-venom-cyan" : "text-symbiote-white"
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="font-sans text-[13px] text-text-secondary leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile (< md) Vertical Connected Timeline */}
          <div className="md:hidden relative pl-6 border-l-2 border-venom-cyan/35 space-y-4">
            {howIWorkStages.map((stage, idx) => {
              const StageIcon = stageIcons[idx % stageIcons.length] || Compass;
              const isActive = activeStageIdx === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`relative w-full text-left rounded-2xl border p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                    isActive
                      ? "bg-bio-dark border-venom-cyan shadow-[0_8px_24px_rgba(0,168,214,0.18)]"
                      : "bg-card-dark/90 border-graphite"
                  }`}
                >
                  <span
                    className={`absolute -left-[31px] top-5 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                      isActive
                        ? "bg-venom-cyan border-symbiote-white shadow-[0_0_8px_#00A8D6]"
                        : "bg-obsidian border-venom-cyan/60"
                    }`}
                  />
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-venom-cyan">
                        {stage.step}
                      </span>
                      <h3 className="font-display text-xl font-bold text-symbiote-white uppercase tracking-wide">
                        {stage.title}
                      </h3>
                    </div>
                    <StageIcon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? "text-venom-cyan" : "text-text-muted"
                      }`}
                    />
                  </div>
                  <p className="font-sans text-[13px] text-text-secondary leading-relaxed mt-1.5">
                    {stage.description}
                  </p>
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-graphite/70 space-y-3">
                      <p className="font-sans text-[13px] text-symbiote-white/90 leading-relaxed">
                        {stage.detail}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {stage.activities.map((act) => (
                          <span
                            key={act}
                            className="px-3 py-1.5 rounded-lg bg-obsidian border border-graphite font-mono text-[11px] text-symbiote-white inline-flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0" />
                            <span>{act}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Expanded Detail Panel (Desktop & Tablet) */}
          <div className="hidden md:block rounded-2xl bg-card-dark/95 border border-venom-cyan/40 p-7 lg:p-9 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-start">
              {/* Left Column: Stage Icon, Identifier & Description */}
              <div className="md:col-span-6 flex items-start gap-4 sm:gap-5">
                <div className="w-12 h-12 rounded-xl bg-obsidian border border-venom-cyan flex items-center justify-center text-venom-cyan shrink-0 mt-0.5 shadow-[0_0_15px_rgba(0,168,214,0.2)]">
                  <ActiveStageIcon className="w-5 h-5" />
                </div>
                <div className="space-y-2 min-w-0">
                  <div className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                    STAGE {activeStage.step} // {activeStage.title}
                  </div>
                  <p className="font-sans text-sm sm:text-[15px] text-symbiote-white/90 leading-relaxed max-w-xl">
                    {activeStage.detail}
                  </p>
                </div>
              </div>

              {/* Right Column: Spacious Activity Tags Grid */}
              <div className="md:col-span-6 md:border-l md:border-graphite/70 md:pl-8 lg:pl-10">
                <div className="flex flex-wrap gap-3">
                  {activeStage.activities.map((act) => (
                    <span
                      key={act}
                      className="px-4 py-2.5 rounded-xl bg-obsidian border border-graphite hover:border-venom-cyan/40 transition-colors font-mono text-xs text-symbiote-white inline-flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0" />
                      <span>{act}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
