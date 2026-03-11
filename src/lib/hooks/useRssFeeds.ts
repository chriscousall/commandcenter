"use client";

import useSWR from "swr";
import type { FeedConfig } from "@/types/rss";
import type { RssApiResponse } from "@/types/rss";

async function fetchRss([, feeds]: [string, FeedConfig[]]): Promise<RssApiResponse> {
  if (!feeds || feeds.length === 0) return { articles: [], errors: [] };

  const res = await fetch("/api/rss", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ feeds }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to fetch RSS feeds");
  }

  return res.json();
}

export function useRssFeeds(feeds: FeedConfig[]) {
  // Use feeds array as part of the key so it refetches when feeds change
  const key: [string, FeedConfig[]] = ["/api/rss", feeds];

  return useSWR<RssApiResponse>(key, fetchRss, {
    refreshInterval: 5 * 60 * 1000, // 5 minutes
    revalidateOnFocus: false,
  });
}
