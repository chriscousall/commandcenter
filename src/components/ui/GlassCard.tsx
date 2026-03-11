import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  titleIcon?: ReactNode;
  neonAccent?: "cyan" | "purple";
  hero?: boolean;
}

export function GlassCard({
  children,
  className,
  title,
  titleIcon,
  neonAccent = "cyan",
  hero = false,
}: GlassCardProps) {
  const accentColor =
    neonAccent === "purple"
      ? "rgba(191, 95, 255, 0.5)"
      : "rgba(0, 245, 255, 0.5)";

  const accentGlow =
    neonAccent === "purple"
      ? "rgba(191, 95, 255, 0.12)"
      : "rgba(0, 245, 255, 0.12)";

  const accentTextClass =
    neonAccent === "purple" ? "text-[#bf5fff]" : "text-[#00f5ff]";

  return (
    <div
      className={cn(
        "relative rounded-2xl overflow-hidden animate-fade-in",
        "backdrop-blur-glass shadow-glass",
        "border border-white/[0.08]",
        hero && "border-white/[0.14]",
        className
      )}
      style={{
        background: hero
          ? `linear-gradient(135deg, rgba(18,30,55,0.85) 0%, rgba(10,16,34,0.95) 100%)`
          : `linear-gradient(135deg, rgba(13,26,46,0.75) 0%, rgba(7,13,26,0.9) 100%)`,
        boxShadow: hero
          ? `0 8px 48px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.07) inset, 0 0 80px -20px ${accentGlow}`
          : undefined,
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}${hero ? "cc" : "80"}, transparent)`,
        }}
      />

      {title && (
        <div className="flex items-center gap-2 px-4 pt-4 pb-2">
          {titleIcon && (
            <span className={cn("text-sm", accentTextClass)}>{titleIcon}</span>
          )}
          <h2
            className={cn(
              "text-xs font-semibold uppercase tracking-widest",
              accentTextClass,
              hero && "text-sm"
            )}
            style={{ fontFamily: "var(--font-geist-mono)" }}
          >
            {title}
          </h2>
        </div>
      )}

      <div className={cn(title ? "px-4 pb-4" : "p-4")}>{children}</div>
    </div>
  );
}
