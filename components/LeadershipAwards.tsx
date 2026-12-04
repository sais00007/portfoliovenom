"use client";

import { motion } from "framer-motion";
import {
  Users,
  ClipboardCheck,
  MessageSquare,
  Workflow,
  ShieldCheck,
  Sparkles,
  Award,
  Shield,
} from "lucide-react";

const leadershipPillars = [
  {
    step: "01",
    icon: Users,
    title: "TEAM COLLABORATION",
    summary:
      "Supporting alignment across disciplines so business, design, engineering, and QA stay synchronized.",
    points: [
      "Cross-functional coordination across sprints",
      "Working closely with BA, UI/UX, development, and QA teams",
      "Resolving functional clarifications early",
    ],
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "DELIVERY OWNERSHIP",
    summary:
      "Maintaining execution momentum through structured tracking, follow-ups, and release coordination.",
    points: [
      "Tracking project milestones and sprint activities",
      "Coordinating daily execution and release readiness",
      "Managing dependencies, blockers, and follow-ups",
    ],
  },
  {
    step: "03",
    icon: MessageSquare,
    title: "STAKEHOLDER ALIGNMENT",
    summary:
      "Keeping business goals and engineering delivery aligned through clear, structured communication.",
    points: [
      "Requirement discovery and scope clarification",
      "Transparent status communication and reviews",
      "Expectation alignment and feedback coordination",
    ],
  },
];

const governanceGroups = [
  {
    step: "01",
    icon: Workflow,
    title: "PROCESS",
    subtitle: "LIFECYCLE & CLARITY",
    description:
      "Standardizing how requirements move from initial discovery into structured, testable workflows.",
    items: [
      "Requirement lifecycle management",
      "Workflow and BPMN process analysis",
      "Operational process improvement",
      "Functional documentation (SRS / FRD)",
    ],
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "GOVERNANCE",
    subtitle: "STANDARDS & CONTROLS",
    description:
      "Reducing delivery risk through documentation rigor, validation checkpoints, and scope controls.",
    items: [
      "Structured documentation standards",
      "Requirement validation and UAT sign-off",
      "Change request and delivery coordination",
      "Quality, risk, and ISO 42001 controls",
    ],
  },
  {
    step: "03",
    icon: Sparkles,
    title: "AI",
    subtitle: "PRACTICAL AUGMENTATION",
    description:
      "Applying Generative AI as a practical accelerator for analysis depth, research, and documentation.",
    items: [
      "AI-assisted BA and research workflows",
      "Business process automation exploration",
      "AI SDLC requirement refinement",
      "AI-driven analysis productivity",
    ],
  },
];

export default function LeadershipAwards() {
  return (
    <section
      id="awards"
      className="py-16 md:py-24 lg:py-28 relative z-10 bg-obsidian/60 md:bg-obsidian/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16 md:space-y-24 lg:space-y-28">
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
                Stepping up when initiatives need structure—coordinating teams, managing dependencies, and keeping delivery moving forward.
              </p>
            </div>

            {/* Strategic Tag Badge */}
            <div className="px-5 py-3 rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite flex items-center gap-3.5 shadow-xl self-start md:self-auto">
              <div className="w-9 h-9 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-symbiote-white uppercase tracking-wider">
                  COORDINATION &amp; TRUST
                </div>
                <div className="font-mono text-[10px] text-venom-cyan">
                  DELIVERY EXECUTION
                </div>
              </div>
            </div>
          </div>

          {/* 3 Leadership Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl bg-card-dark/92 backdrop-blur-xl border border-graphite p-5 sm:p-6 md:p-7 space-y-5 hover:border-venom-cyan/70 transition-all duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-venom-cyan/80">
                        {item.step}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs text-text-secondary leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-graphite/70 font-sans text-xs text-symbiote-white/85">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-1.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: 04 // PROCESS, GOVERNANCE & AI */}
        <div className="space-y-10">
          {/* Section Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
                <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
                <span>04 // PROCESS, GOVERNANCE &amp; AI</span>
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
                PROCESS,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                  GOVERNANCE &amp; AI
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
                Standardizing requirement lifecycles, maintaining delivery controls, and applying AI to augment practical business analysis workflows.
              </p>
            </div>

            {/* System Framework Tag Badge */}
            <div className="px-5 py-3 rounded-2xl bg-card-dark/90 backdrop-blur-xl border border-graphite flex items-center gap-3.5 shadow-xl self-start md:self-auto">
              <div className="w-9 h-9 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-symbiote-white uppercase tracking-wider">
                  OPERATIONAL FRAMEWORK
                </div>
                <div className="font-mono text-[10px] text-venom-cyan">
                  3 STRUCTURED DISCIPLINES
                </div>
              </div>
            </div>
          </div>

          {/* 3 Structured Groups Grid: PROCESS | GOVERNANCE | AI */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {governanceGroups.map((group, idx) => {
              const IconComp = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl bg-card-dark/92 backdrop-blur-xl border border-graphite p-5 sm:p-6 md:p-7 space-y-5 hover:border-venom-cyan/70 transition-all duration-300 shadow-xl group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-venom-cyan tracking-widest uppercase">
                        // {group.subtitle}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                        {group.title}
                      </h3>
                      <p className="font-sans text-xs text-text-secondary leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-graphite/70 font-sans text-xs text-symbiote-white/85">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
