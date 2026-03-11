"use client";

import { Suspense, useCallback } from "react";
import { ResponsiveGridLayout, useContainerWidth, noCompactor } from "react-grid-layout";
import type { Layout, ResponsiveLayouts } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

import { useDashboardStore } from "@/lib/store/dashboardStore";
import { getWidgetDef } from "@/lib/widgetRegistry";
import { WidgetShell } from "./WidgetShell";
import { EmptyState } from "./EmptyState";
import { WidgetCatalog } from "./WidgetCatalog";
import { LoadingCard } from "@/components/ui/LoadingSpinner";

const BREAKPOINTS = { xl: 1280, md: 768, sm: 480, xs: 0 };
const COLS = { xl: 12, md: 12, sm: 6, xs: 4 };
const ROW_HEIGHT = 60;

export function DashboardLayout() {
  const { activeWidgets, layouts, setLayouts, togglePin, removeWidget } =
    useDashboardStore();
  const { width, containerRef } = useContainerWidth({ initialWidth: 1280 });

  const handleLayoutChange = useCallback(
    (_currentLayout: Layout, allLayouts: ResponsiveLayouts) => {
      setLayouts(allLayouts as Record<string, Layout>);
    },
    [setLayouts]
  );

  // Merge pinned state as `static` into each layout item
  const pinnedIds = new Set(
    activeWidgets.filter((m) => m.pinned).map((m) => m.id)
  );

  const mergedLayouts: ResponsiveLayouts = Object.fromEntries(
    Object.entries(layouts).map(([bp, items]) => [
      bp,
      (items as Layout).map((item) =>
        pinnedIds.has(item.i)
          ? { ...item, static: true, isDraggable: false, isResizable: false }
          : { ...item, static: false, isDraggable: true, isResizable: true }
      ),
    ])
  );

  return (
    <>
      <WidgetCatalog />
      {activeWidgets.length === 0 ? (
        <EmptyState />
      ) : (
        <div ref={containerRef} className="w-full">
          <ResponsiveGridLayout
            width={width}
            layouts={mergedLayouts}
            breakpoints={BREAKPOINTS}
            cols={COLS}
            rowHeight={ROW_HEIGHT}
            margin={[12, 12]}
            containerPadding={[12, 12]}
            onLayoutChange={handleLayoutChange}
            compactor={noCompactor}
            dragConfig={{ handle: ".drag-handle", threshold: 3 }}
            resizeConfig={{ handles: ["se"] }}
            autoSize
          >
            {activeWidgets.map(({ id, pinned }) => {
              const def = getWidgetDef(id);
              if (!def) return null;
              const Component = def.component;

              return (
                <div
                  key={id}
                  style={{ overflow: "hidden" }}
                  className="animate-scale-in"
                >
                  <WidgetShell
                    id={id}
                    pinned={pinned}
                    onTogglePin={togglePin}
                    onRemove={removeWidget}
                  >
                    <Suspense fallback={<LoadingCard label="Loading widget…" />}>
                      <Component />
                    </Suspense>
                  </WidgetShell>
                </div>
              );
            })}
          </ResponsiveGridLayout>
        </div>
      )}
    </>
  );
}
