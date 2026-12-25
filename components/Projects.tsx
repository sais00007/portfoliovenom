"use client";

import { useState } from "react";
import { getPublishedProjects, Project } from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const publishedProjects = getPublishedProjects();
  const featuredProjects = publishedProjects.filter((p) => p.featured);
  const supportingProjects = publishedProjects.filter((p) => !p.featured);
  const leadProject = featuredProjects[0];
  const secondaryFeatured = featuredProjects.slice(1);

  return (
    <section
      id="projects"
      className="py-20 md:py-28 relative z-10 bg-obsidian/80 md:bg-obsidian/75 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-graphite/60">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>04 // PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              SELECTED{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                CASE STUDIES
              </span>
            </h2>
            <p className="font-sans text-sm text-text-secondary max-w-xl pt-1 leading-relaxed">
              Primary case studies and verified supporting projects demonstrating business analysis, product thinking, and cross-functional delivery coordination across a 50+ project portfolio archive.
            </p>
          </div>

          {/* Primary Case Studies Count */}
          <div className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-card-dark/95 border border-graphite flex items-center gap-4 shadow-xl self-start sm:self-auto shrink-0">
            <div className="font-display font-bold text-4xl sm:text-5xl text-venom-cyan tracking-tight">
              {String(featuredProjects.length).padStart(2, "0")}
            </div>
            <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider leading-tight">
              PRIMARY CASE STUDIES<br />
              <span className="text-text-secondary">50+ PORTFOLIO ARCHIVE</span>
            </div>
          </div>
        </div>

        {publishedProjects.length === 0 ? (
          <div className="rounded-2xl bg-card-dark/90 border border-graphite p-10 text-center space-y-2">
            <p className="font-display text-2xl text-symbiote-white uppercase">
              No projects available yet
            </p>
            <p className="font-sans text-xs text-text-secondary">
              Verified case studies will appear here once records are published.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* A. PRIMARY CASE STUDIES (MBM, ABS, Drinkfinda) */}
            {leadProject && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                    // PRIMARY CASE STUDIES ({featuredProjects.length})
                  </span>
                </div>

                <ProjectCard
                  project={leadProject}
                  variant="lead"
                  onSelect={setSelectedProject}
                />

                {secondaryFeatured.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      secondaryFeatured.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                    }`}
                  >
                    {secondaryFeatured.map((project, idx) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        variant="featured"
                        index={idx}
                        onSelect={setSelectedProject}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* B. SUPPORTING PROJECTS (Verified Public Subset) */}
            {supportingProjects.length > 0 && (
              <div className="space-y-5 pt-6 border-t border-graphite/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-text-secondary font-bold uppercase tracking-widest">
                    // SUPPORTING PROJECTS ({supportingProjects.length})
                  </span>
                  <a
                    href="#gallery"
                    className="font-mono text-[11px] text-venom-cyan hover:text-symbiote-white uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                  >
                    <span>FILTER &amp; SEARCH ARCHIVE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {supportingProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      variant="supporting"
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
