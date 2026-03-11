"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/lib/store/settingsStore";

function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return "0, 245, 255";
  return `${r}, ${g}, ${b}`;
}

export function ThemeApplicator() {
  const { accentColor, backgroundColor, textColor } = useSettingsStore();

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--cc-accent", accentColor);
    root.style.setProperty("--cc-accent-rgb", hexToRgb(accentColor));
    root.style.setProperty("--cc-bg", backgroundColor);
    root.style.setProperty("--cc-text", textColor);
  }, [accentColor, backgroundColor, textColor]);

  return null;
}
