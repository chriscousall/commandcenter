"use client";

import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { LoadingCard } from "@/components/ui/LoadingSpinner";
import { ErrorCard } from "@/components/ui/ErrorBadge";
import { NeonBadge } from "@/components/ui/NeonBadge";
import { PriceTicker } from "./PriceTicker";
import { CryptoConfig } from "./CryptoConfig";
import { useCrypto } from "@/lib/hooks/useCrypto";
import { DEFAULT_CRYPTO_IDS } from "@/lib/api/crypto";

export function CryptoWidget() {
  const [trackedIds, setTrackedIds] = useState<string[]>(DEFAULT_CRYPTO_IDS);
  const { data, error, isLoading, isValidating } = useCrypto(trackedIds);

  return (
    <GlassCard
      title="Markets"
      titleIcon={<TrendingUp className="h-3.5 w-3.5" />}
      className="flex flex-col"
    >
      <div className="flex items-center gap-2 mb-1">
        {isValidating && !isLoading && (
          <NeonBadge variant="cyan" pulse>live</NeonBadge>
        )}
        <CryptoConfig selectedIds={trackedIds} onChange={setTrackedIds} />
      </div>

      {isLoading ? (
        <LoadingCard label="Fetching prices…" />
      ) : error ? (
        <ErrorCard message={error.message} />
      ) : data?.coins && data.coins.length > 0 ? (
        <div className="flex flex-col divide-y divide-white/5">
          {data.coins.map((coin) => (
            <PriceTicker key={coin.id} coin={coin} />
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-500 py-4 text-center">
          No coins selected. Click Configure to add some.
        </p>
      )}

      <p className="mt-3 text-[9px] text-slate-600 text-right">
        via CoinGecko · refreshes every 60s
      </p>
    </GlassCard>
  );
}
