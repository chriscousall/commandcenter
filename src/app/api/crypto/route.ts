import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ids = searchParams.get("ids") || "bitcoin,ethereum,solana";

  try {
    const url = new URL("https://api.coingecko.com/api/v3/coins/markets");
    url.searchParams.set("vs_currency", "usd");
    url.searchParams.set("ids", ids);
    url.searchParams.set("order", "market_cap_desc");
    url.searchParams.set(
      "sparkline",
      "false"
    );
    url.searchParams.set("price_change_percentage", "24h");

    const res = await fetch(url.toString(), {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      throw new Error(`CoinGecko error: ${res.status}`);
    }

    const coins = await res.json();

    // Enrich with type field
    const enriched = coins.map((coin: Record<string, unknown>) => ({
      ...coin,
      type: "crypto",
    }));

    return NextResponse.json({ coins: enriched }, {
      headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate=30" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch crypto prices";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
