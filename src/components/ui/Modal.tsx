"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg";
  neonAccent?: "cyan" | "purple";
}

const maxWidthClass = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidth = "sm",
  neonAccent = "cyan",
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const accentText =
    neonAccent === "purple" ? "text-[#bf5fff]" : "text-[#00f5ff]";

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative w-full rounded-2xl border border-white/10 p-5 shadow-glass animate-fade-in max-h-[80vh] overflow-y-auto",
          maxWidthClass[maxWidth]
        )}
        style={{
          background:
            "linear-gradient(135deg, rgba(13,26,46,0.95) 0%, rgba(7,13,26,0.98) 100%)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className={cn(
              "text-sm font-semibold uppercase tracking-wider",
              accentText
            )}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}
