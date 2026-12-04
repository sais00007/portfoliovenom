"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getUniqueProjects, Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, ArrowRight, FolderKanban } from "lucide-react";

function ProjectThumbnail({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/60 via-obsidian to-bio-dark flex flex-col items-center justify-center gap-2 text-venom-cyan/70">
        <FolderKanban className="w-8 h-8" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          CASE STUDY VISUAL
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
    />
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const uniqueProjects = getUniqueProjects();
  const featuredProjects = uniqueProjects.filter((p) => p.featured);
  const additionalProjects = uniqueProjects.filter((p) => !p.featured);
  const leadProject = featuredProjects[0];
  const secondaryFeatured = featuredProjects.slice(1);

  const getProjectImage = (p: Project) => {
    if (p.id === "enterprise-fintech") return "/images/project_fintech.jpg";
    if (p.id === "ai-customer-ops") return "/images/project_ai.jpg";
    return p.image;
  };

  return (
    <section
      id="projects"
      className="py-16 md:py-24 lg:py-28 relative z-10 bg-obsidian/75 md:bg-obsidian/70 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-graphite/60">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>02 // PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              PORTFOLIO<br />
              SHOWCASE
            </h2>
            <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl pt-1">
              Selected case studies and cross-functional initiatives demonstrating sustained product ownership, rapid delivery recovery, and structured analysis.
            </p>
          </div>

          {/* Dynamic Verified Record Count */}
          <div className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-card-dark/95 border border-graphite flex items-center gap-4 shadow-xl self-start sm:self-auto shrink-0">
            <div className="font-display font-bold text-4xl sm:text-5xl text-venom-cyan tracking-tight">
              {String(uniqueProjects.length).padStart(2, "0")}
            </div>
            <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider leading-tight">
              VERIFIED<br />CASE RECORDS
            </div>
          </div>
        </div>

        {uniqueProjects.length === 0 ? (
          <div className="rounded-2xl bg-card-dark/90 border border-graphite p-10 text-center space-y-2">
            <p className="font-display text-2xl text-symbiote-white uppercase">
              No projects available yet
            </p>
            <p className="font-sans text-xs text-text-secondary">
              Project case studies will appear here once records are added.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* A. FEATURED PROJECTS (Asymmetric Editorial Presentation) */}
            {leadProject && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                    // FEATURED CASE STUDIES ({featuredProjects.length})
                  </span>
                </div>

                {/* Lead Flagship Card (Full-width Asymmetric 12-Col Card) */}
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  onClick={() => setSelectedProject(leadProject)}
                  data-cursor="VIEW"
                  className="rounded-2xl bg-card-dark/95 border border-graphite hover:border-venom-cyan/80 hover:shadow-[0_14px_38px_rgba(0,168,214,0.18)] transition-all duration-300 overflow-hidden cursor-pointer shadow-xl group grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] lg:col-span-6 bg-obsidian overflow-hidden border-b lg:border-b-0 lg:border-r border-graphite">
                    <ProjectThumbnail
                      src={getProjectImage(leadProject)}
                      alt={leadProject.title}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card-dark/90 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-bio-dark/90 border border-venom-cyan/50 font-mono text-[9px] text-venom-cyan uppercase tracking-wider font-bold">
                        {leadProject.industry}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-bio-dark/90 border border-graphite font-mono text-[9px] text-symbiote-white uppercase tracking-wider">
                        {leadProject.platform}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-widest">
                          #{leadProject.number} // {leadProject.category}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-bio-dark border border-graphite flex items-center justify-center text-symbiote-white group-hover:border-venom-cyan group-hover:text-venom-cyan transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-none">
                        {leadProject.title}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {leadProject.businessProblem || leadProject.tagline}
                      </p>

                      {leadProject.contributions[0] && (
                        <div className="p-3 rounded-xl bg-bio-dark/90 border border-graphite/80 font-sans text-xs text-symbiote-white/90">
                          <span className="font-mono text-[9px] text-venom-cyan uppercase font-bold block mb-1">
                            KEY CONTRIBUTION
                          </span>
                          {leadProject.contributions[0]}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-graphite flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] text-text-muted uppercase">
                      <span>{leadProject.role}</span>
                      <span className="text-venom-cyan font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>VIEW CASE STUDY</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>

                {/* Remaining Featured Cards Grid (3 Cols on Desktop) */}
                {secondaryFeatured.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {secondaryFeatured.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        onClick={() => setSelectedProject(project)}
                        data-cursor="VIEW"
                        className="rounded-2xl bg-card-dark/95 border border-graphite overflow-hidden cursor-pointer hover:border-venom-cyan/80 hover:shadow-[0_12px_32px_rgba(0,168,214,0.18)] hover:-translate-y-1 transition-all duration-300 shadow-xl group flex flex-col justify-between"
                      >
                        <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite">
                          <ProjectThumbnail
                            src={getProjectImage(project)}
                            alt={project.title}
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-85" />
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-bio-dark/90 border border-graphite font-mono text-[9px] text-venom-cyan uppercase tracking-wider font-bold">
                            {project.industry}
                          </div>
                          <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-bio-dark/90 border border-graphite flex items-center justify-center text-symbiote-white group-hover:border-venom-cyan group-hover:text-venom-cyan transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                          <div className="space-y-2">
                            <div className="font-mono text-[9px] text-text-muted uppercase tracking-wider">
                              {project.category}
                            </div>
                            <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight line-clamp-2">
                              {project.title}
                            </h3>
                            <p className="font-sans text-xs text-text-secondary line-clamp-2 leading-relaxed">
                              {project.businessProblem || project.tagline}
                            </p>
                            {project.contributions[0] && (
                              <p className="font-sans text-[11px] text-symbiote-white/80 line-clamp-2 pt-1 border-t border-graphite/60">
                                <span className="font-mono text-[9px] text-venom-cyan uppercase mr-1.5">
                                  IMPACT:
                                </span>
                                {project.contributions[0]}
                              </p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-graphite flex items-center justify-between gap-2 font-mono text-[10px] text-text-muted uppercase">
                            <span className="truncate">{project.role}</span>
                            <span className="text-venom-cyan font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                              <span>CASE STUDY</span>
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* B. ADDITIONAL DOCUMENTED PROJECTS (Compact & Lighter Cards) */}
            {additionalProjects.length > 0 && (
              <div className="space-y-5 pt-4 border-t border-graphite/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                    // ADDITIONAL PROJECT INVOLVEMENTS ({additionalProjects.length})
                  </span>
                  <a
                    href="#gallery"
                    className="font-mono text-[11px] text-text-secondary hover:text-venom-cyan uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                  >
                    <span>SEARCH COMPLETE ARCHIVE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {additionalProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      data-cursor="VIEW"
                      className="text-left rounded-2xl bg-card-dark/85 border border-graphite hover:border-venom-cyan/70 transition-all duration-200 overflow-hidden group flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan"
                    >
                      <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite">
                        <ProjectThumbnail
                          src={getProjectImage(project)}
                          alt={project.title}
                          sizes="(max-width: 640px) 100vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card-dark/90 via-transparent to-transparent" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-bio-dark/90 border border-graphite font-mono text-[9px] text-venom-cyan uppercase">
                          {project.industry}
                        </span>
                      </div>

                      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between w-full">
                        <div className="space-y-1">
                          <h4 className="font-display text-lg text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors line-clamp-1">
                            {project.title}
                          </h4>
                          <p className="font-mono text-[9px] text-text-muted uppercase line-clamp-1">
                            {project.category}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-graphite/60 flex items-center justify-between gap-2 font-mono text-[10px] text-text-secondary">
                          <span className="truncate">{project.role}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-venom-cyan shrink-0" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Case Study Full Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
