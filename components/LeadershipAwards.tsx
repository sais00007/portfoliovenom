"use client";

import { motion } from "framer-motion";
import { leadershipCapabilities } from "@/data/portfolioData";
import {
  Users,
  ClipboardCheck,
  MessageSquare,
  Workflow,
  Shield,
} from "lucide-react";

const iconMap = {
  Users,
  MessageSquare,
  ClipboardCheck,
  Workflow,
};

const experienceSummaries = [
  {
    title: "Concurrent Projects at Peak",
    description: "Coordinated delivery across 6 to 8 concurrent projects.",
  },
  {
    title: "Cross-functional Team Coordination",
    description:
      "Worked with approximately 5 to 6 team members per project across business analysis, UI/UX, development and QA.",
  },
  {
    title: "Junior BA Mentoring",
    description:
      "Mentored approximately 10 to 15 junior business analysts through documentation reviews and functional guidance.",
  },
];

export default function LeadershipAwards() {
  return (
    <section
      id="awards"
      className="py-20 md:py-28 relative z-10 bg-obsidian/70 md:bg-obsidian/60 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>05 // LEADERSHIP &amp; DELIVERY</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              LEADING THROUGH CLARITY.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
                DELIVERING THROUGH COLLABORATION.
              </span>
            </h2>
            <p className="font-sans text-sm text-text-secondary leading-relaxed pt-1 max-w-xl">
              Functional leadership through clear requirements, stakeholder collaboration, mentoring, and structured cross-team coordination.
            </p>
          </div>

          {/* Strategic Tag Badge */}
          <div className="px-5 py-3 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite flex items-center gap-3.5 shadow-xl self-start md:self-auto shrink-0">
            <div className="w-9 h-9 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-symbiote-white uppercase tracking-wider">
                FUNCTIONAL OWNERSHIP
              </div>
              <div className="font-mono text-[10px] text-venom-cyan">
                COORDINATION &amp; MENTORING
              </div>
            </div>
          </div>
        </div>

        {/* Word-Led Experience Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
          {experienceSummaries.map((summary) => (
            <div
              key={summary.title}
              className="p-6 sm:p-7 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-venom-cyan/35 shadow-xl flex flex-col justify-start space-y-3 h-full"
            >
              <div className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-sm bg-venom-cyan shrink-0 mt-2" />
                <h3 className="font-display text-xl sm:text-2xl text-symbiote-white font-bold tracking-wide leading-tight">
                  {summary.title}
                </h3>
              </div>
              <p className="font-sans text-sm text-text-secondary leading-relaxed">
                {summary.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4 Leadership Capability Areas (2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leadershipCapabilities.map((item, idx) => {
            const IconComp =
              iconMap[item.icon as keyof typeof iconMap] || Users;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 md:p-7 space-y-5 hover:border-venom-cyan/70 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-obsidian border border-venom-cyan/50 flex items-center justify-center text-venom-cyan shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-venom-cyan tracking-widest uppercase text-right">
                      {item.step} // {item.subtitle}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-symbiote-white/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-graphite/70 font-sans text-[13px] sm:text-sm text-text-secondary leading-relaxed">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-2" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
