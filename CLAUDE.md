# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project
**Command Center** — A personal dashboard web app built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

Features: live weather (Open-Meteo), crypto prices (CoinGecko), configurable RSS feeds with tag filtering, and a chat panel (placeholder UI).

**Design**: Glassmorphism / dark futuristic — dark navy background, frosted glass cards, neon cyan (#00f5ff) and purple (#bf5fff) accents.

## Stack
- **Framework**: Next.js 16 + App Router
- **UI**: React 19 + TypeScript + Tailwind CSS v4
- **Data fetching**: SWR (client) + Next.js Route Handlers (server proxy)
- **State**: Zustand (RSS feed config, persisted to localStorage)
- **Icons**: lucide-react
- **RSS parsing**: rss-parser (server-side only)

## Commands
- **Install**: `npm install`
- **Dev server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Geist font, dark mode)
│   ├── page.tsx            # Main dashboard (3-col grid on xl)
│   ├── globals.css         # Tailwind v4 @theme config + design tokens
│   └── api/
│       ├── weather/        # GET ?lat=&lon= → Open-Meteo proxy
│       ├── crypto/         # GET ?ids=... → CoinGecko proxy
│       └── rss/            # POST { feeds } → rss-parser, Promise.allSettled
├── components/
│   ├── ui/                 # GlassCard, LoadingSpinner, ErrorBadge, NeonBadge
│   ├── layout/             # DashboardGrid
│   ├── weather/            # WeatherWidget, CurrentConditions, ForecastRow
│   ├── crypto/             # CryptoWidget, PriceTicker, CryptoConfig
│   ├── rss/                # RssFeedPanel, FeedItem, FeedManager, TagFilter
│   └── chat/               # ChatPanel, MessageBubble, ChatInput
├── lib/
│   ├── api/                # weather.ts (WMO codes), crypto.ts (formatters), rss.ts
│   ├── hooks/              # useWeather (10min), useCrypto (60s), useRssFeeds (5min)
│   ├── store/              # rssStore.ts (Zustand + persist)
│   └── utils.ts            # cn() helper
└── types/                  # weather.ts, crypto.ts, rss.ts
```

## Key Details
- **Tailwind v4**: No `tailwind.config.ts`. Theme tokens are in `globals.css` via `@theme {}`. Custom utilities use `@utility` directive.
- **Design tokens**: `--color-neon-cyan: #00f5ff`, `--color-neon-purple: #bf5fff`, `--color-navy-950: #03060f`
- **GlassCard**: The core reusable wrapper. Props: `children`, `className?`, `title?`, `titleIcon?`, `neonAccent?: 'cyan'|'purple'`
- **RSS store**: Persisted to localStorage key `"command-center-rss"`. Default feeds: BBC World, Ars Technica, CoinTelegraph.
- **Geolocation**: WeatherWidget uses `navigator.geolocation`; falls back to New York coords if denied.
- **Crypto images**: Served from `coin-images.coingecko.com` and `assets.coingecko.com` (configured in `next.config.ts`).
- **Chat**: Placeholder only — 500ms fake delay, random replies. No LLM calls.

## Environment Variables
Copy `.env.example` to `.env.local`:
```
ALPHA_VANTAGE_API_KEY=   # Optional: for stock prices (Alpha Vantage free tier)
```
Weather (Open-Meteo) and crypto (CoinGecko free tier) require no API keys.
