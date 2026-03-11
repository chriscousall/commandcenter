import { getWeatherInfo } from "@/lib/api/weather";
import type { WeatherDay } from "@/types/weather";

interface ForecastRowProps {
  forecast: WeatherDay[];
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ForecastRow({ forecast }: ForecastRowProps) {
  return (
    <div className="mt-3 pt-3 border-t border-white/5">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {forecast.slice(0, 7).map((day) => {
          const date = new Date(day.date + "T12:00:00");
          const dayName = DAYS[date.getDay()];
          const info = getWeatherInfo(day.weatherCode);

          return (
            <div
              key={day.date}
              className="flex flex-col items-center gap-1 min-w-[3rem] text-center"
            >
              <span className="text-[10px] text-slate-500 uppercase tracking-wide">
                {dayName}
              </span>
              <span className="text-lg leading-none">{info.icon}</span>
              <span className="text-xs text-slate-200">{day.maxTemp}°</span>
              <span className="text-[10px] text-slate-500">{day.minTemp}°</span>
              {day.precipitationProbability > 20 && (
                <span className="text-[9px] text-[#00f5ff]/60">
                  {day.precipitationProbability}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
