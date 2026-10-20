"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Kanban,
  Layout,
  Cpu,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Rocket,
  Target,
  BarChart3
} from "lucide-react";

const toolkitList = [
  "Jira",
  "Confluence",
  "Miro",
  "Trello",
  "Excel",
  "Power BI",
  "SQL",
  "Python",
  "ChatGPT"
];

const analysisMethods = [
  "SWOT Analysis",
  "MoSCoW Analysis",
  "COW Analysis",
  "GAP Analysis"
];

const processSteps = [
  {
    step: "01",
    title: "DISCOVER",
    description: "Understand business & user needs.",
  },
  {
    step: "02",
    title: "ANALYZE",
    description: "Map risks & opportunities.",
  },
  {
    step: "03",
    title: "DESIGN",
    description: "Create optimal solutions.",
  },
  {
    step: "04",
    title: "BUILD",
    description: "Enable execution.",
  },
  {
    step: "05",
    title: "VALIDATE",
    description: "Ensure quality.",
  },
  {
    step: "06",
    title: "DELIVER",
    description: "Create real impact.",
  },
];

// Radial 6-Node Network matching reference media_1787813472307.png
const leftCapabilities = [
  {
    id: "cap-ba",
    title: "BUSINESS ANALYSIS",
    icon: FileText,
    category: "REQUIREMENTS & SRS",
    deliverables: ["SRS / FRD Specs", "User Stories & Criteria", "Gap Analysis Reports", "Process Flow Mapping"],
  },
  {
    id: "cap-pjm",
    title: "PROJECT MANAGEMENT",
    icon: Target,
    category: "AGILE EXECUTION & SCOPE",
    deliverables: ["Agile Sprint Boards", "Scope Controls", "Dependency Matrix", "Stakeholder Alignment"],
  },
  {
    id: "cap-tf",
    title: "TECHNOLOGY FLUENCY",
    icon: Cpu,
    category: "ARCHITECTURE & APIS",
    deliverables: ["REST API Specs", "Architecture Awareness", "Cloud & Microservices", "QA Defect Triage"],
  },
];

const rightCapabilities = [
  {
    id: "cap-pm",
    title: "PRODUCT MANAGEMENT",
    icon: Layout,
    category: "DISCOVERY & WIREFRAMING",
    deliverables: ["Product Flow Specs", "Low-Fi Wireframes", "Feature Prioritization", "User Value Mapping"],
  },
  {
    id: "cap-ai",
    title: "AI & DATA",
    icon: Sparkles,
    category: "AUTOMATION & INSIGHTS",
    deliverables: ["AI Prompt Specs", "Automated Spec Research", "ISO 42001 Controls", "Competitive AI Insights"],
  },
  {
    id: "cap-del",
    title: "DELIVERY",
    icon: Rocket,
    category: "RELEASE & QUALITY",
    deliverables: ["Release Management", "UAT Sign-offs", "Production Support", "Measurable Business ROI"],
  },
];

const allCapabilities = [...leftCapabilities, ...rightCapabilities];

export default function ServicesPhilosophy() {
  const [activeCapId, setActiveCapId] = useState("cap-ba");

  const selectedCap = allCapabilities.find((c) => c.id === activeCapId) || leftCapabilities[0];
  const IconComponent = selectedCap.icon;

  return (
    <section id="services" className="py-28 relative z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-28">
        
        {/* SECTION 1: RADIAL SKC HUB NODE VISUALIZATION (Matching Reference media_1787813472307.png) */}
        <div className="space-y-10">
          
          {/* Section Header */}
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>01 // CAPABILITIES & EXCELLENCE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Headline & Toolkit Snapshot (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                  BRIDGING BUSINESS,<br />
                  PRODUCT &<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                    TECHNOLOGY
                  </span>
                </h2>
                <p className="font-sans text-xs text-text-secondary leading-relaxed">
                  I connect business goals with technology execution to build solutions that create measurable impact and long-term value.
                </p>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors pt-2"
                >
                  <span>EXPLORE CAPABILITIES</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* TOOLKIT SNAPSHOT HUD Panel */}
              <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                    // TOOLKIT SNAPSHOT
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  {toolkitList.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded bg-bio-dark border border-graphite text-symbiote-white hover:text-venom-cyan hover:border-venom-cyan/70 hover:shadow-[0_0_10px_rgba(0,168,214,0.2)] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: RADIAL SKC TOPOLOGY NETWORK DIAGRAM (8 Cols) (Matching Reference media_1787813472307.png) */}
            <div className="lg:col-span-8 rounded-3xl bg-card-dark/95 border border-graphite p-6 sm:p-8 space-y-8 shadow-2xl relative overflow-hidden">
              
              {/* Top Diagram Label */}
              <div className="flex items-center justify-between pb-4">
                <span className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                  // SKC SYSTEM TOPOLOGY MAP
                </span>
                <span className="font-mono text-[10px] text-text-muted uppercase">
                  INTERACTIVE NODE NETWORK
                </span>
              </div>

              {/* 3-Column Radial Layout Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
                
                {/* Left 3 Satellite Nodes (4 Cols) */}
                <div className="md:col-span-4 space-y-4">
                  {leftCapabilities.map((cap) => {
                    const CapIcon = cap.icon;
                    const isActive = activeCapId === cap.id;
                    return (
                      <motion.button
                        key={cap.id}
                        onClick={() => setActiveCapId(cap.id)}
                        onMouseEnter={() => setActiveCapId(cap.id)}
                        whileHover={{ scale: 1.03 }}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                          isActive
                            ? "bg-bio-dark border-venom-cyan shadow-[0_0_25px_rgba(0,217,255,0.4)] scale-102"
                            : "bg-obsidian/90 border-graphite text-text-secondary hover:border-venom-cyan/70 hover:bg-bio-dark/70"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                          isActive ? "bg-obsidian border-venom-cyan text-venom-cyan shadow-[0_0_12px_rgba(0,217,255,0.5)]" : "bg-bio-dark border-graphite text-symbiote-white"
                        }`}>
                          <CapIcon className="w-5 h-5" />
                        </div>
                        <span className={`font-mono text-xs font-bold tracking-wider uppercase leading-tight ${
                          isActive ? "text-venom-cyan" : "text-symbiote-white"
                        }`}>
                          {cap.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Center SKC Glowing Hub Node (4 Cols) */}
                <div className="md:col-span-4 flex flex-col items-center justify-center my-4 md:my-0 relative">
                  
                  {/* Outer Pulsing Glow */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-obsidian via-bio-dark to-deep-blue flex flex-col items-center justify-center text-symbiote-white shadow-[0_0_45px_rgba(0,217,255,0.65)] border-2 border-venom-cyan relative z-10 cursor-pointer"
                  >
                    <span className="font-display text-4xl sm:text-5xl font-bold tracking-wider text-venom-cyan drop-shadow-[0_0_15px_rgba(0,217,255,0.8)]">SKC</span>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-symbiote-white pt-1">CORE HUB</span>
                  </motion.div>

                  {/* Radiating Beam Connection Subtext */}
                  <span className="font-mono text-[9px] text-text-muted font-bold uppercase tracking-widest pt-3">
                    CONNECTED CAPABILITIES
                  </span>
                </div>

                {/* Right 3 Satellite Nodes (4 Cols) */}
                <div className="md:col-span-4 space-y-4">
                  {rightCapabilities.map((cap) => {
                    const CapIcon = cap.icon;
                    const isActive = activeCapId === cap.id;
                    return (
                      <motion.button
                        key={cap.id}
                        onClick={() => setActiveCapId(cap.id)}
                        onMouseEnter={() => setActiveCapId(cap.id)}
                        whileHover={{ scale: 1.03 }}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                          isActive
                            ? "bg-bio-dark border-venom-cyan shadow-[0_0_25px_rgba(0,217,255,0.4)] scale-102"
                            : "bg-obsidian/90 border-graphite text-text-secondary hover:border-venom-cyan/70 hover:bg-bio-dark/70"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                          isActive ? "bg-obsidian border-venom-cyan text-venom-cyan shadow-[0_0_12px_rgba(0,217,255,0.5)]" : "bg-bio-dark border-graphite text-symbiote-white"
                        }`}>
                          <CapIcon className="w-5 h-5" />
                        </div>
                        <span className={`font-mono text-xs font-bold tracking-wider uppercase leading-tight ${
                          isActive ? "text-venom-cyan" : "text-symbiote-white"
                        }`}>
                          {cap.title}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

              </div>

              {/* ACTIVE CAPABILITY DELIVERABLES HUD BANNER */}
              <motion.div
                key={selectedCap.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-bio-dark border border-venom-cyan/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan flex items-center justify-center text-venom-cyan shrink-0 shadow-[0_0_12px_rgba(0,217,255,0.4)]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-venom-cyan font-bold uppercase tracking-widest">
                      ACTIVE NODE // {selectedCap.category}
                    </span>
                    <h4 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase">
                      {selectedCap.title}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedCap.deliverables.map((item, dIdx) => (
                    <span
                      key={dIdx}
                      className="px-3 py-1 rounded-lg bg-obsidian border border-graphite font-mono text-[10px] text-symbiote-white flex items-center gap-1.5 hover:border-venom-cyan transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-venom-cyan" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </motion.div>

            </div>

          </div>

        </div>

        {/* SECTION 2: 02 // APPROACH (HOW I BRIDGE BUSINESS & TECHNOLOGY) */}
        <div className="space-y-10">
          
          {/* Section Header & Analysis Methods Integrated Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            
            {/* Left Headline Area (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
                <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
                <span>02 // APPROACH</span>
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                HOW I BRIDGE<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                  BUSINESS & TECHNOLOGY
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl leading-relaxed pt-1">
                A structured, end-to-end delivery framework turning strategic discovery into scalable solutions and measurable business impact.
              </p>
            </div>

            {/* Right Integrated Analysis Methods HUD Panel (5 Cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-card-dark/85 backdrop-blur-xl border border-graphite p-5 space-y-3.5 shadow-xl hover:border-venom-cyan/50 transition-all duration-300">
              <div className="flex items-center justify-between border-b border-graphite/60 pb-2.5">
                <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                  // ANALYSIS METHODS
                </span>
                <span className="font-mono text-[10px] text-text-muted uppercase">
                  STRATEGIC TOOLKIT
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                {analysisMethods.map((method, mIdx) => (
                  <div
                    key={mIdx}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-bio-dark/70 border border-graphite/60 text-symbiote-white hover:text-venom-cyan hover:border-venom-cyan/60 hover:bg-deep-blue/20 transition-all duration-200 cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 shadow-[0_0_6px_#00A8D6]" />
                    <span className="truncate font-semibold">{method}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Connected 6-Stage Process Workflow Pipeline (Full 12 Cols) */}
          <div className="relative pt-2">
            
            {/* Subtle Horizontal Sequence Track (Desktop visible) */}
            <div className="hidden lg:block absolute top-[2.4rem] left-8 right-8 h-[2px] bg-gradient-to-r from-deep-blue via-venom-cyan/50 to-deep-blue/40 z-0 pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
              {processSteps.map((step, idx) => {
                const isLast = idx === processSteps.length - 1;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite hover:border-venom-cyan/80 hover:shadow-[0_12px_30px_rgba(0,168,214,0.2)] hover:-translate-y-1.5 transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between space-y-4 group min-h-[175px]"
                  >
                    {/* Top Row: Number Badge & Sequence Flow Indicator */}
                    <div className="flex items-center justify-between relative z-10">
                      <div className="w-8 h-8 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center font-mono text-xs font-bold text-venom-cyan shadow-[0_0_10px_rgba(0,168,214,0.3)] group-hover:border-venom-cyan group-hover:shadow-[0_0_15px_rgba(0,168,214,0.5)] transition-all">
                        {step.step}
                      </div>

                      {!isLast && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-venom-cyan/40 group-hover:text-venom-cyan group-hover:translate-x-0.5 transition-all" />
                      )}
                    </div>

                    {/* Stage Details */}
                    <div className="space-y-1.5 flex-1 flex flex-col justify-end">
                      <h4 className="font-display text-lg text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                        {step.title}
                      </h4>
                      <p className="font-sans text-xs text-text-secondary leading-relaxed">
                        {step.description}
                      </p>
                    </div>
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
