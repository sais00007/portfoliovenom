"use client";

import {
  Kanban,
  FileText,
  PenTool,
  Terminal,
  Sparkles,
  Layers,
} from "lucide-react";

const categoryIconMap = {
  Kanban,
  FileText,
  PenTool,
  Terminal,
  Sparkles,
  Layers,
};

interface CategoryCardProps {
  number: string;
  name: string;
  icon: string;
  count: number;
  isActive: boolean;
  onSelect: () => void;
}

export default function CategoryCard({
  number,
  name,
  icon,
  count,
  isActive,
  onSelect,
}: CategoryCardProps) {
  const IconComp =
    categoryIconMap[icon as keyof typeof categoryIconMap] || Kanban;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`w-full text-left rounded-2xl border p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
        isActive
          ? "bg-bio-dark border-venom-cyan text-symbiote-white shadow-[0_0_20px_rgba(0,168,214,0.2)]"
          : "bg-card-dark/90 border-graphite text-text-secondary hover:border-venom-cyan/50 hover:text-symbiote-white"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
            isActive
              ? "bg-obsidian border-venom-cyan text-venom-cyan"
              : "bg-obsidian border-graphite text-text-muted"
          }`}
        >
          <IconComp className="w-4 h-4" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <div
            className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
              isActive ? "text-venom-cyan" : "text-text-muted"
            }`}
          >
            CATEGORY {number}
          </div>
          <div className="font-sans text-xs sm:text-[13px] font-semibold leading-snug text-symbiote-white break-words">
            {name}
          </div>
        </div>
      </div>

      <span
        className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border shrink-0 transition-colors ${
          isActive
            ? "bg-obsidian border-venom-cyan/60 text-venom-cyan"
            : "bg-obsidian border-graphite text-text-secondary"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
