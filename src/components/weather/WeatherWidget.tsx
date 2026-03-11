"use client";

import { useEffect, useState } from "react";
import { Cloud, Droplets, Wind, Thermometer } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { LoadingCard } from "@/components/ui/LoadingSpinner";
import { ErrorCard } from "@/components/ui/ErrorBadge";
import { ForecastRow } from "./ForecastRow";
import { useWeather } from "@/lib/hooks/useWeather";
import { useElementSize } from "@/lib/hooks/useElementSize";
import { getWeatherInfo } from "@/lib/api/weather";
import { useSettingsStore } from "@/lib/store/settingsStore";

export function WeatherWidget() {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locationName, setLocationName] = useState<string | undefined>();
  const { ref, size } = useElementSize<HTMLDivElement>();
  const defaultLocation = useSettingsStore((s) => s.defaultLocation);

  const fallbackCoords = defaultLocation
    ? { lat: defaultLocation.lat, lon: defaultLocation.lon }
    : { lat: 40.7128, lon: -74.006 };
  const fallbackName = defaultLocation
    ? defaultLocation.name
    : "New York, NY (default)";

  useEffect(() => {
    if (!navigator.geolocation) {
      setCoords(fallbackCoords);
      setLocationName(fallbackName);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`
        )
          .then((r) => r.json())
          .then((d) => {
            const city = d.address?.city || d.address?.town || d.address?.village || d.address?.county;
            const state = d.address?.state_code || d.address?.country_code?.toUpperCase();
            if (city) setLocationName(`${city}${state ? `, ${state}` : ""}`);
          })
          .catch(() => {});
      },
      () => {
        setCoords(fallbackCoords);
        setLocationName(fallbackName);
      },
      { timeout: 8000 }
    );
  }, []);

  const { data, error, isLoading } = useWeather(coords?.lat ?? null, coords?.lon ?? null);

  const h = size.height;
  // Size tiers based on widget height
  const isTiny   = h > 0 && h < 160;   // icon + temp only
  const isSmall  = h >= 160 && h < 240; // + condition + location
  const isMedium = h >= 240 && h < 340; // + feels like, humidity, wind
  const isLarge  = h >= 340;            // + 7-day forecast

  const info = data ? getWeatherInfo(data.current.weatherCode) : null;

  return (
    <GlassCard
      title={isTiny ? undefined : "Weather"}
      titleIcon={isTiny ? undefined : <Cloud className="h-3.5 w-3.5" />}
      className="h-full"
    >
      <div ref={ref} className="h-full">
        {!coords || isLoading ? (
          <LoadingCard label={!coords ? "Getting location…" : "Loading weather…"} />
        ) : error ? (
          <ErrorCard message={error.message} />
        ) : data && info ? (
          <div className="flex flex-col gap-3 h-full">

            {/* Tiny — just icon + temperature */}
            {isTiny && (
              <div className="flex items-center gap-2">
                <span className="text-3xl">{info.icon}</span>
                <span className="text-3xl font-light text-slate-100">
                  {data.current.temperature}°
                </span>
              </div>
            )}

            {/* Small — temp + condition + location */}
            {isSmall && (
              <div className="flex items-center justify-between">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-light text-slate-100">
                    {data.current.temperature}°
                  </span>
                  <span className="text-3xl mb-0.5">{info.icon}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">{info.label}</p>
                  {locationName && (
                    <p className="text-[10px] text-[#00f5ff]/60 mt-0.5">{locationName}</p>
                  )}
                </div>
              </div>
            )}

            {/* Medium — full current conditions */}
            {(isMedium || isLarge) && (
              <>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-end gap-2">
                      <span className="text-5xl font-light text-slate-100">
                        {data.current.temperature}°
                      </span>
                      <span className="text-4xl mb-1">{info.icon}</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-1">{info.label}</p>
                    {locationName && (
                      <p className="text-xs text-[#00f5ff]/70 mt-0.5">{locationName}</p>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">Feels {data.current.feelsLike}°</p>
                </div>

                <div className="flex gap-4 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5 text-[#00f5ff]/60" />
                    <span>{data.current.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wind className="h-3.5 w-3.5 text-[#00f5ff]/60" />
                    <span>{data.current.windSpeed} km/h</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Thermometer className="h-3.5 w-3.5 text-[#00f5ff]/60" />
                    <span>{data.current.isDay ? "Day" : "Night"}</span>
                  </div>
                </div>
              </>
            )}

            {/* Large — add 7-day forecast */}
            {isLarge && <ForecastRow forecast={data.forecast} />}
          </div>
        ) : null}
      </div>
    </GlassCard>
  );
}
