"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FeedConfig } from "@/types/rss";

interface RssStore {
  feeds: FeedConfig[];
  activeTagFilters: string[];
  addFeed: (url: string, label: string, tags?: string[]) => void;
  removeFeed: (id: string) => void;
  updateFeed: (id: string, updates: Partial<Omit<FeedConfig, "id">>) => void;
  toggleTagFilter: (tag: string) => void;
  clearTagFilters: () => void;
  getAllTags: () => string[];
}

const DEFAULT_FEEDS: FeedConfig[] = [
  {
    id: "bbc-world",
    url: "https://feeds.bbci.co.uk/news/world/rss.xml",
    label: "BBC World",
    tags: ["news", "world"],
  },
  {
    id: "ars-technica",
    url: "https://feeds.arstechnica.com/arstechnica/index",
    label: "Ars Technica",
    tags: ["tech"],
  },
  {
    id: "cointelegraph",
    url: "https://cointelegraph.com/rss",
    label: "CoinTelegraph",
    tags: ["crypto", "finance"],
  },
];

export const useRssStore = create<RssStore>()(
  persist(
    (set, get) => ({
      feeds: DEFAULT_FEEDS,
      activeTagFilters: [],

      addFeed: (url, label, tags = []) => {
        const id = `feed-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          feeds: [...state.feeds, { id, url, label, tags }],
        }));
      },

      removeFeed: (id) => {
        set((state) => ({
          feeds: state.feeds.filter((f) => f.id !== id),
        }));
      },

      updateFeed: (id, updates) => {
        set((state) => ({
          feeds: state.feeds.map((f) => (f.id === id ? { ...f, ...updates } : f)),
        }));
      },

      toggleTagFilter: (tag) => {
        set((state) => ({
          activeTagFilters: state.activeTagFilters.includes(tag)
            ? state.activeTagFilters.filter((t) => t !== tag)
            : [...state.activeTagFilters, tag],
        }));
      },

      clearTagFilters: () => set({ activeTagFilters: [] }),

      getAllTags: () => {
        const allTags = get().feeds.flatMap((f) => f.tags);
        return [...new Set(allTags)].sort();
      },
    }),
    {
      name: "command-center-rss",
    }
  )
);
