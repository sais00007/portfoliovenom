"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Project } from "@/data/portfolioData";
import {
  X,
  CheckCircle,
  Briefcase,
  Calendar,
  Target,
  Layers,
  Cpu,
  AlertTriangle,
  Award,
  FileText,
} from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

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

  const hasDetailedData =
    Boolean(project.businessProblem) ||
    project.keyRequirements.length > 0 ||
    project.contributions.length > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 md:p-8 overflow-y-auto bg-obsidian/90 backdrop-blur-2xl">
        {/* Backdrop click dismiss */}
        <div className="fixed inset-0" onClick={onClose} />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card-dark border border-white/15 rounded-2xl p-5 sm:p-6 md:p-10 shadow-[0_0_50px_rgba(0,168,214,0.25)] z-10 space-y-6 sm:space-y-8"
        >
          {/* Close Trigger Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 sm:p-2.5 rounded-full bg-elevated-dark border border-white/10 text-text-primary hover:border-venom-cyan hover:text-venom-cyan transition-colors z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Supporting Visual Header (Fallback safe) */}
          {project.image && !imgError && (
            <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-graphite bg-obsidian">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                onError={() => setImgError(true)}
                className="object-cover object-center brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent" />
            </div>
          )}

          {/* Modal Header Metadata */}
          <div className="space-y-4 border-b border-white/10 pb-6 pr-10 sm:pr-12">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-venom-cyan bg-deep-blue/50 border border-venom-cyan/50 px-3 py-1 rounded">
                CASE STUDY #{project.number}
              </span>
              {project.industry && (
                <span className="font-mono text-[11px] text-symbiote-white bg-bio-dark border border-graphite px-2.5 py-1 rounded">
                  {project.industry}
                </span>
              )}
              {project.platform && (
                <span className="font-mono text-[11px] text-text-secondary bg-bio-dark border border-graphite px-2.5 py-1 rounded">
                  {project.platform}
                </span>
              )}
              <span className="font-mono text-xs text-text-muted">
                {project.category}
              </span>
            </div>

            <h2
              id="case-study-title"
              className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-wide uppercase"
            >
              {project.title}
            </h2>

            <p className="font-mono text-xs sm:text-sm text-venom-cyan font-semibold">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-text-secondary pt-1">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-venom-cyan shrink-0" />
                <span>{project.role}</span>
              </div>
              {project.timeline && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-venom-cyan shrink-0" />
                  <span>{project.timeline}</span>
                </div>
              )}
            </div>
          </div>

          {/* Verified Highlights Banner */}
          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-bio-dark border border-white/10 text-center space-y-1"
                >
                  <div className="font-display text-2xl sm:text-3xl text-venom-cyan">
                    {m.value}
                  </div>
                  <div className="font-mono text-[10px] text-text-muted uppercase">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Structured Case Study Content */}
          <div className="space-y-6 text-sm leading-relaxed text-text-secondary font-sans">
            {/* Project Overview */}
            {project.overview && (
              <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-2">
                <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                  <FileText className="w-4 h-4 text-venom-cyan" />
                  PROJECT OVERVIEW
                </h3>
                <p>{project.overview}</p>
              </div>
            )}

            {hasDetailedData ? (
              <>
                {/* Business Problem & Solution */}
                {(project.businessProblem || project.solution) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.businessProblem && (
                      <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-2">
                        <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                          <Target className="w-4 h-4 text-venom-cyan" />
                          BUSINESS PROBLEM
                        </h3>
                        <p>{project.businessProblem}</p>
                      </div>
                    )}

                    {project.solution && (
                      <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-2">
                        <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                          <Layers className="w-4 h-4 text-venom-cyan" />
                          SOLUTION &amp; APPROACH
                        </h3>
                        <p>{project.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Key Workflows / Scope & Functional Requirements */}
                {project.keyRequirements.length > 0 && (
                  <div className="space-y-3 p-5 rounded-xl bg-bio-dark border border-white/10">
                    <h3 className="font-display text-xl text-text-primary uppercase tracking-wide">
                      KEY OBJECTIVES &amp; SCOPE
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                      {project.keyRequirements.map((req, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-text-secondary"
                        >
                          <CheckCircle className="w-4 h-4 text-venom-cyan shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* My Contributions */}
                {project.contributions.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-display text-xl text-text-primary uppercase tracking-wide">
                      MY CORE CONTRIBUTIONS
                    </h3>
                    <div className="space-y-2 font-sans">
                      {project.contributions.map((c, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-lg bg-elevated-dark border border-white/5 flex items-start gap-3 text-xs md:text-sm"
                        >
                          <span className="font-mono text-venom-cyan font-bold shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Challenges & Outcomes */}
                {(project.challenges || project.outcome) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.challenges && (
                      <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-2">
                        <h4 className="font-mono text-xs font-bold text-venom-cyan uppercase flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4" /> CHALLENGES &amp; DECISIONS
                        </h4>
                        <p className="text-xs sm:text-sm text-text-secondary">
                          {project.challenges}
                        </p>
                      </div>
                    )}

                    {project.outcome && (
                      <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-2">
                        <h4 className="font-mono text-xs font-bold text-venom-cyan uppercase flex items-center gap-1.5">
                          <Award className="w-4 h-4" /> OUTCOMES &amp; IMPACT
                        </h4>
                        <p className="text-xs sm:text-sm text-text-secondary">
                          {project.outcome}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : null}

            {/* Technical Context & Tools */}
            {(project.technicalContext || project.technologies.length > 0) && (
              <div className="pt-4 border-t border-white/10 space-y-4">
                {project.technicalContext && (
                  <div className="space-y-1.5">
                    <h4 className="font-mono text-xs font-bold text-venom-cyan uppercase flex items-center gap-1.5">
                      <Cpu className="w-4 h-4" /> TECHNICAL CONTEXT
                    </h4>
                    <p className="font-mono text-xs text-text-muted">
                      {project.technicalContext}
                    </p>
                  </div>
                )}

                {project.technologies.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] text-text-muted uppercase">
                      TOOLS &amp; CONTEXT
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
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
