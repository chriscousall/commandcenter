"use client";

import { LayoutGrid, Plus } from "lucide-react";
import { useDashboardStore } from "@/lib/store/dashboardStore";

export function EmptyState() {
  const toggleCatalog = useDashboardStore((s) => s.toggleCatalog);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="flex flex-col items-center gap-3">
        <LayoutGrid className="h-12 w-12 text-[#00f5ff]/30" />
        <h2 className="text-lg font-semibold text-slate-300 tracking-wide">
          Your dashboard is empty
        </h2>
        <p className="text-sm text-slate-500">
          Add widgets to get started
        </p>
      </div>
      <button
        onClick={toggleCatalog}
        className="flex items-center gap-2 rounded-xl bg-[#00f5ff]/10 border border-[#00f5ff]/30 px-5 py-2.5 text-sm text-[#00f5ff] hover:bg-[#00f5ff]/20 transition-colors"
      >
        <Plus className="h-4 w-4" />
        Add Widget
      </button>
    </div>
  );
}
