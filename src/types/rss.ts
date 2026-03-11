export interface FeedConfig {
  id: string;
  url: string;
  label: string;
  tags: string[];
}

export interface FeedArticle {
  id: string;
  feedId: string;
  feedLabel: string;
  feedTags: string[];
  title: string;
  link: string;
  pubDate: string;
  summary?: string;
  author?: string;
}

export interface RssApiRequest {
  feeds: FeedConfig[];
}

export interface RssApiResponse {
  articles: FeedArticle[];
  errors: { feedId: string; url: string; error: string }[];
}
