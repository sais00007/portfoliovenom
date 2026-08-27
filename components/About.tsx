"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { Check, ShieldCheck, Target, Layers, Users, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-28 relative border-b border-white/10 bg-bio-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <div className="space-y-3 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-obsidian border border-white/15 text-accent-bright font-mono text-xs tracking-widest uppercase">
            <span>01 // NARRATIVE PHILOSOPHY</span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-white tracking-wide uppercase font-extrabold">
            WHERE BUSINESS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-bright via-accent-blue to-white">
              MEETS TECHNOLOGY.
            </span>
          </h2>
        </div>

        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-card-dark border border-white/15 space-y-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />

              <h3 className="font-display text-3xl md:text-4xl text-white tracking-wide leading-tight uppercase border-b border-white/10 pb-6">
                ELIMINATING AMBIGUITY. <br />
                <span className="text-accent-bright">ACCELERATING PRODUCT DELIVERY VELOCITY.</span>
              </h3>

              <div className="space-y-5 text-text-secondary text-base md:text-lg leading-relaxed font-sans font-normal">
                <p>
                  In high-stakes software engineering, the core failure point is rarely code syntax—it is misaligned expectations between business vision, user experience, and technical execution.
                </p>
                <p>
                  As an <strong>Associate Project Manager</strong> and <strong>Business Analyst</strong>, I serve as the authoritative bridge. I translate ambiguous business objectives into crisp functional specifications (BRDs, PRDs, BPMN workflows) and drive predictable sprint releases with engineering teams.
                </p>
                <p>
                  From organizing high-concurrency API integrations to managing rigorous UAT sign-offs with executive stakeholders, I focus on zero-rework clarity and measurable business ROI.
                </p>
              </div>

              {/* Core Delivery Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-accent-blue/20 text-accent-bright mt-0.5 border border-accent-blue/40">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Zero-Ambiguity Specs
                    </h4>
                    <p className="font-mono text-[11px] text-text-muted mt-1">
                      User stories with Gherkin acceptance criteria.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-accent-blue/20 text-accent-bright mt-0.5 border border-accent-blue/40">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Agile Sprint Governance
                    </h4>
                    <p className="font-mono text-[11px] text-text-muted mt-1">
                      Predictable backlog grooming & dependency tracking.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-accent-blue/20 text-accent-bright mt-0.5 border border-accent-blue/40">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      Stakeholder Alignment
                    </h4>
                    <p className="font-mono text-[11px] text-text-muted mt-1">
                      Transparent communication & risk registers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-accent-blue/20 text-accent-bright mt-0.5 border border-accent-blue/40">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                      UAT Release Sign-Off
                    </h4>
                    <p className="font-mono text-[11px] text-text-muted mt-1">
                      98.5%+ defect-free production deployments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Operational Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-card-dark border border-white/10 space-y-3 hover:border-accent-bright/50 transition-all hover:bg-elevated-dark">
                <Target className="w-8 h-8 text-accent-bright" />
                <div className="font-display text-2xl text-white">REQUIREMENTS</div>
                <p className="font-mono text-xs text-text-muted leading-relaxed">
                  BRDs, PRDs, user stories, gap analysis, and BPMN process modeling.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card-dark border border-white/10 space-y-3 hover:border-accent-bright/50 transition-all hover:bg-elevated-dark">
                <Layers className="w-8 h-8 text-accent-bright" />
                <div className="font-display text-2xl text-white">AGILE PM</div>
                <p className="font-mono text-xs text-text-muted leading-relaxed">
                  Sprint planning, backlog grooming, risk registers, & WBS management.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card-dark border border-white/10 space-y-3 hover:border-accent-bright/50 transition-all hover:bg-elevated-dark">
                <Users className="w-8 h-8 text-accent-bright" />
                <div className="font-display text-2xl text-white">ALIGNMENT</div>
                <p className="font-mono text-xs text-text-muted leading-relaxed">
                  Bridging C-suite vision with frontend/backend engineering squads.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-card-dark border border-white/10 space-y-3 hover:border-accent-bright/50 transition-all hover:bg-elevated-dark">
                <Zap className="w-8 h-8 text-accent-bright" />
                <div className="font-display text-2xl text-white">AI WORKFLOWS</div>
                <p className="font-mono text-xs text-text-muted leading-relaxed">
                  Augmenting spec generation & automated test case drafting.
                </p>
              </div>
            </div>

            {/* Delivery Commitment Banner */}
            <div className="p-7 rounded-2xl bg-gradient-to-r from-card-dark via-elevated-dark to-bio-dark border border-accent-blue/40 space-y-3 shadow-xl">
              <div className="flex items-center gap-2.5 text-accent-bright font-mono text-xs font-bold tracking-widest uppercase">
                <ShieldCheck className="w-5 h-5" />
                <span>DELIVERY STANDARDS</span>
              </div>
              <p className="font-mono text-xs text-text-secondary leading-relaxed italic">
                "Every release must solve a clear business problem, fulfill exact acceptance criteria, and deliver high user satisfaction."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
