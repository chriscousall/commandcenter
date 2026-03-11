"use client";

import { useState } from "react";
import { MapPin, RotateCcw } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import {
  useSettingsStore,
  type HeaderSize,
} from "@/lib/store/settingsStore";
import { cn } from "@/lib/utils";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

const inputClass =
  "w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-[var(--cc-accent)]/40";

const HEADER_SIZES: { value: HeaderSize; label: string }[] = [
  { value: "sm", label: "S" },
  { value: "md", label: "M" },
  { value: "lg", label: "L" },
];

const DEFAULTS = {
  accentColor: "#ff8c00",
  backgroundColor: "#03060f",
  textColor: "#a8d8ea",
};

export function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const {
    userName,
    defaultLocation,
    apiKeys,
    headerSize,
    accentColor,
    backgroundColor,
    textColor,
    setUserName,
    setDefaultLocation,
    setApiKey,
    setHeaderSize,
    setAccentColor,
    setBackgroundColor,
    setTextColor,
  } = useSettingsStore();

  const [locLat, setLocLat] = useState(defaultLocation?.lat?.toString() ?? "");
  const [locLon, setLocLon] = useState(defaultLocation?.lon?.toString() ?? "");
  const [locName, setLocName] = useState(defaultLocation?.name ?? "");

  const handleSaveLocation = () => {
    const lat = parseFloat(locLat);
    const lon = parseFloat(locLon);
    if (!isNaN(lat) && !isNaN(lon) && locName.trim()) {
      setDefaultLocation({ lat, lon, name: locName.trim() });
    }
  };

  const handleClearLocation = () => {
    setDefaultLocation(null);
    setLocLat("");
    setLocLon("");
    setLocName("");
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLocLat(lat.toFixed(4));
        setLocLon(lon.toFixed(4));
        fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
        )
          .then((r) => r.json())
          .then((d) => {
            const city =
              d.address?.city ||
              d.address?.town ||
              d.address?.village ||
              d.address?.county;
            const state =
              d.address?.state_code || d.address?.country_code?.toUpperCase();
            if (city) setLocName(`${city}${state ? `, ${state}` : ""}`);
          })
          .catch(() => {});
      },
      () => {},
      { timeout: 8000 }
    );
  };

  const handleResetColors = () => {
    setAccentColor(DEFAULTS.accentColor);
    setBackgroundColor(DEFAULTS.backgroundColor);
    setTextColor(DEFAULTS.textColor);
  };

  return (
    <Modal open={open} onClose={onClose} title="Settings" maxWidth="md">
      {/* Appearance */}
      <section className="mb-5">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          Appearance
        </p>
        <div className="rounded-xl border border-white/8 bg-white/3 p-3 flex flex-col gap-3">
          {/* Header size */}
          <div>
            <label className="text-[10px] text-slate-400 mb-1.5 block">
              Header Size
            </label>
            <div className="flex gap-1.5">
              {HEADER_SIZES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setHeaderSize(s.value)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-[10px] font-medium transition-all border",
                    headerSize === s.value
                      ? "bg-[var(--cc-accent)]/15 border-[var(--cc-accent)]/40 text-[var(--cc-accent)]"
                      : "bg-white/5 border-white/10 text-slate-500 hover:text-slate-300 hover:bg-white/8"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="flex gap-3">
            <ColorPicker
              label="Accent / Glow"
              value={accentColor}
              onChange={setAccentColor}
            />
            <ColorPicker
              label="Background"
              value={backgroundColor}
              onChange={setBackgroundColor}
            />
            <ColorPicker
              label="Text"
              value={textColor}
              onChange={setTextColor}
            />
          </div>

          <button
            onClick={handleResetColors}
            className="flex items-center gap-1 self-start rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-slate-500 hover:text-slate-300 transition-colors"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            Reset to defaults
          </button>
        </div>
      </section>

      {/* Profile */}
      <section className="mb-5">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          Profile
        </p>
        <div className="rounded-xl border border-white/8 bg-white/3 p-3">
          <label className="text-[10px] text-slate-400 mb-1 block">Name</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
      </section>

      {/* Default Location */}
      <section className="mb-5">
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          Default Location
        </p>
        <div className="rounded-xl border border-white/8 bg-white/3 p-3 flex flex-col gap-2">
          <input
            type="text"
            value={locName}
            onChange={(e) => setLocName(e.target.value)}
            placeholder="City name (e.g. New York, NY)"
            className={inputClass}
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={locLat}
              onChange={(e) => setLocLat(e.target.value)}
              placeholder="Latitude"
              className={inputClass}
            />
            <input
              type="text"
              value={locLon}
              onChange={(e) => setLocLon(e.target.value)}
              placeholder="Longitude"
              className={inputClass}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleUseCurrentLocation}
              className="flex items-center gap-1 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-[10px] text-slate-400 hover:text-[var(--cc-accent)] hover:border-[var(--cc-accent)]/30 transition-colors"
            >
              <MapPin className="h-3 w-3" />
              Use current location
            </button>
            <button
              onClick={handleSaveLocation}
              className="rounded-lg bg-[var(--cc-accent)]/10 border-[var(--cc-accent)]/30 border px-3 py-1.5 text-[10px] text-[var(--cc-accent)] hover:bg-[var(--cc-accent)]/20 transition-colors"
            >
              Save
            </button>
            {defaultLocation && (
              <button
                onClick={handleClearLocation}
                className="rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-[10px] text-slate-500 hover:text-red-400 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* API Keys */}
      <section>
        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
          API Keys
        </p>
        <div className="rounded-xl border border-white/8 bg-white/3 p-3">
          <label className="text-[10px] text-slate-400 mb-1 block">
            Alpha Vantage API Key
          </label>
          <input
            type="password"
            value={apiKeys.alphaVantage}
            onChange={(e) => setApiKey("alphaVantage", e.target.value)}
            placeholder="Enter API key"
            className={inputClass}
          />
          <p className="text-[9px] text-slate-600 mt-1">
            Optional — used for stock price data. Get a free key at
            alphavantage.co
          </p>
        </div>
      </section>
    </Modal>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex-1">
      <label className="text-[10px] text-slate-400 mb-1.5 block">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 w-7 rounded-md border border-white/10 bg-transparent cursor-pointer [&::-webkit-color-swatch-wrapper]:p-0.5 [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-none"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 rounded-lg bg-white/5 border border-white/10 px-2 py-1 text-[10px] text-slate-300 font-mono focus:outline-none focus:border-[var(--cc-accent)]/40 uppercase"
        />
      </div>
    </div>
  );
}
