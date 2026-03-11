import { ExternalLink } from "lucide-react";
import { formatRelativeTime } from "@/lib/api/rss";
import { NeonBadge } from "@/components/ui/NeonBadge";
import type { FeedArticle } from "@/types/rss";

interface FeedItemProps {
  article: FeedArticle;
}

export function FeedItem({ article }: FeedItemProps) {
  return (
    <article className="group flex flex-col gap-1.5 py-3 border-b border-white/5 last:border-0 animate-fade-in">
      <div className="flex items-start justify-between gap-2">
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-slate-200 font-medium leading-snug group-hover:text-[#00f5ff] transition-colors line-clamp-2"
        >
          {article.title}
        </a>
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-slate-600 hover:text-[#00f5ff] transition-colors mt-0.5"
          aria-label="Open article"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {article.summary && (
        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
          {article.summary}
        </p>
      )}

      <div className="flex items-center gap-2 mt-0.5">
        <NeonBadge variant="purple">{article.feedLabel}</NeonBadge>
        {article.author && (
          <span className="text-[10px] text-slate-600">{article.author}</span>
        )}
        <span className="text-[10px] text-slate-600 ml-auto">
          {formatRelativeTime(article.pubDate)}
        </span>
      </div>
    </article>
  );
}
