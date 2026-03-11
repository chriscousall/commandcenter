"use client";

import useSWR from "swr";
import { transformWeatherData } from "@/lib/api/weather";
import type { WeatherApiResponse, WeatherData } from "@/types/weather";

async function fetchWeather(url: string): Promise<WeatherData> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to fetch weather");
  }
  const raw: WeatherApiResponse = await res.json();
  return transformWeatherData(raw);
}

export function useWeather(lat: number | null, lon: number | null) {
  const key =
    lat !== null && lon !== null
      ? `/api/weather?lat=${lat}&lon=${lon}`
      : null;

  return useSWR<WeatherData>(key, fetchWeather, {
    refreshInterval: 10 * 60 * 1000, // 10 minutes
    revalidateOnFocus: false,
  });
}
