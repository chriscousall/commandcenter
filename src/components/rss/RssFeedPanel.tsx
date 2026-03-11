"use client";

import { Rss, RefreshCw } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { LoadingCard } from "@/components/ui/LoadingSpinner";
import { ErrorBadge } from "@/components/ui/ErrorBadge";
import { FeedItem } from "./FeedItem";
import { FeedManager } from "./FeedManager";
import { TagFilter } from "./TagFilter";
import { useRssStore } from "@/lib/store/rssStore";
import { useRssFeeds } from "@/lib/hooks/useRssFeeds";
import { filterArticlesByTags } from "@/lib/api/rss";

export function RssFeedPanel() {
  const { feeds, activeTagFilters, toggleTagFilter, clearTagFilters, getAllTags } =
    useRssStore();

  const { data, error, isLoading, isValidating, mutate } = useRssFeeds(feeds);

  const articles = data
    ? filterArticlesByTags(data.articles, activeTagFilters)
    : [];

  const allTags = getAllTags();

  return (
    <GlassCard
      title="Feed"
      titleIcon={<Rss className="h-3.5 w-3.5" />}
      neonAccent="purple"
      className="flex flex-col"
    >
      <div className="flex items-center gap-2 mb-3">
        <TagFilter
          tags={allTags}
          activeFilters={activeTagFilters}
          onToggle={toggleTagFilter}
          onClear={clearTagFilters}
        />
        <div className="ml-auto flex items-center gap-1 shrink-0">
          <button
            onClick={() => mutate()}
            disabled={isValidating}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] text-slate-500 hover:text-[#bf5fff] hover:bg-white/5 transition-colors disabled:opacity-40"
            aria-label="Refresh feeds"
          >
            <RefreshCw className={`h-3 w-3 ${isValidating ? "animate-spin" : ""}`} />
            <span>{isValidating ? "Refreshing…" : "Refresh"}</span>
          </button>
          <FeedManager />
        </div>
      </div>

      {data?.errors && data.errors.length > 0 && (
        <div className="flex flex-col gap-1.5 mb-3">
          {data.errors.map((err) => (
            <ErrorBadge
              key={err.feedId}
              message={`${err.feedId}: ${err.error}`}
              className="text-[10px]"
            />
          ))}
        </div>
      )}

      {isLoading ? (
        <LoadingCard label="Fetching feeds…" />
      ) : error ? (
        <div className="py-4">
          <ErrorBadge message={error.message} />
        </div>
      ) : articles.length > 0 ? (
        <div className="flex flex-col overflow-y-auto max-h-[500px] pr-1">
          {articles.map((article) => (
            <FeedItem key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-500 py-4 text-center">
          {feeds.length === 0
            ? "No feeds configured. Click Manage Feeds to add some."
            : activeTagFilters.length > 0
            ? "No articles match the active tag filters."
            : "No articles found."}
        </p>
      )}

      <p className="mt-3 text-[9px] text-slate-600 text-right">
        {data?.articles.length ?? 0} articles · refreshes every 5min
      </p>
    </GlassCard>
  );
}
