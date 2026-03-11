import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClass = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-2",
    lg: "h-12 w-12 border-[3px]",
  }[size];

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-transparent border-t-[#00f5ff]",
        sizeClass,
        className
      )}
      style={{ borderTopColor: "#00f5ff" }}
    />
  );
}

export function LoadingCard({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <LoadingSpinner />
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}
