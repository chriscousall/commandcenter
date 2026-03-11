import { cn } from "@/lib/utils";

interface NeonBadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "purple" | "green" | "red";
  className?: string;
  pulse?: boolean;
}

const variantStyles = {
  cyan: "bg-cyan-950/40 border-[#00f5ff]/30 text-[#00f5ff]",
  purple: "bg-purple-950/40 border-[#bf5fff]/30 text-[#bf5fff]",
  green: "bg-green-950/40 border-green-400/30 text-green-400",
  red: "bg-red-950/40 border-red-400/30 text-red-400",
};

export function NeonBadge({
  children,
  variant = "cyan",
  className,
  pulse = false,
}: NeonBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
        variantStyles[variant],
        pulse && "animate-pulse-glow",
        className
      )}
    >
      {children}
    </span>
  );
}
