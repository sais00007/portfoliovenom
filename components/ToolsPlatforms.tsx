"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  toolCategories,
  resolveToolPlacement,
  getCategoryUniqueToolCount,
} from "@/data/toolsData";
import CategoryCard from "./CategoryCard";
import ToolCard from "./ToolCard";

export default function ToolsPlatforms() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    toolCategories[0].id
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of toolCategories) {
      counts[cat.id] = getCategoryUniqueToolCount(cat);
    }
    return counts;
  }, []);

  const activeCategory =
    toolCategories.find((c) => c.id === selectedCategoryId) || toolCategories[0];

  const featuredTools = activeCategory.featured.map(resolveToolPlacement);
  const additionalTools = activeCategory.additional.map(resolveToolPlacement);

  const featuredGridCols =
    featuredTools.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <div id="tools" className="pt-14 sm:pt-16 border-t border-graphite/60 space-y-8 sm:space-y-10 scroll-mt-24">
      {/* 1-3: Section Number/Eyebrow, Main Heading, Supporting Description */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
            <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
            <span>06 // TOOLING STACK</span>
          </div>
          <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-symbiote-white tracking-tight uppercase leading-[0.94]">
            TOOLS &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-venom-cyan to-electric-blue">
              WORKSPACE PLATFORMS
            </span>
          </h3>
        </div>

        <p className="font-sans text-sm text-text-secondary max-w-md leading-relaxed">
          Platforms and tools I use across business analysis, product planning, technical collaboration and project delivery.
        </p>
      </div>

      {/* 4: Category Navigation (6 Selectable Controls) */}
      <div
        aria-label="Tool categories"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {toolCategories.map((cat) => (
          <CategoryCard
            key={cat.id}
            number={cat.number}
            name={cat.name}
            icon={cat.icon}
            count={categoryCounts[cat.id] || 0}
            isActive={cat.id === activeCategory.id}
            onSelect={() => setSelectedCategoryId(cat.id)}
          />
        ))}
      </div>

      {/* 5 & 6: Active Category Showcase (Featured + Additional / Subgroups) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="space-y-7 sm:space-y-8"
        >
          {/* Featured Tools Grid (Categories 01-05) */}
          {featuredTools.length > 0 && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-bold text-venom-cyan uppercase tracking-widest">
                  // FEATURED {activeCategory.name}
                </span>
                <span className="font-mono text-[11px] text-text-secondary">
                  {featuredTools.length} CORE PLATFORMS
                </span>
              </div>

              <div
                className={`grid grid-cols-2 md:grid-cols-2 ${featuredGridCols} gap-3 sm:gap-4 lg:gap-5 items-stretch`}
              >
                {featuredTools.map((tool) => (
                  <ToolCard key={tool.key} tool={tool} variant="featured" />
                ))}
              </div>
            </div>
          )}

          {/* Additional Tools Compact Group (Categories 01-05) */}
          {additionalTools.length > 0 && (
            <div className="rounded-2xl bg-card-dark/90 border border-graphite p-5 sm:p-6 space-y-3.5 shadow-xl">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-bold text-text-secondary uppercase tracking-widest">
                  // ADDITIONAL TOOLS IN {activeCategory.name}
                </span>
                <span className="font-mono text-[10px] text-venom-cyan">
                  {additionalTools.length} TOOLS
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {additionalTools.map((tool) => (
                  <ToolCard key={tool.key} tool={tool} variant="compact" />
                ))}
              </div>
            </div>
          )}

          {/* Organized Subgroups (Category 06) */}
          {activeCategory.subgroups && activeCategory.subgroups.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-bold text-venom-cyan uppercase tracking-widest">
                  // {activeCategory.name}
                </span>
                <span className="font-mono text-[11px] text-text-secondary">
                  {activeCategory.subgroups.length} WORKSPACE GROUPS
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
                {activeCategory.subgroups.map((group) => (
                  <div
                    key={group.id}
                    className={`${
                      group.spanFullOnDesktop ? "lg:col-span-2" : ""
                    } rounded-2xl bg-card-dark/95 border border-graphite p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-start`}
                  >
                    <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-graphite/70">
                      <h4 className="font-display text-xl sm:text-2xl text-symbiote-white font-bold tracking-wide leading-tight">
                        {group.title}
                      </h4>
                      <span className="font-mono text-[11px] text-venom-cyan font-bold shrink-0">
                        {group.items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((item) => (
                        <ToolCard
                          key={item.id}
                          tool={resolveToolPlacement(item)}
                          variant="compact"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
