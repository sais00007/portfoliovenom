"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  galleryItems,
  GalleryItem,
  getUniqueProjects,
  Project,
} from "@/data/portfolioData";
import Lightbox from "./Lightbox";
import ProjectModal from "./ProjectModal";
import {
  Maximize2,
  ArrowRight,
  Search,
  X,
  FolderKanban,
  Filter,
} from "lucide-react";

type ArchiveMode = "ALL" | "PROJECTS" | "ARTIFACTS";

function SafeArchiveImage({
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
      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/50 via-obsidian to-bio-dark flex flex-col items-center justify-center gap-2 text-venom-cyan/70">
        <FolderKanban className="w-7 h-7" />
        <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
          ARCHIVE RECORD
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
      className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
    />
  );
}

export default function Gallery() {
  const uniqueProjects = useMemo(() => getUniqueProjects(), []);

  const [selectedArtifact, setSelectedArtifact] = useState<GalleryItem | null>(
    null
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [archiveMode, setArchiveMode] = useState<ArchiveMode>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("ALL");
  const [selectedPlatform, setSelectedPlatform] = useState("ALL");
  const [selectedArtifactCategory, setSelectedArtifactCategory] =
    useState("ALL");

  const industries = useMemo(
    () => [
      "ALL",
      ...Array.from(new Set(uniqueProjects.map((p) => p.industry).filter(Boolean))),
    ],
    [uniqueProjects]
  );

  const platforms = useMemo(
    () => [
      "ALL",
      ...Array.from(new Set(uniqueProjects.map((p) => p.platform).filter(Boolean))),
    ],
    [uniqueProjects]
  );

  const artifactCategories = useMemo(
    () => [
      "ALL",
      ...Array.from(new Set(galleryItems.map((i) => i.category))),
    ],
    []
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    if (archiveMode === "ARTIFACTS" || selectedArtifactCategory !== "ALL") {
      return [];
    }
    return uniqueProjects.filter((p) => {
      if (selectedIndustry !== "ALL" && p.industry !== selectedIndustry) {
        return false;
      }
      if (selectedPlatform !== "ALL" && p.platform !== selectedPlatform) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        p.title,
        p.category,
        p.industry,
        p.platform,
        p.role,
        p.tagline,
        ...p.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [
    archiveMode,
    uniqueProjects,
    selectedIndustry,
    selectedPlatform,
    selectedArtifactCategory,
    normalizedQuery,
  ]);

  const filteredArtifacts = useMemo(() => {
    if (
      archiveMode === "PROJECTS" ||
      selectedIndustry !== "ALL" ||
      selectedPlatform !== "ALL"
    ) {
      return [];
    }
    return galleryItems.filter((item) => {
      if (
        selectedArtifactCategory !== "ALL" &&
        item.category !== selectedArtifactCategory
      ) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = `${item.title} ${item.category} ${item.description}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [
    archiveMode,
    selectedIndustry,
    selectedPlatform,
    selectedArtifactCategory,
    normalizedQuery,
  ]);

  const totalMatches = filteredProjects.length + filteredArtifacts.length;
  const totalRecords = uniqueProjects.length + galleryItems.length;
  const hasActiveFilters =
    archiveMode !== "ALL" ||
    searchQuery.trim() !== "" ||
    selectedIndustry !== "ALL" ||
    selectedPlatform !== "ALL" ||
    selectedArtifactCategory !== "ALL";

  const clearFilters = () => {
    setArchiveMode("ALL");
    setSearchQuery("");
    setSelectedIndustry("ALL");
    setSelectedPlatform("ALL");
    setSelectedArtifactCategory("ALL");
  };

  const archiveStats = [
    { value: String(uniqueProjects.length).padStart(2, "0"), label: "DOCUMENTED PROJECTS" },
    { value: String(industries.length - 1).padStart(2, "0"), label: "INDUSTRY DOMAINS" },
    { value: "7+", label: "YEARS AT HIDDENBRAINS" },
    { value: String(galleryItems.length).padStart(2, "0"), label: "DELIVERY ARTIFACTS" },
  ];

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 lg:py-28 relative z-10 bg-obsidian/65 md:bg-obsidian/60 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>08 // COMPLETE ARCHIVE &amp; ARTIFACTS</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              PROJECTS &amp;<br />
              DELIVERY ARCHIVE
            </h2>
            <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-xl">
              Search and filter verified case records, product workflows, requirement specs, and governance artifacts across industries.
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors self-start md:self-auto"
          >
            <span>BACK TO FEATURED</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Dynamic Verified Metric Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {archiveStats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-6 rounded-2xl bg-card-dark/95 border border-graphite space-y-1 text-center shadow-xl"
            >
              <div className="font-display text-3xl sm:text-5xl text-symbiote-white font-extrabold tracking-wide">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filter Control Panel */}
        <div className="rounded-2xl bg-card-dark/95 border border-graphite p-4 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-venom-cyan absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects and artifacts"
                placeholder="Search by project name, industry, role, or tool (e.g. Jira, AI, FinTech)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors"
              />
            </div>

            {/* Archive Scope Switcher + Record Count */}
            <div className="flex flex-wrap items-center justify-between md:justify-end gap-2">
              {(["ALL", "PROJECTS", "ARTIFACTS"] as ArchiveMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setArchiveMode(mode)}
                  className={`px-3 py-2 rounded-xl font-mono text-[11px] font-bold tracking-wider uppercase border transition-colors ${
                    archiveMode === mode
                      ? "bg-deep-blue/60 border-venom-cyan text-symbiote-white"
                      : "bg-bio-dark border-graphite text-text-secondary hover:border-venom-cyan/50"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Real Data-Driven Filter Dropdowns / Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-graphite/60">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] text-text-muted uppercase flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-venom-cyan" />
                FILTERS:
              </span>

              {archiveMode !== "ARTIFACTS" && (
                <>
                  <select
                    aria-label="Filter by industry"
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-bio-dark border border-graphite font-mono text-[11px] text-symbiote-white focus:border-venom-cyan focus:outline-none"
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind === "ALL" ? "All Industries" : ind}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by platform"
                    value={selectedPlatform}
                    onChange={(e) => setSelectedPlatform(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-bio-dark border border-graphite font-mono text-[11px] text-symbiote-white focus:border-venom-cyan focus:outline-none"
                  >
                    {platforms.map((plat) => (
                      <option key={plat} value={plat}>
                        {plat === "ALL" ? "All Platforms" : plat}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {archiveMode !== "PROJECTS" && (
                <select
                  aria-label="Filter artifacts by category"
                  value={selectedArtifactCategory}
                  onChange={(e) => setSelectedArtifactCategory(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-bio-dark border border-graphite font-mono text-[11px] text-symbiote-white focus:border-venom-cyan focus:outline-none"
                >
                  {artifactCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "ALL" ? "All Artifact Types" : cat}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-text-secondary">
                SHOWING <strong className="text-venom-cyan">{totalMatches}</strong> OF {totalRecords}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-bio-dark border border-venom-cyan/50 font-mono text-[10px] text-venom-cyan hover:text-symbiote-white uppercase transition-colors"
                >
                  <X className="w-3 h-3" />
                  <span>CLEAR</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Empty Search / Filter State */}
        {totalMatches === 0 ? (
          <div className="rounded-2xl bg-card-dark/90 border border-graphite p-10 text-center space-y-4">
            <p className="font-display text-2xl text-symbiote-white uppercase">
              No Matching Records Found
            </p>
            <p className="font-sans text-xs text-text-secondary max-w-md mx-auto">
              Try adjusting your search keywords or resetting active industry, platform, and category filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl bg-deep-blue/60 border border-venom-cyan font-mono text-xs text-symbiote-white uppercase tracking-wider hover:brightness-110 transition-all"
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Filtered Project Records */}
            {filteredProjects.length > 0 && (
              <div className="space-y-4">
                <div className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                  // CASE RECORDS ({filteredProjects.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left rounded-2xl bg-card-dark/90 border border-graphite hover:border-venom-cyan/75 transition-all overflow-hidden group flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan"
                    >
                      <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden border-b border-graphite">
                        <SafeArchiveImage
                          src={project.image}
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
                          <h3 className="font-display text-lg text-symbiote-white font-bold uppercase group-hover:text-venom-cyan transition-colors line-clamp-2 leading-tight">
                            {project.title}
                          </h3>
                          <p className="font-sans text-[11px] text-text-secondary line-clamp-2">
                            {project.tagline}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-graphite/60 flex items-center justify-between gap-2 font-mono text-[10px] text-text-muted">
                          <span className="truncate">{project.platform}</span>
                          <span className="text-venom-cyan font-bold shrink-0">
                            INSPECT →
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Filtered Visual Artifacts */}
            {filteredArtifacts.length > 0 && (
              <div className="space-y-4">
                <div className="font-mono text-xs text-venom-cyan font-bold uppercase tracking-widest">
                  // VISUAL &amp; GOVERNANCE ARTIFACTS ({filteredArtifacts.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredArtifacts.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      onClick={() => setSelectedArtifact(item)}
                      data-cursor="ZOOM"
                      className="group relative rounded-2xl bg-card-dark/90 border border-graphite overflow-hidden cursor-pointer hover:border-venom-cyan/80 transition-all duration-300 shadow-xl flex flex-col justify-between"
                    >
                      <div className={`relative w-full ${item.aspect} bg-obsidian overflow-hidden`}>
                        <SafeArchiveImage
                          src={item.imageUrl}
                          alt={item.title}
                          sizes="(max-width: 1200px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-80" />
                        <div className="absolute inset-0 flex items-center justify-center bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="p-3.5 rounded-full bg-deep-blue text-symbiote-white shadow-2xl border border-venom-cyan">
                            <Maximize2 className="w-5 h-5 text-venom-cyan" />
                          </div>
                        </div>
                      </div>

                      <div className="p-5 space-y-1.5 bg-card-dark relative z-10">
                        <span className="inline-block font-mono text-[9px] text-venom-cyan font-bold uppercase tracking-widest bg-deep-blue/40 border border-venom-cyan/40 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                        <h3 className="font-display text-xl text-symbiote-white group-hover:text-venom-cyan transition-colors line-clamp-2 leading-tight">
                          {item.title}
                        </h3>
                        <p className="font-sans text-[11px] text-text-secondary line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Modal Overlay */}
      <Lightbox
        item={selectedArtifact}
        items={filteredArtifacts}
        onClose={() => setSelectedArtifact(null)}
        onNavigate={(newItem) => setSelectedArtifact(newItem)}
      />

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
