import { Wind, Droplets, Thermometer } from "lucide-react";
import { getWeatherInfo } from "@/lib/api/weather";
import type { WeatherCurrent } from "@/types/weather";

interface CurrentConditionsProps {
  current: WeatherCurrent;
  locationName?: string;
}

export function CurrentConditions({ current, locationName }: CurrentConditionsProps) {
  const info = getWeatherInfo(current.weatherCode);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-light text-slate-100">
              {current.temperature}°
            </span>
            <span className="text-4xl mb-1">{info.icon}</span>
          </div>
          <p className="text-sm text-slate-400 mt-1">{info.label}</p>
          {locationName && (
            <p className="text-xs text-[#00f5ff]/70 mt-0.5">{locationName}</p>
          )}
        </div>
        <div className="text-right text-xs text-slate-500">
          <p>Feels {current.feelsLike}°</p>
        </div>
      </div>

      <div className="flex gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <Droplets className="h-3.5 w-3.5 text-[#00f5ff]/60" />
          <span>{current.humidity}%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Wind className="h-3.5 w-3.5 text-[#00f5ff]/60" />
          <span>{current.windSpeed} km/h</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Thermometer className="h-3.5 w-3.5 text-[#00f5ff]/60" />
          <span>{current.isDay ? "Day" : "Night"}</span>
        </div>
      </div>
    </div>
  );
}
