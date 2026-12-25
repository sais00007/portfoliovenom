"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Project } from "@/data/portfolioData";
import { ArrowUpRight, ArrowRight, FolderKanban } from "lucide-react";

export function ProjectImageFrame({
  src,
  alt,
  sizes,
  classification,
}: {
  src: string;
  alt: string;
  sizes: string;
  classification?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/60 via-obsidian to-bio-dark flex flex-col items-center justify-center gap-2 text-venom-cyan/70 p-4 text-center">
        <FolderKanban className="w-8 h-8" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
          {(classification || "Illustrative Placeholder").toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-bio-dark via-card-dark to-obsidian animate-pulse"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={src.toLowerCase().endsWith(".svg")}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`object-cover object-center group-hover:scale-105 transition-all duration-700 brightness-90 group-hover:brightness-100 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

function getStatusBadgeClass(status?: string) {
  switch (status) {
    case "Phase 1 Delivered":
    case "Delivered":
      return "bg-emerald-950/70 border-emerald-500/50 text-emerald-300";
    case "Ongoing":
      return "bg-deep-blue/80 border-venom-cyan/60 text-venom-cyan";
    default:
      return "bg-bio-dark/90 border-graphite text-text-secondary";
  }
}

interface ProjectCardProps {
  project: Project;
  variant: "lead" | "featured" | "supporting" | "archive";
  index?: number;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({
  project,
  variant,
  index = 0,
  onSelect,
}: ProjectCardProps) {
  const categoryLabel =
    project.categories && project.categories.length > 0
      ? project.categories.join(" • ")
      : project.category;

  const statusLabel = project.engagementStatus || "Verified";
  const imageLabel = project.imageClassification || "Illustrative Placeholder";

  if (variant === "lead") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        onClick={() => onSelect(project)}
        data-cursor="VIEW"
        className="relative rounded-2xl bg-card-dark/95 border border-venom-cyan/50 hover:border-venom-cyan hover:shadow-[0_18px_46px_rgba(0,168,214,0.24)] transition-all duration-300 overflow-hidden cursor-pointer shadow-[0_12px_38px_rgba(0,168,214,0.12)] group grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[310px] lg:col-span-6 bg-obsidian overflow-hidden border-b lg:border-b-0 lg:border-r border-graphite">
          <ProjectImageFrame
            src={project.image}
            alt={project.title}
            sizes="(max-width: 1024px) 100vw, 50vw"
            classification={imageLabel}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card-dark/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-deep-blue/90 border border-venom-cyan font-mono text-[10px] text-symbiote-white uppercase tracking-wider font-bold">
              PRIMARY CASE STUDY
            </span>
            <span
              className={`px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider font-bold ${getStatusBadgeClass(
                statusLabel
              )}`}
            >
              {statusLabel}
            </span>
          </div>
          {project.image && (
            <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded bg-obsidian/85 border border-graphite font-mono text-[9px] text-text-secondary uppercase tracking-wider">
              {imageLabel}
            </span>
          )}
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-venom-cyan font-bold uppercase tracking-widest">
                #{project.number} // {categoryLabel}
              </span>
              <span className="w-8 h-8 rounded-full bg-bio-dark border border-venom-cyan/40 flex items-center justify-center text-venom-cyan group-hover:border-venom-cyan group-hover:bg-deep-blue/50 transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight">
                {project.title}
              </h3>
              {project.publicAlias && (
                <p className="font-mono text-[11px] text-venom-cyan/90 uppercase tracking-wider mt-0.5">
                  {project.publicAlias}
                </p>
              )}
            </div>

            <p className="font-sans text-sm text-symbiote-white/85 leading-relaxed line-clamp-3">
              {project.tagline}
            </p>
          </div>

          <div className="pt-4 border-t border-graphite flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-text-secondary uppercase">
            <span className="line-clamp-1">{project.role}</span>
            <span className="text-venom-cyan font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </motion.article>
    );
  }

  if (variant === "featured") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        onClick={() => onSelect(project)}
        data-cursor="VIEW"
        className="relative rounded-2xl bg-card-dark/95 border border-venom-cyan/35 overflow-hidden cursor-pointer hover:border-venom-cyan hover:shadow-[0_14px_36px_rgba(0,168,214,0.22)] hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_28px_rgba(0,168,214,0.08)] group flex flex-col justify-between"
      >
        <div className="h-0.5 w-full bg-gradient-to-r from-electric-blue via-venom-cyan to-electric-blue" />
        <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite">
          <ProjectImageFrame
            src={project.image}
            alt={project.title}
            sizes="(max-width: 768px) 100vw, 50vw"
            classification={imageLabel}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-85 pointer-events-none" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-0.5 rounded-full bg-deep-blue/90 border border-venom-cyan font-mono text-[9px] text-symbiote-white uppercase tracking-wider font-bold">
              PRIMARY CASE STUDY
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full border font-mono text-[9px] uppercase tracking-wider font-bold ${getStatusBadgeClass(
                statusLabel
              )}`}
            >
              {statusLabel}
            </span>
          </div>
          {project.image && (
            <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-obsidian/85 border border-graphite font-mono text-[9px] text-text-secondary uppercase tracking-wider">
              {imageLabel}
            </span>
          )}
          <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-bio-dark/90 border border-graphite flex items-center justify-center text-symbiote-white group-hover:border-venom-cyan group-hover:text-venom-cyan transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="font-mono text-[10px] text-venom-cyan/90 uppercase tracking-wider font-semibold">
              #{project.number} // {categoryLabel}
            </div>
            <div>
              <h3 className="font-display text-2xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors leading-tight line-clamp-2">
                {project.title}
              </h3>
              {project.publicAlias && (
                <p className="font-mono text-[10px] text-venom-cyan/90 uppercase tracking-wider mt-0.5">
                  {project.publicAlias}
                </p>
              )}
            </div>
            <p className="font-sans text-[13px] text-text-secondary line-clamp-2 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <div className="pt-3 border-t border-graphite flex items-center justify-between gap-2 font-mono text-[10px] text-text-secondary uppercase">
            <span className="truncate">{project.role}</span>
            <span className="text-venom-cyan font-bold flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
              <span>VIEW CASE STUDY</span>
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      data-cursor="VIEW"
      className="text-left rounded-2xl bg-card-dark/70 border border-graphite/85 hover:border-venom-cyan/70 hover:bg-card-dark/95 transition-all duration-200 overflow-hidden group flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan"
    >
      <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite/80">
        <ProjectImageFrame
          src={project.image}
          alt={project.title}
          sizes={variant === "archive" ? "(max-width: 640px) 100vw, 33vw" : "(max-width: 640px) 100vw, 33vw"}
          classification={imageLabel}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card-dark/90 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
          <span
            className={`px-2 py-0.5 rounded border font-mono text-[9px] uppercase font-bold ${getStatusBadgeClass(
              statusLabel
            )}`}
          >
            {statusLabel}
          </span>
        </div>
        {project.image && (
          <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-obsidian/85 border border-graphite font-mono text-[8px] text-text-secondary uppercase tracking-wider">
            {imageLabel}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 space-y-2.5 flex-1 flex flex-col justify-between w-full">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] text-venom-cyan/85 uppercase line-clamp-1">
            {categoryLabel}
          </p>
          <h4 className="font-display text-xl text-symbiote-white font-bold tracking-wide uppercase group-hover:text-venom-cyan transition-colors line-clamp-1">
            {project.title}
          </h4>
          {project.publicAlias && (
            <p className="font-mono text-[9px] text-venom-cyan/90 uppercase">
              {project.publicAlias}
            </p>
          )}
          <p className="font-sans text-xs text-text-secondary line-clamp-2 leading-relaxed">
            {project.tagline}
          </p>
        </div>

        <div className="pt-2.5 border-t border-graphite/60 flex items-center justify-between gap-2 font-mono text-[10px] text-text-secondary uppercase">
          <span className="truncate">{project.role}</span>
          <span className="text-venom-cyan font-bold flex items-center gap-1 shrink-0">
            <span>VIEW CASE STUDY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
