"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface TagFilterProps {
  tags: string[];
  activeFilters: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}

export function TagFilter({ tags, activeFilters, onToggle, onClear }: TagFilterProps) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 items-center">
      {tags.map((tag) => {
        const active = activeFilters.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider transition-all",
              active
                ? "bg-[#00f5ff]/15 border-[#00f5ff]/50 text-[#00f5ff] shadow-neon-sm"
                : "bg-white/5 border-white/10 text-slate-500 hover:border-white/20 hover:text-slate-400"
            )}
          >
            {tag}
          </button>
        );
      })}
      {activeFilters.length > 0 && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-slate-600 hover:text-slate-400 transition-colors"
        >
          <X className="h-2.5 w-2.5" />
          clear
        </button>
      )}
    </div>
  );
}
