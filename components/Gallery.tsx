"use client";

import { useMemo, useState } from "react";
import {
  ARCHIVE_CATEGORY_FILTERS,
  ArchiveCategoryFilter,
  getPublishedProjects,
  Project,
} from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import {
  ArrowRight,
  Search,
  X,
  Filter,
} from "lucide-react";

export default function Gallery() {
  const publishedProjects = useMemo(() => getPublishedProjects(), []);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ArchiveCategoryFilter>("All Projects");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedPlatform, setSelectedPlatform] = useState("ALL");

  const statuses = useMemo(
    () => [
      "ALL",
      ...Array.from(
        new Set(
          publishedProjects
            .map((p) => p.engagementStatus)
            .filter((s): s is NonNullable<typeof s> => Boolean(s))
        )
      ),
    ],
    [publishedProjects]
  );

  const platforms = useMemo(
    () => [
      "ALL",
      ...Array.from(new Set(publishedProjects.map((p) => p.platform).filter(Boolean))),
    ],
    [publishedProjects]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return publishedProjects.filter((p) => {
      if (selectedCategory !== "All Projects") {
        const matchesCat =
          p.categories?.includes(selectedCategory) ||
          p.category.toLowerCase().includes(selectedCategory.toLowerCase());
        if (!matchesCat) return false;
      }
      if (selectedStatus !== "ALL" && p.engagementStatus !== selectedStatus) {
        return false;
      }
      if (selectedPlatform !== "ALL" && p.platform !== selectedPlatform) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        p.title,
        p.publicAlias || "",
        p.category,
        ...(p.categories || []),
        p.engagementStatus || "",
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
    publishedProjects,
    selectedCategory,
    selectedStatus,
    selectedPlatform,
    normalizedQuery,
  ]);

  const totalMatches = filteredProjects.length;
  const totalRecords = publishedProjects.length;
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All Projects" ||
    selectedStatus !== "ALL" ||
    selectedPlatform !== "ALL";

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Projects");
    setSelectedStatus("ALL");
    setSelectedPlatform("ALL");
  };

  const archiveStats = [
    { value: "50+", label: "PORTFOLIO ARCHIVE" },
    {
      value: String(publishedProjects.filter((p) => p.featured).length).padStart(2, "0"),
      label: "PRIMARY CASE STUDIES",
    },
    { value: "8", label: "YEARS EXPERIENCE" },
    {
      value: String(publishedProjects.length).padStart(2, "0"),
      label: "PUBLISHED RECORDS",
    },
  ];

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 relative z-10 bg-obsidian/70 md:bg-obsidian/65 border-t border-graphite/50 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>08 // COMPLETE PROJECT ARCHIVE</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.92]">
              PROJECTS &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
                DELIVERY ARCHIVE
              </span>
            </h2>
            <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed">
              Search and filter selected case studies and supporting records by category, engagement status, and platform.
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors self-start md:self-auto"
          >
            <span>BACK TO CASE STUDIES</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Summary Metric Boxes */}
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

        {/* Search & Category Filter Control Panel */}
        <div className="rounded-2xl bg-card-dark/95 border border-graphite p-4 sm:p-6 space-y-4 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-venom-cyan absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
                placeholder="Search by project name, alias, category, role, or platform..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Primary Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-graphite/60">
            {ARCHIVE_CATEGORY_FILTERS.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition-colors border ${
                    isSelected
                      ? "bg-deep-blue/70 border-venom-cyan text-symbiote-white"
                      : "bg-bio-dark border-graphite text-text-secondary hover:border-venom-cyan/50 hover:text-symbiote-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Compact Secondary Filters (Engagement Status & Platform) */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-graphite/60">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[10px] text-text-secondary uppercase flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-venom-cyan" />
                FILTERS:
              </span>

              <select
                aria-label="Filter by engagement status"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-bio-dark border border-graphite font-mono text-[11px] text-symbiote-white focus:border-venom-cyan focus:outline-none"
              >
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {st === "ALL" ? "All Statuses" : st}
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
            <p className="font-sans text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
              No published case studies match the current search and filter combination.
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
                  // PUBLISHED ARCHIVE PROJECTS ({filteredProjects.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      variant="archive"
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
