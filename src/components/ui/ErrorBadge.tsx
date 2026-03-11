import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface ErrorBadgeProps {
  message: string;
  className?: string;
}

export function ErrorBadge({ message, className }: ErrorBadgeProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 text-xs",
        "bg-red-950/40 border border-red-500/20 text-red-400",
        className
      )}
    >
      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function ErrorCard({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <ErrorBadge message={message} />
    </div>
  );
}
