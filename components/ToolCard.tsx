"use client";

import {
  FolderKanban,
  BookOpen,
  Shapes,
  Workflow,
  MonitorCheck,
  Braces,
  CheckSquare,
  Wrench,
} from "lucide-react";
import type { ResolvedTool } from "@/data/toolsData";

const fallbackIconMap = {
  FolderKanban,
  BookOpen,
  Shapes,
  Workflow,
  MonitorCheck,
  Braces,
  CheckSquare,
  Wrench,
};

interface ToolCardProps {
  tool: ResolvedTool;
  variant: "featured" | "compact";
}

export default function ToolCard({ tool, variant }: ToolCardProps) {
  const FallbackIcon =
    fallbackIconMap[tool.fallbackIcon as keyof typeof fallbackIconMap] || Wrench;

  if (variant === "featured") {
    return (
      <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-4 sm:p-5 hover:border-venom-cyan/70 hover:shadow-[0_10px_28px_rgba(0,168,214,0.14)] transition-all duration-200 shadow-xl group flex flex-col justify-between gap-3.5 h-full">
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-obsidian border border-graphite/90 group-hover:border-venom-cyan/50 p-2.5 flex items-center justify-center shrink-0 transition-colors">
            {tool.logo ? (
              <img
                src={tool.logo}
                alt={`${tool.name} logo`}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            ) : (
              <FallbackIcon className="w-5 h-5 text-venom-cyan" />
            )}
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-venom-cyan/70 group-hover:bg-venom-cyan mt-1.5 shrink-0 transition-colors" />
        </div>

        <div className="space-y-1.5 flex-1">
          <h4 className="font-display text-xl sm:text-2xl text-symbiote-white font-bold tracking-wide leading-tight group-hover:text-venom-cyan transition-colors break-words">
            {tool.name}
          </h4>
          {tool.description && (
            <p className="font-sans text-xs sm:text-[13px] text-text-secondary leading-relaxed">
              {tool.description}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-obsidian/90 border border-graphite hover:border-venom-cyan/55 px-3 py-2.5 inline-flex items-center gap-2.5 transition-colors max-w-full group">
      <div className="w-6 h-6 rounded-md bg-bio-dark border border-graphite/80 group-hover:border-venom-cyan/40 p-1 flex items-center justify-center shrink-0 transition-colors">
        {tool.logo ? (
          <img
            src={tool.logo}
            alt={`${tool.name} logo`}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        ) : (
          <FallbackIcon className="w-3.5 h-3.5 text-venom-cyan" />
        )}
      </div>
      <span className="font-sans text-xs sm:text-[13px] font-medium text-symbiote-white/95 group-hover:text-venom-cyan transition-colors leading-snug break-words">
        {tool.name}
      </span>
    </div>
  );
}
