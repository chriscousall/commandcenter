import type { FeedArticle } from "@/types/rss";

export function formatRelativeTime(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return dateStr;
  }
}

export function filterArticlesByTags(
  articles: FeedArticle[],
  activeFilters: string[]
): FeedArticle[] {
  if (activeFilters.length === 0) return articles;
  return articles.filter((article) =>
    article.feedTags.some((tag) => activeFilters.includes(tag))
  );
}
