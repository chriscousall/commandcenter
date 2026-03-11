"use client";

import { useState } from "react";
import { Settings, Plus } from "lucide-react";
import { SettingsPanel } from "./SettingsPanel";
import { useDashboardStore } from "@/lib/store/dashboardStore";

const btnClass =
  "flex items-center justify-center h-9 w-9 rounded-full bg-white/5 border border-white/10 text-slate-500 hover:text-[var(--cc-accent)] hover:border-[var(--cc-accent)]/30 hover:bg-white/10 backdrop-blur-sm transition-all shadow-lg";

export function SettingsCog() {
  const [open, setOpen] = useState(false);
  const toggleCatalog = useDashboardStore((s) => s.toggleCatalog);

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button onClick={toggleCatalog} className={btnClass} title="Add widget">
          <Plus className="h-4 w-4" />
        </button>
        <button onClick={() => setOpen(true)} className={btnClass} title="Settings">
          <Settings className="h-4 w-4" />
        </button>
      </div>
      <SettingsPanel open={open} onClose={() => setOpen(false)} />
    </>
  );
}
