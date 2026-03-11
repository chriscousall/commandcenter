import { NextRequest, NextResponse } from "next/server";
import Parser from "rss-parser";
import type { FeedArticle, FeedConfig, RssApiResponse } from "@/types/rss";

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "CommandCenter/1.0 RSS Reader" },
});

export async function POST(request: NextRequest) {
  let body: { feeds: FeedConfig[] };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { feeds } = body;

  if (!Array.isArray(feeds) || feeds.length === 0) {
    return NextResponse.json({ articles: [], errors: [] } as RssApiResponse);
  }

  // Validate URLs server-side
  const validFeeds = feeds.filter((f) => {
    try {
      const u = new URL(f.url);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  });

  const results = await Promise.allSettled(
    validFeeds.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url);
      const articles: FeedArticle[] = (parsed.items || []).slice(0, 15).map((item, i) => ({
        id: `${feed.id}-${i}-${item.link ?? ""}`,
        feedId: feed.id,
        feedLabel: feed.label,
        feedTags: feed.tags,
        title: item.title ?? "Untitled",
        link: item.link ?? "",
        pubDate: item.pubDate ?? item.isoDate ?? new Date().toISOString(),
        summary: item.contentSnippet ?? item.summary ?? undefined,
        author: item.creator ?? item.author ?? undefined,
      }));
      return { feed, articles };
    })
  );

  const articles: FeedArticle[] = [];
  const errors: RssApiResponse["errors"] = [];

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    const feed = validFeeds[i];
    if (result.status === "fulfilled") {
      articles.push(...result.value.articles);
    } else {
      errors.push({
        feedId: feed.id,
        url: feed.url,
        error: result.reason instanceof Error ? result.reason.message : "Unknown error",
      });
    }
  }

  // Sort by pubDate descending
  articles.sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );

  return NextResponse.json({ articles, errors } as RssApiResponse, {
    headers: { "Cache-Control": "no-store" },
  });
}
