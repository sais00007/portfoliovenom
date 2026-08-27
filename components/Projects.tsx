"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { projectsData, Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectImage = (p: Project) => {
    if (p.id === "enterprise-fintech") return "/images/project_fintech.jpg";
    if (p.id === "ai-customer-ops") return "/images/project_ai.jpg";
    return p.image;
  };

  const featuredProjects = projectsData.slice(0, 4);

  return (
    <section id="projects" className="py-28 relative border-b border-graphite/40 z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-graphite pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
              <span>02 // PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              PORTFOLIO<br />
              SHOWCASE
            </h2>
          </div>

          {/* 48+ PROJECTS ACROSS DOMAINS Stat Box matching reference media_1787668891712 */}
          <div className="px-5 py-3 rounded-2xl bg-card-dark/95 border border-graphite flex items-center gap-4 shadow-xl">
            <div className="font-display font-bold text-5xl text-venom-cyan tracking-tight">
              48+
            </div>
            <div className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider leading-tight">
              PROJECTS<br />ACROSS DOMAINS
            </div>
          </div>
        </div>

        {/* Layout Split: Left Header & Featured Grid (9 Cols) + Right PROJECT IMPACT Box (3 Cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Area (9 Cols) */}
          <div className="lg:col-span-9 space-y-8">

            {/* 2x2 Featured Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => setSelectedProject(project)}
                  data-cursor="VIEW"
                  className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite overflow-hidden cursor-pointer hover:border-venom-cyan/90 transition-all duration-400 shadow-xl group flex flex-col justify-between"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite">
                    <Image
                      src={getProjectImage(project)}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-80" />
                    
                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-bio-dark/90 backdrop-blur-md border border-graphite font-mono text-[9px] text-venom-cyan uppercase tracking-wider font-bold">
                      {project.category}
                    </div>

                    <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-bio-dark/90 border border-graphite flex items-center justify-center text-symbiote-white group-hover:border-venom-cyan group-hover:text-venom-cyan transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-display text-xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs text-text-secondary line-clamp-2 leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-graphite flex items-center justify-between font-mono text-[10px] text-text-muted uppercase">
                      <span>{project.role}</span>
                      <span className="text-venom-cyan font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>CASE STUDY</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Column: PROJECT IMPACT HUD Box (3 Cols) (Matching Reference media_1787585083895.jpg) */}
          <div className="lg:col-span-3 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-6 shadow-xl lg:mt-4">
            <div className="flex items-center justify-between border-b border-graphite pb-3">
              <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase">
                // PROJECT IMPACT
              </span>
            </div>

            <div className="space-y-2">
              <div className="font-display text-5xl text-symbiote-white font-extrabold tracking-wide">
                48+
              </div>
              <div className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-wider">
                PROJECTS DELIVERED
              </div>
              <p className="font-sans text-xs text-text-secondary leading-relaxed">
                Across Industries & Domains including FinTech, Mobility, Healthcare, AI, and Logistics at HiddenBrains.
              </p>
            </div>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors pt-4 border-t border-graphite w-full"
            >
              <span>VIEW ALL →</span>
            </a>
          </div>

        </div>

      </div>

      {/* Case Study Full Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
