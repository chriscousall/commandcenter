"use client";

import { Plus, Check } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { widgetRegistry } from "@/lib/widgetRegistry";
import { useDashboardStore } from "@/lib/store/dashboardStore";
import { cn } from "@/lib/utils";

export function WidgetCatalog() {
  const { activeWidgets, catalogOpen, toggleCatalog, addWidget } =
    useDashboardStore();

  const activeIds = new Set(activeWidgets.map((w) => w.id));

  return (
    <Drawer
      open={catalogOpen}
      onClose={toggleCatalog}
      title="Widget Catalog"
      width="sm"
    >
      <div className="flex flex-col gap-3">
        {widgetRegistry.map((def) => {
          const Icon = def.icon;
          const added = activeIds.has(def.id);

          return (
            <div
              key={def.id}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-3 transition-all",
                added
                  ? "border-white/5 bg-white/3 opacity-60"
                  : "border-white/10 bg-white/5 hover:border-[#00f5ff]/30 hover:bg-white/8"
              )}
            >
              <div
                className={cn(
                  "flex items-center justify-center h-9 w-9 rounded-lg shrink-0",
                  added
                    ? "bg-white/5 text-slate-600"
                    : "bg-[#00f5ff]/10 text-[#00f5ff]"
                )}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-200">
                  {def.name}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {def.description}
                </p>
              </div>
              {added ? (
                <span className="flex items-center gap-1 text-[10px] text-slate-600 shrink-0">
                  <Check className="h-3 w-3" />
                  Added
                </span>
              ) : (
                <button
                  onClick={() => addWidget(def.id)}
                  className="flex items-center gap-1 rounded-lg bg-[#00f5ff]/10 border border-[#00f5ff]/30 px-2.5 py-1.5 text-[10px] text-[#00f5ff] hover:bg-[#00f5ff]/20 transition-colors shrink-0"
                >
                  <Plus className="h-3 w-3" />
                  Add
                </button>
              )}
            </div>
          );
        })}
      </div>
    </Drawer>
  );
}
