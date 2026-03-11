"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DefaultLocation {
  lat: number;
  lon: number;
  name: string;
}

export type HeaderSize = "sm" | "md" | "lg";

interface SettingsStore {
  userName: string;
  defaultLocation: DefaultLocation | null;
  apiKeys: { alphaVantage: string };
  headerSize: HeaderSize;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  setUserName: (name: string) => void;
  setDefaultLocation: (location: DefaultLocation | null) => void;
  setApiKey: (key: keyof SettingsStore["apiKeys"], value: string) => void;
  setHeaderSize: (size: HeaderSize) => void;
  setAccentColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  setTextColor: (color: string) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      userName: "Chris",
      defaultLocation: null,
      apiKeys: { alphaVantage: "" },
      headerSize: "md" as HeaderSize,
      accentColor: "#ff8c00",
      backgroundColor: "#03060f",
      textColor: "#a8d8ea",

      setUserName: (userName) => set({ userName }),
      setDefaultLocation: (defaultLocation) => set({ defaultLocation }),
      setApiKey: (key, value) =>
        set((state) => ({
          apiKeys: { ...state.apiKeys, [key]: value },
        })),
      setHeaderSize: (headerSize) => set({ headerSize }),
      setAccentColor: (accentColor) => set({ accentColor }),
      setBackgroundColor: (backgroundColor) => set({ backgroundColor }),
      setTextColor: (textColor) => set({ textColor }),
    }),
    { name: "command-center-settings" }
  )
);
