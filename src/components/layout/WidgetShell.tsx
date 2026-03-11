"use client";

import { Pin, PinOff, GripVertical, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface WidgetShellProps {
  id: string;
  pinned: boolean;
  onTogglePin: (id: string) => void;
  onRemove?: (id: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function WidgetShell({
  id,
  pinned,
  onTogglePin,
  onRemove,
  children,
  className,
}: WidgetShellProps) {
  return (
    <div className={cn("relative h-full group", className)}>
      {/* Control bar — visible on hover */}
      <div
        className={cn(
          "absolute top-2 right-2 z-20 flex items-center gap-1",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        )}
      >
        {/* Pin button */}
        <button
          onClick={() => onTogglePin(id)}
          className={cn(
            "flex items-center justify-center h-6 w-6 rounded-md text-xs transition-all",
            pinned
              ? "bg-[#00f5ff]/20 border border-[#00f5ff]/40 text-[#00f5ff]"
              : "bg-black/40 border border-white/10 text-slate-500 hover:text-[#00f5ff] hover:border-[#00f5ff]/30"
          )}
          title={pinned ? "Unpin widget" : "Pin widget (lock position & size)"}
        >
          {pinned ? <Pin className="h-3 w-3" /> : <PinOff className="h-3 w-3" />}
        </button>

        {/* Remove button */}
        {onRemove && (
          <button
            onClick={() => onRemove(id)}
            className="flex items-center justify-center h-6 w-6 rounded-md text-xs transition-all bg-black/40 border border-white/10 text-slate-500 hover:text-red-400 hover:border-red-400/30"
            title="Remove widget"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Drag handle — shown top-left on hover (only when not pinned) */}
      {!pinned && (
        <div
          className={cn(
            "drag-handle absolute top-2 left-2 z-20 cursor-grab active:cursor-grabbing",
            "flex items-center justify-center h-6 w-6 rounded-md",
            "bg-black/40 border border-white/10 text-slate-600",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-150",
            "hover:text-slate-400 hover:border-white/20"
          )}
          title="Drag to move"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </div>
      )}

      {/* Pinned indicator */}
      {pinned && (
        <div className="absolute top-2 left-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1 rounded-md bg-black/40 border border-[#00f5ff]/20 px-1.5 py-1">
            <Pin className="h-2.5 w-2.5 text-[#00f5ff]/50" />
            <span className="text-[9px] text-[#00f5ff]/50 uppercase tracking-wider">pinned</span>
          </div>
        </div>
      )}

      <div className="h-full overflow-auto">{children}</div>
    </div>
  );
}
