"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/portfolioData";
import { X, CheckCircle, Briefcase, Calendar, Target, Layers, ArrowUpRight, Cpu } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto bg-obsidian/90 backdrop-blur-2xl">
        {/* Backdrop click dismiss */}
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card-dark border border-white/15 rounded-2xl p-6 md:p-10 shadow-[0_0_50px_rgba(22,119,255,0.3)] z-10 space-y-8"
        >
          {/* Close Trigger Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-elevated-dark border border-white/10 text-text-primary hover:border-accent-bright hover:text-accent-bright transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Metadata */}
          <div className="space-y-4 border-b border-white/10 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm font-bold text-accent-bright bg-accent-blue/20 border border-accent-blue/40 px-3 py-1 rounded">
                CASE STUDY #{project.number}
              </span>
              <span className="font-mono text-xs text-text-muted">
                {project.category}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-wide">
              {project.title}
            </h2>

            <p className="font-mono text-sm text-accent-bright font-semibold">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-text-secondary pt-2">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-accent-bright" />
                <span>{project.role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-bright" />
                <span>{project.timeline}</span>
              </div>
            </div>
          </div>

          {/* Impact Metrics Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-bio-dark border border-white/10 text-center space-y-1"
              >
                <div className="font-display text-3xl text-accent-bright">
                  {m.value}
                </div>
                <div className="font-mono text-[10px] text-text-muted uppercase">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Deep-Dive Sections */}
          <div className="space-y-6 text-sm leading-relaxed text-text-secondary font-sans">
            {/* Overview & Problem */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-2">
                <h3 className="font-display text-xl text-text-primary flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent-bright" />
                  BUSINESS PROBLEM
                </h3>
                <p>{project.businessProblem}</p>
              </div>

              <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-2">
                <h3 className="font-display text-xl text-text-primary flex items-center gap-2">
                  <Layers className="w-4 h-4 text-accent-bright" />
                  DELIVERED SOLUTION
                </h3>
                <p>{project.solution}</p>
              </div>
            </div>

            {/* Key Requirements List */}
            <div className="space-y-3 p-5 rounded-xl bg-bio-dark border border-white/10">
              <h3 className="font-display text-xl text-text-primary uppercase tracking-wide">
                FUNCTIONAL REQUIREMENTS & SCOPE
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                {project.keyRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-text-secondary">
                    <CheckCircle className="w-4 h-4 text-accent-bright shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Business Analyst & PM Contributions */}
            <div className="space-y-3">
              <h3 className="font-display text-xl text-text-primary uppercase tracking-wide">
                MY CORE CONTRIBUTIONS
              </h3>
              <div className="space-y-2 font-sans">
                {project.contributions.map((c, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-elevated-dark border border-white/5 flex items-start gap-3 text-xs md:text-sm"
                  >
                    <span className="font-mono text-accent-bright font-bold">0{idx + 1}</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Context & Outcome */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-mono text-xs font-bold text-accent-bright uppercase flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" /> TECHNICAL CONTEXT
                </h4>
                <p className="font-mono text-xs text-text-muted">{project.technicalContext}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-xs font-bold text-accent-bright uppercase">
                  OUTCOME & IMPACT
                </h4>
                <p className="text-xs text-text-secondary">{project.outcome}</p>
              </div>
            </div>

            {/* Tech Badges */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <p className="font-mono text-[10px] text-text-muted uppercase">
                TOOLS & TECHNOLOGIES USED
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded bg-elevated-dark border border-white/10 font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
