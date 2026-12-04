"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Layout,
  Cpu,
  ArrowRight,
  Compass,
  Search,
  Layers,
  Code2,
  ShieldCheck,
  Rocket,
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
  "ChatGPT",
];

const analysisMethods = [
  {
    name: "SWOT Analysis",
    stageTag: "01–02 // DISCOVERY & RISK",
    note: "Evaluate strengths, gaps, and delivery risks early.",
    relatedStages: ["01", "02"],
  },
  {
    name: "MoSCoW Analysis",
    stageTag: "02–03 // PRIORITIZATION",
    note: "Align Must/Should/Could scope with release deadlines.",
    relatedStages: ["02", "03"],
  },
  {
    name: "COW Analysis",
    stageTag: "02–04 // OPERATIONAL FLOW",
    note: "Clarify current-to-target workflows across teams.",
    relatedStages: ["02", "04"],
  },
  {
    name: "GAP Analysis",
    stageTag: "01–05 // FEASIBILITY & QA",
    note: "Bridge current capabilities with target requirements.",
    relatedStages: ["01", "05", "06"],
  },
];

const processSteps = [
  {
    step: "01",
    title: "DISCOVER",
    icon: Compass,
    description: "Understand business & user needs.",
    detail:
      "Lead stakeholder discovery workshops, uncover core operational constraints, and frame the real business problem before scoping solutions.",
    focus: "Stakeholder Interviews • Problem Framing",
  },
  {
    step: "02",
    title: "ANALYZE",
    icon: Search,
    description: "Map risks & opportunities.",
    detail:
      "Break down business rules, assess feasibility using SWOT/GAP/MoSCoW lenses, and convert ambiguity into clear functional requirements.",
    focus: "SRS / FRD Specs • Gap & Risk Mapping",
  },
  {
    step: "03",
    title: "DESIGN",
    icon: Layers,
    description: "Create optimal solutions.",
    detail:
      "Collaborate with UI/UX designers and tech leads to define user flows, BPMN process maps, low-fi wireframes, and API boundaries.",
    focus: "BPMN Flows • Wireframe & UX Alignment",
  },
  {
    step: "04",
    title: "BUILD",
    icon: Code2,
    description: "Enable execution.",
    detail:
      "Translate specifications into backlog user stories, manage sprint dependencies, resolve clarifications daily, and coordinate cross-functional execution.",
    focus: "Agile Sprints • Dependency Tracking",
  },
  {
    step: "05",
    title: "VALIDATE",
    icon: ShieldCheck,
    description: "Ensure quality.",
    detail:
      "Design UAT test scenarios, verify acceptance criteria against original business objectives, and triage defects cleanly before release.",
    focus: "UAT Sign-Off • Defect Triage",
  },
  {
    step: "06",
    title: "DELIVER",
    icon: Rocket,
    description: "Create real impact.",
    detail:
      "Coordinate go-live readiness, manage client feedback cycles, support production rollout, and sustain continuous product improvements.",
    focus: "Release Readiness • Production Support",
  },
];

// Three Core Disciplines Connecting at the SKC Core Identity
const positioningDisciplines = [
  {
    id: "disc-business",
    title: "BUSINESS",
    subtitle: "REQUIREMENTS & ALIGNMENT",
    icon: FileText,
    summary:
      "Translating complex business goals and stakeholder discussions into structured, testable requirements.",
    pillars: [
      "Business Analysis",
      "Requirements Engineering",
      "Process Analysis",
      "Stakeholder Understanding",
    ],
    deliverables: [
      "SRS / FRD Specs",
      "User Stories & Criteria",
      "Gap Analysis Reports",
      "Process Flow Mapping",
    ],
  },
  {
    id: "disc-product",
    title: "PRODUCT",
    subtitle: "DISCOVERY & PRIORITIZATION",
    icon: Layout,
    summary:
      "Connecting user needs with functional clarity, scope prioritization, and cross-team product coordination.",
    pillars: [
      "Product Discovery",
      "Functional Definition",
      "Feature Prioritisation",
      "Product Coordination",
    ],
    deliverables: [
      "Product Flow Specs",
      "Low-Fi Wireframes",
      "Feature Prioritization",
      "User Value Mapping",
    ],
  },
  {
    id: "disc-technology",
    title: "TECHNOLOGY",
    subtitle: "SYSTEMS, DELIVERY & AI",
    icon: Cpu,
    summary:
      "Collaborating fluently with engineering squads on system workflows, API integrations, UAT, and AI automation.",
    pillars: [
      "Technical Understanding",
      "API & System Integration",
      "Technical Coordination",
      "AI & Automation",
    ],
    deliverables: [
      "REST API Specs",
      "UAT & Release Readiness",
      "AI Prompt Workflows",
      "ISO 42001 Controls",
    ],
  },
];

export default function ServicesPhilosophy() {
  const [activeDisciplineId, setActiveDisciplineId] = useState("disc-business");
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const selectedDiscipline =
    positioningDisciplines.find((d) => d.id === activeDisciplineId) ||
    positioningDisciplines[0];
  const DisciplineIcon = selectedDiscipline.icon;
  const activeStage = processSteps[activeStageIdx];
  const ActiveStageIcon = activeStage.icon;

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-20 sm:scroll-mt-24"
    >
      {/* SUBSECTION 1: INTRODUCTION & CAPABILITIES (Moderate background contrast) */}
      <div className="py-16 md:py-24 lg:py-28 bg-obsidian/45 md:bg-obsidian/35">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
          {/* Section Header */}
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>01 // CAPABILITIES &amp; EXCELLENCE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Headline & Toolkit Snapshot (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-4">
                <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                  BRIDGING BUSINESS,<br />
                  PRODUCT &amp;<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                    TECHNOLOGY
                  </span>
                </h2>
                <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                  I connect business goals with technology execution to build solutions that create measurable impact and long-term value.
                </p>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors pt-1"
                >
                  <span>EXPLORE CASE STUDIES</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* TOOLKIT SNAPSHOT HUD Panel */}
              <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-4 sm:p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-graphite/70 pb-2.5">
                  <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                    // TOOLKIT SNAPSHOT
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                  {toolkitList.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded bg-bio-dark border border-graphite text-symbiote-white hover:text-venom-cyan hover:border-venom-cyan/60 transition-colors cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: SKC BUSINESS / PRODUCT / TECHNOLOGY POSITIONING MAP (8 Cols) */}
            <div className="lg:col-span-8 rounded-3xl bg-card-dark/95 border border-graphite p-4 sm:p-6 md:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              {/* Top Diagram Label */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-graphite/60">
                <span className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                  // SKC CORE POSITIONING MODEL
                </span>
                <span className="font-mono text-[10px] text-text-muted uppercase">
                  SELECT A DISCIPLINE TO INSPECT
                </span>
              </div>

              {/* Central SKC Hub + Connecting Triangle Visual */}
              <div className="flex flex-col items-center justify-center py-2 relative">
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-obsidian via-bio-dark to-deep-blue flex flex-col items-center justify-center text-symbiote-white shadow-[0_0_35px_rgba(0,168,214,0.45)] border-2 border-venom-cyan relative z-10"
                >
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-wider text-venom-cyan">
                    SKC
                  </span>
                  <span className="font-mono text-[8px] font-bold uppercase tracking-widest text-symbiote-white pt-0.5">
                    INTEGRATOR
                  </span>
                </motion.div>

                {/* Subtle Connector Line */}
                <div className="hidden md:block w-3/4 h-px bg-gradient-to-r from-transparent via-venom-cyan/50 to-transparent mt-5" />
              </div>

              {/* Three Clearly Distinguishable Discipline Groups: BUSINESS | PRODUCT | TECHNOLOGY */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {positioningDisciplines.map((disc) => {
                  const DiscIcon = disc.icon;
                  const isActive = activeDisciplineId === disc.id;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      onClick={() => setActiveDisciplineId(disc.id)}
                      onMouseEnter={() => setActiveDisciplineId(disc.id)}
                      className={`text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                        isActive
                          ? "bg-bio-dark border-venom-cyan shadow-[0_8px_28px_rgba(0,168,214,0.22)]"
                          : "bg-obsidian/90 border-graphite hover:border-venom-cyan/60 hover:bg-bio-dark/60"
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? "bg-obsidian border-venom-cyan text-venom-cyan"
                                : "bg-bio-dark border-graphite text-symbiote-white"
                            }`}
                          >
                            <DiscIcon className="w-4 h-4" />
                          </div>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isActive ? "bg-venom-cyan shadow-[0_0_8px_#00A8D6]" : "bg-graphite"
                            }`}
                          />
                        </div>

                        <div>
                          <h3
                            className={`font-display text-2xl font-bold tracking-wide uppercase ${
                              isActive ? "text-venom-cyan" : "text-symbiote-white"
                            }`}
                          >
                            {disc.title}
                          </h3>
                          <p className="font-mono text-[9px] text-text-muted uppercase tracking-widest">
                            {disc.subtitle}
                          </p>
                        </div>
                      </div>

                      <ul className="space-y-1.5 border-t border-graphite/70 pt-3 font-sans text-xs text-text-secondary">
                        {disc.pillars.map((pillar) => (
                          <li key={pillar} className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-venom-cyan shrink-0" />
                            <span className={isActive ? "text-symbiote-white" : "text-text-secondary"}>
                              {pillar}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              {/* ACTIVE DISCIPLINE DETAIL BANNER */}
              <motion.div
                key={selectedDiscipline.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl bg-bio-dark border border-venom-cyan/45 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan flex items-center justify-center text-venom-cyan shrink-0">
                    <DisciplineIcon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-mono text-[9px] text-venom-cyan font-bold uppercase tracking-widest block">
                      ACTIVE DISCIPLINE // {selectedDiscipline.subtitle}
                    </span>
                    <p className="font-sans text-xs text-text-secondary leading-relaxed max-w-md">
                      {selectedDiscipline.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedDiscipline.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-obsidian border border-graphite font-mono text-[10px] text-symbiote-white flex items-center gap-1.5"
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
      </div>

      {/* SUBSECTION 2: 02 // APPROACH (Darker background treatment for process readability) */}
      <div className="py-16 md:py-24 lg:py-28 bg-obsidian/65 md:bg-obsidian/55 border-t border-graphite/40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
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
                  BUSINESS &amp; TECHNOLOGY
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl leading-relaxed pt-1">
                A structured, six-stage delivery framework turning strategic discovery into scalable solutions and measurable business impact.
              </p>
            </div>

            {/* Right Integrated Analysis Methods HUD Panel (5 Cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite p-4 sm:p-5 space-y-3 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-graphite/60 pb-2.5">
                <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                  // ANALYSIS METHODS
                </span>
                <span className="font-mono text-[10px] text-text-muted uppercase">
                  SUPPORTS STAGES 01–06
                </span>
              </div>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:gap-2.5 font-mono text-[11px] sm:text-xs">
                {analysisMethods.map((method) => {
                  const isRelevant = method.relatedStages.includes(activeStage.step);
                  return (
                    <div
                      key={method.name}
                      className={`p-2.5 rounded-xl border transition-all duration-200 space-y-1 ${
                        isRelevant
                          ? "bg-deep-blue/30 border-venom-cyan/60 text-symbiote-white"
                          : "bg-bio-dark/70 border-graphite/60 text-text-secondary"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isRelevant
                              ? "bg-venom-cyan shadow-[0_0_6px_#00A8D6]"
                              : "bg-text-muted"
                          }`}
                        />
                        <span className="font-semibold leading-tight text-symbiote-white">
                          {method.name}
                        </span>
                      </div>
                      <p className="font-sans text-[10px] text-text-muted leading-snug pl-3.5">
                        {method.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Connected 6-Stage Process Methodology Visualization */}
          <div className="space-y-5 pt-2">
            {/* Desktop (lg+) Horizontal Connected Timeline & Tablet (md) Two-Row Grid */}
            <div className="hidden md:block relative">
              {/* Continuous horizontal track behind desktop badges */}
              <div className="hidden lg:block absolute top-[2.5rem] left-10 right-10 h-[2px] bg-gradient-to-r from-deep-blue via-venom-cyan/50 to-deep-blue/40 z-0 pointer-events-none" />

              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
                {processSteps.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isActive = activeStageIdx === idx;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      onMouseEnter={() => setActiveStageIdx(idx)}
                      className={`text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-4 min-h-[175px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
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
                          {step.step}
                        </div>
                        <StepIcon
                          className={`w-4 h-4 transition-colors ${
                            isActive ? "text-venom-cyan" : "text-text-muted"
                          }`}
                        />
                      </div>

                      <div className="space-y-1.5 flex-1 flex flex-col justify-end">
                        <h3
                          className={`font-display text-lg font-bold tracking-wide uppercase leading-tight ${
                            isActive ? "text-venom-cyan" : "text-symbiote-white"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="font-sans text-xs text-text-secondary leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile (< md) Vertical Connected Timeline */}
            <div className="md:hidden relative pl-6 border-l-2 border-venom-cyan/35 space-y-4">
              {processSteps.map((step, idx) => {
                const StepIcon = step.icon;
                const isActive = activeStageIdx === idx;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`relative w-full text-left rounded-2xl border p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                      isActive
                        ? "bg-bio-dark border-venom-cyan shadow-[0_8px_24px_rgba(0,168,214,0.18)]"
                        : "bg-card-dark/90 border-graphite"
                    }`}
                  >
                    {/* Timeline Node Dot */}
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
                          {step.step}
                        </span>
                        <h3 className="font-display text-xl font-bold text-symbiote-white uppercase tracking-wide">
                          {step.title}
                        </h3>
                      </div>
                      <StepIcon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-venom-cyan" : "text-text-muted"
                        }`}
                      />
                    </div>
                    <p className="font-sans text-xs text-text-secondary leading-relaxed mt-1">
                      {step.description}
                    </p>
                    {isActive && (
                      <p className="font-sans text-xs text-symbiote-white/90 leading-relaxed mt-2.5 pt-2.5 border-t border-graphite/70">
                        {step.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Stage Expanded Detail Strip (Desktop & Tablet, fixed height avoids page shift) */}
            <div className="hidden md:flex rounded-2xl bg-card-dark/95 border border-venom-cyan/40 p-5 items-center justify-between gap-6 min-h-[96px] shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-obsidian border border-venom-cyan flex items-center justify-center text-venom-cyan shrink-0">
                  <ActiveStageIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-widest">
                    STAGE {activeStage.step} // {activeStage.title}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-symbiote-white/90 leading-relaxed max-w-3xl">
                    {activeStage.detail}
                  </p>
                </div>
              </div>

              <div className="shrink-0 font-mono text-[10px] text-venom-cyan bg-obsidian border border-graphite px-3 py-2 rounded-xl uppercase tracking-wider">
                {activeStage.focus}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
