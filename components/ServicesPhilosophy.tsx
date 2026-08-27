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
    <section id="services" className="py-28 relative border-b border-graphite/40 z-10 bg-obsidian/15 backdrop-blur-[1px]">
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
                <div className="flex items-center justify-between border-b border-graphite pb-3">
                  <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                    // TOOLKIT SNAPSHOT
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  {toolkitList.map((tool, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded bg-bio-dark border border-graphite text-symbiote-white hover:text-venom-cyan hover:border-venom-cyan/60 transition-colors"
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
              <div className="flex items-center justify-between border-b border-graphite pb-4">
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

        {/* SECTION 2: 02 // APPROACH (Matching Reference media_1787585083895.jpg) */}
        <div className="space-y-10">
          
          {/* Section Header */}
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>02 // APPROACH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Title */}
            <div className="lg:col-span-3 space-y-2">
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                HOW I BRIDGE<br />
                BUSINESS &<br />
                TECHNOLOGY
              </h2>
            </div>

            {/* Center Horizontal Process Pipeline (6 Cols) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {processSteps.map((step, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-card-dark/90 border border-graphite hover:border-venom-cyan/70 transition-all space-y-2">
                  <div className="font-mono text-xs text-venom-cyan font-bold">
                    {step.step}
                  </div>
                  <h4 className="font-display text-sm text-symbiote-white font-bold leading-tight">
                    {step.title}
                  </h4>
                  <p className="font-sans text-[10px] text-text-secondary leading-normal">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Far Right ANALYSIS METHODS HUD Panel (3 Cols) */}
            <div className="lg:col-span-3 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-graphite pb-3">
                <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                  // ANALYSIS METHODS
                </span>
              </div>

              <ul className="space-y-2.5 font-mono text-xs">
                {analysisMethods.map((method, mIdx) => (
                  <li key={mIdx} className="flex items-center gap-2 text-symbiote-white hover:text-venom-cyan transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan" />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
