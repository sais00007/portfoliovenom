"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
  Workflow,
  ClipboardCheck,
  Shield,
} from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setImgError(false);
    setImgLoaded(false);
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

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 md:p-8 overflow-y-auto bg-obsidian/90 backdrop-blur-2xl">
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
            className="relative w-full max-w-4xl max-h-[85dvh] sm:max-h-[90vh] overflow-y-auto overscroll-contain bg-card-dark border border-white/15 rounded-2xl p-5 sm:p-6 md:p-10 shadow-[0_0_50px_rgba(0,168,214,0.25)] z-10 space-y-6 sm:space-y-7"
          >
            {/* Close Trigger Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="sticky sm:absolute top-0 sm:top-6 float-right sm:float-none right-0 sm:right-6 p-2 sm:p-2.5 rounded-full bg-elevated-dark border border-white/15 text-text-primary hover:border-venom-cyan hover:text-venom-cyan transition-colors z-30 shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Supporting Visual Header (Authenticity-labelled without overlapping image) */}
            {project.image && !imgError ? (
              <div className="rounded-xl overflow-hidden border border-graphite bg-obsidian">
                <div className="relative w-full aspect-[16/9]">
                  {!imgLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-bio-dark via-card-dark to-obsidian animate-pulse"
                    />
                  )}
                  <Image
                    src={project.image}
                    alt={
                      project.imageAlt ||
                      `${project.title} — ${project.industry || "Digital Product"} conceptual visual`
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    unoptimized={project.image.toLowerCase().endsWith(".svg")}
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                    className={`object-cover object-center transition-opacity duration-300 brightness-95 ${
                      imgLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
                <div className="px-4 py-2 border-t border-graphite bg-bio-dark/90 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-text-secondary uppercase tracking-wider">
                    VISUAL: {project.imageClassification || "Conceptual Visual"}
                  </span>
                  <span className="font-mono text-[10px] text-venom-cyan/90 uppercase tracking-wider">
                    DOMAIN ILLUSTRATION (NOT AN APP SCREENSHOT)
                  </span>
                </div>
              </div>
            ) : (
              <div className="w-full rounded-xl border border-graphite bg-obsidian/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-text-secondary uppercase tracking-wider">
                  VISUAL: {project.imageClassification || "Conceptual Visual"}
                </span>
                <span className="font-mono text-[10px] text-venom-cyan uppercase tracking-wider">
                  NO PRODUCT SCREENSHOT ATTACHED
                </span>
              </div>
            )}

            {/* Modal Header Metadata */}
            <div className="space-y-4 border-b border-white/10 pb-6 pr-8 sm:pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-venom-cyan bg-deep-blue/50 border border-venom-cyan/50 px-3 py-1 rounded">
                  {project.featured ? `PRIMARY CASE STUDY #${project.number}` : `SUPPORTING PROJECT #${project.number}`}
                </span>
                {project.engagementStatus && (
                  <span className="font-mono text-[11px] font-bold text-symbiote-white bg-deep-blue/70 border border-venom-cyan/50 px-2.5 py-1 rounded uppercase">
                    {project.engagementStatus}
                  </span>
                )}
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
              </div>

              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-wide uppercase"
                >
                  {project.title}
                </h2>
                {project.publicAlias && (
                  <p className="font-mono text-xs text-venom-cyan uppercase tracking-wider mt-1">
                    {project.publicAlias}
                  </p>
                )}
              </div>

              <p className="font-mono text-xs sm:text-sm text-venom-cyan font-semibold leading-relaxed">
                {project.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs text-text-secondary pt-1">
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
                    <div className="font-mono text-[10px] text-text-secondary uppercase">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Structured 10-Part Case Study Layout (sections hidden if verified data unavailable) */}
            <div className="space-y-6 text-sm leading-relaxed text-text-secondary font-sans">
              {/* 1. Project Overview */}
              {project.overview && (
                <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-2">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <FileText className="w-4 h-4 text-venom-cyan" />
                    PROJECT OVERVIEW
                  </h3>
                  <p className="text-symbiote-white/85">{project.overview}</p>
                </div>
              )}

              {/* 2. Business Context and Problem */}
              {project.businessProblem && (
                <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-2">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <Target className="w-4 h-4 text-venom-cyan" />
                    BUSINESS CONTEXT &amp; PROBLEM
                  </h3>
                  <p>{project.businessProblem}</p>
                </div>
              )}

              {/* 3. Product Scope */}
              {project.keyRequirements.length > 0 && (
                <div className="space-y-3 p-5 rounded-xl bg-bio-dark border border-white/10">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <Layers className="w-4 h-4 text-venom-cyan" />
                    PRODUCT SCOPE
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans text-xs sm:text-[13px]">
                    {project.keyRequirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-text-secondary">
                        <CheckCircle className="w-4 h-4 text-venom-cyan shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 4. My Role and Responsibilities (+ Ownership Boundary) */}
              {(project.ownershipBoundary || project.contributions.length > 0) && (
                <div className="space-y-3 p-5 rounded-xl bg-elevated-dark border border-white/10">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <Shield className="w-4 h-4 text-venom-cyan" />
                    MY ROLE &amp; RESPONSIBILITIES
                  </h3>
                  {project.ownershipBoundary && (
                    <p className="p-3 rounded-lg bg-obsidian/80 border border-venom-cyan/30 font-mono text-[11px] text-symbiote-white/90 leading-relaxed">
                      BOUNDARY: {project.ownershipBoundary}
                    </p>
                  )}
                  {project.contributions.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {project.contributions.map((c, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-bio-dark border border-white/5 flex items-start gap-3 text-xs sm:text-sm"
                        >
                          <span className="font-mono text-venom-cyan font-bold shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="text-symbiote-white/85">{c}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 5. BA Responsibilities & 6. PM and Delivery Coordination */}
              {((project.baResponsibilities && project.baResponsibilities.length > 0) ||
                (project.pmCoordinationResponsibilities &&
                  project.pmCoordinationResponsibilities.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.baResponsibilities && project.baResponsibilities.length > 0 && (
                    <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-3">
                      <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                        <ClipboardCheck className="w-4 h-4 text-venom-cyan" />
                        BA RESPONSIBILITIES
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-[13px] text-text-secondary">
                        {project.baResponsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.pmCoordinationResponsibilities &&
                    project.pmCoordinationResponsibilities.length > 0 && (
                      <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-3">
                        <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                          <Briefcase className="w-4 h-4 text-venom-cyan" />
                          PM &amp; DELIVERY COORDINATION
                        </h3>
                        <ul className="space-y-2 text-xs sm:text-[13px] text-text-secondary">
                          {project.pmCoordinationResponsibilities.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan shrink-0 mt-1.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}

              {/* 7. Challenges and Approach */}
              {(project.challenges || project.solution) && (
                <div className="p-5 rounded-xl bg-elevated-dark border border-white/10 space-y-3">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <AlertTriangle className="w-4 h-4 text-venom-cyan" />
                    CHALLENGES &amp; APPROACH
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    {project.challenges && (
                      <div className="p-3.5 rounded-lg bg-bio-dark border border-white/5 space-y-1">
                        <span className="font-mono text-[10px] text-venom-cyan uppercase font-bold block">
                          CHALLENGE
                        </span>
                        <p>{project.challenges}</p>
                      </div>
                    )}
                    {project.solution && (
                      <div className="p-3.5 rounded-lg bg-bio-dark border border-white/5 space-y-1">
                        <span className="font-mono text-[10px] text-venom-cyan uppercase font-bold block">
                          APPROACH
                        </span>
                        <p>{project.solution}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 8. Functional Workflows */}
              {project.functionalWorkflows && project.functionalWorkflows.length > 0 && (
                <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-4">
                  <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                    <Workflow className="w-4 h-4 text-venom-cyan" />
                    FUNCTIONAL WORKFLOWS
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px] text-symbiote-white/85">
                    {project.functionalWorkflows.map((wf, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-lg bg-elevated-dark border border-white/5 flex items-start gap-2.5"
                      >
                        <span className="font-mono text-venom-cyan font-bold shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{wf}</span>
                      </li>
                    ))}
                  </ul>
                  {project.supportingDiagram && (
                    <div className="rounded-xl overflow-hidden border border-graphite bg-obsidian">
                      <div className="relative w-full aspect-[16/9]">
                        <Image
                          src={project.supportingDiagram}
                          alt={
                            project.supportingDiagramLabel ||
                            `${project.title} supporting functional workflow diagram`
                          }
                          fill
                          sizes="(max-width: 1024px) 100vw, 800px"
                          unoptimized={project.supportingDiagram.toLowerCase().endsWith(".svg")}
                          className="object-contain object-center p-2"
                        />
                      </div>
                      {project.supportingDiagramLabel && (
                        <div className="px-4 py-2 border-t border-graphite bg-elevated-dark font-mono text-[10px] text-text-secondary uppercase tracking-wider">
                          {project.supportingDiagramLabel}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 9. Delivery Status and Outcomes */}
              {(project.engagementStatus || project.outcome) && (
                <div className="p-5 rounded-xl bg-bio-dark border border-white/10 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl text-text-primary flex items-center gap-2 uppercase tracking-wide">
                      <Award className="w-4 h-4 text-venom-cyan" />
                      DELIVERY STATUS &amp; OUTCOMES
                    </h3>
                    {project.engagementStatus && (
                      <span className="px-2.5 py-0.5 rounded bg-deep-blue/60 border border-venom-cyan/50 font-mono text-[10px] text-venom-cyan uppercase font-bold">
                        {project.engagementStatus}
                      </span>
                    )}
                  </div>
                  {project.outcome && (
                    <p className="text-xs sm:text-sm text-symbiote-white/85">{project.outcome}</p>
                  )}
                </div>
              )}

              {/* 10. Confirmed Technologies, Where Available */}
              {project.technologies.length > 0 && (
                <div className="pt-4 border-t border-white/10 space-y-3">
                  <h4 className="font-mono text-xs font-bold text-venom-cyan uppercase flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" /> CONFIRMED TECHNOLOGIES &amp; PLATFORMS
                  </h4>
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
