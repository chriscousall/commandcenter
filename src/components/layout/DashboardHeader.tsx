"use client";

import { useEffect, useState } from "react";
import { useSettingsStore } from "@/lib/store/settingsStore";
import { cn } from "@/lib/utils";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

const monoFont = { fontFamily: "var(--font-geist-mono)" };

const sizeConfig = {
  sm: { wrap: "px-3 pt-1.5 pb-0.5", title: "text-xs", sub: "text-[9px]", gap: "mt-0.5" },
  md: { wrap: "px-3 pt-2 pb-1", title: "text-sm", sub: "text-[10px]", gap: "mt-0.5" },
  lg: { wrap: "px-4 pt-3 pb-1.5", title: "text-base", sub: "text-[11px]", gap: "mt-1" },
};

export function DashboardHeader() {
  const userName = useSettingsStore((s) => s.userName);
  const headerSize = useSettingsStore((s) => s.headerSize);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = now.toLocaleTimeString([], { hour: "2-digit" });
  const minutes = now.toLocaleTimeString([], { minute: "2-digit" });
  const colonVisible = now.getSeconds() % 2 === 0;
  const date = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const week = getWeekNumber(now);
  const s = sizeConfig[headerSize];

  const greeting = userName
    ? `${getGreeting()}, ${userName}`
    : getGreeting();

  return (
    <div className={cn(s.wrap, "flex items-center justify-between")}>
      <h1
        className={cn(s.title, "font-semibold tracking-wide text-[var(--cc-accent)] animate-pulse-glow leading-none")}
        style={monoFont}
      >
        {greeting}
        <span
          className="inline-block ml-0.5 text-[var(--cc-accent)]"
          style={{ animation: "blink-cursor 1s step-end infinite" }}
        >
          _
        </span>
      </h1>

      <div className="text-right">
        <p
          className={cn(s.title, "font-semibold tracking-wide text-[var(--cc-accent)] animate-pulse-glow leading-none")}
          style={monoFont}
        >
          {hours}<span style={{ opacity: colonVisible ? 1 : 0 }}>:</span>{minutes}
        </p>
        <p className={cn(s.sub, "text-slate-400 tracking-wide", s.gap)}>
          {date} <span className="text-slate-600">|</span> Week {week}
        </p>
      </div>
    </div>
  );
}
