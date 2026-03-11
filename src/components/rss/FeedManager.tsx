"use client";

import { useState } from "react";
import { Plus, Trash2, Settings, X, Tag } from "lucide-react";
import { useRssStore } from "@/lib/store/rssStore";
import { Modal } from "@/components/ui/Modal";

export function FeedManager() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [label, setLabel] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [urlError, setUrlError] = useState("");

  const { feeds, addFeed, removeFeed } = useRssStore();

  const validateUrl = (val: string): boolean => {
    try {
      const u = new URL(val);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleAddTag = () => {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const handleSubmit = () => {
    if (!validateUrl(url)) {
      setUrlError("Please enter a valid http/https URL");
      return;
    }
    setUrlError("");
    addFeed(url.trim(), label.trim() || new URL(url).hostname, tags);
    setUrl("");
    setLabel("");
    setTags([]);
    setTagInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] text-slate-500 hover:text-[#00f5ff] hover:bg-white/5 transition-colors"
        aria-label="Manage RSS feeds"
      >
        <Settings className="h-3 w-3" />
        <span>Manage Feeds</span>
      </button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Manage RSS Feeds"
        maxWidth="md"
      >
        {/* Add new feed */}
        <div className="rounded-xl border border-white/8 bg-white/3 p-3 mb-4">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">
            Add New Feed
          </p>
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setUrlError("");
            }}
            placeholder="https://example.com/rss.xml"
            className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-[#00f5ff]/40 mb-2"
          />
          {urlError && (
            <p className="text-[10px] text-red-400 mb-2">{urlError}</p>
          )}
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Label (optional)"
            className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-[#00f5ff]/40 mb-2"
          />

          {/* Tags */}
          <div className="flex gap-1.5 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
              placeholder="Add tag, press Enter"
              className="flex-1 rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-[#00f5ff]/40"
            />
            <button
              onClick={handleAddTag}
              className="rounded-lg bg-white/5 border border-white/10 px-2 text-slate-400 hover:text-[#00f5ff] transition-colors"
            >
              <Tag className="h-3.5 w-3.5" />
            </button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-1 rounded-full bg-[#00f5ff]/10 border border-[#00f5ff]/20 px-2 py-0.5 text-[10px] text-[#00f5ff]"
                >
                  {t}
                  <button onClick={() => setTags(tags.filter((x) => x !== t))}>
                    <X className="h-2.5 w-2.5" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="flex items-center gap-1.5 w-full justify-center rounded-lg bg-[#00f5ff]/10 border border-[#00f5ff]/30 px-3 py-2 text-xs text-[#00f5ff] hover:bg-[#00f5ff]/20 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Feed
          </button>
        </div>

        {/* Existing feeds */}
        <div className="flex flex-col gap-2">
          {feeds.map((feed) => (
            <div
              key={feed.id}
              className="flex items-start justify-between gap-2 rounded-lg bg-white/3 border border-white/5 px-3 py-2"
            >
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-300 font-medium truncate">
                  {feed.label}
                </p>
                <p className="text-[10px] text-slate-600 truncate">
                  {feed.url}
                </p>
                {feed.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {feed.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-1.5 py-0.5 text-[9px] text-slate-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => removeFeed(feed.id)}
                className="shrink-0 mt-0.5 text-slate-600 hover:text-red-400 transition-colors"
                aria-label={`Remove ${feed.label}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
