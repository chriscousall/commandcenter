"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Layout, LayoutItem } from "react-grid-layout";
import { getWidgetDef } from "@/lib/widgetRegistry";

export type WidgetId = string;

export interface WidgetMeta {
  id: string;
  pinned: boolean;
}

const BREAKPOINTS_KEYS = ["xl", "md", "sm", "xs"] as const;

interface DashboardStore {
  activeWidgets: WidgetMeta[];
  layouts: Record<string, Layout>;
  catalogOpen: boolean;

  setLayouts: (layouts: Record<string, Layout>) => void;
  togglePin: (id: string) => void;
  addWidget: (id: string) => void;
  removeWidget: (id: string) => void;
  toggleCatalog: () => void;
  resetDashboard: () => void;
}

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set) => ({
      activeWidgets: [],
      layouts: { xl: [], md: [], sm: [], xs: [] },
      catalogOpen: false,

      setLayouts: (layouts) => set({ layouts }),

      togglePin: (id) =>
        set((state) => ({
          activeWidgets: state.activeWidgets.map((m) =>
            m.id === id ? { ...m, pinned: !m.pinned } : m
          ),
        })),

      addWidget: (id) =>
        set((state) => {
          if (state.activeWidgets.some((w) => w.id === id)) return state;
          const def = getWidgetDef(id);
          if (!def) return state;

          const newMeta: WidgetMeta = { id, pinned: false };

          const colsMap: Record<string, number> = { xl: 12, md: 12, sm: 6, xs: 4 };
          const newLayouts: Record<string, Layout> = {};
          for (const bp of BREAKPOINTS_KEYS) {
            const cols = colsMap[bp];
            const w = Math.min(def.defaultSize.w, cols);
            const existing = (state.layouts[bp] as Layout) || [];

            // Find the bottom row and place next to existing items if space allows
            let x = 0;
            let y = 0;
            if (existing.length > 0) {
              const maxY = Math.max(...existing.map((it) => it.y));
              const bottomItems = existing.filter((it) => it.y === maxY);
              const rightEdge = Math.max(...bottomItems.map((it) => it.x + it.w));
              if (rightEdge + w <= cols) {
                x = rightEdge;
                y = maxY;
              } else {
                x = 0;
                y = Math.max(...existing.map((it) => it.y + it.h));
              }
            }

            const newItem: LayoutItem = {
              i: id,
              x,
              y,
              w,
              h: def.defaultSize.h,
              minW: def.defaultSize.minW,
              minH: def.defaultSize.minH,
            };
            newLayouts[bp] = [...existing, newItem];
          }

          return {
            activeWidgets: [...state.activeWidgets, newMeta],
            layouts: { ...state.layouts, ...newLayouts },
          };
        }),

      removeWidget: (id) =>
        set((state) => ({
          activeWidgets: state.activeWidgets.filter((w) => w.id !== id),
          layouts: Object.fromEntries(
            Object.entries(state.layouts).map(([bp, items]) => [
              bp,
              (items as Layout).filter((item) => item.i !== id),
            ])
          ),
        })),

      toggleCatalog: () =>
        set((state) => ({ catalogOpen: !state.catalogOpen })),

      resetDashboard: () =>
        set({ activeWidgets: [], layouts: { xl: [], md: [], sm: [], xs: [] } }),
    }),
    {
      name: "command-center-dashboard",
      version: 2,
      migrate: (persisted: unknown, version: number) => {
        if (version < 2) {
          // Old shape had widgetMeta and DEFAULT_LAYOUTS — start fresh
          return {
            activeWidgets: [],
            layouts: { xl: [], md: [], sm: [], xs: [] },
            catalogOpen: false,
          };
        }
        return persisted;
      },
      partialize: (state) => ({
        activeWidgets: state.activeWidgets,
        layouts: state.layouts,
      }),
    }
  )
);
