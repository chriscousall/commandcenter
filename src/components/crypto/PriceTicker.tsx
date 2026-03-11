import { TrendingUp, TrendingDown } from "lucide-react";
import { formatPrice, formatChange, formatMarketCap, getCoinSymbol } from "@/lib/api/crypto";
import type { CoinPrice } from "@/types/crypto";

interface PriceTickerProps {
  coin: CoinPrice;
}

export function PriceTicker({ coin }: PriceTickerProps) {
  const isUp = coin.price_change_percentage_24h >= 0;
  const changeClass = isUp ? "text-green-400" : "text-red-400";
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0 animate-fade-in">
      <div className="flex items-center gap-3">
        {coin.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coin.image}
            alt={coin.name}
            className="h-7 w-7 rounded-full"
          />
        )}
        <div>
          <p className="text-sm font-medium text-slate-200">
            {getCoinSymbol(coin)}
          </p>
          <p className="text-[10px] text-slate-500">{coin.name}</p>
        </div>
      </div>

      <div className="text-right">
        <p
          className="text-sm font-mono font-medium text-slate-100 animate-pulse-glow"
          style={{ animationDuration: "3s" }}
        >
          {formatPrice(coin.current_price)}
        </p>
        <div className={`flex items-center gap-1 justify-end ${changeClass}`}>
          <TrendIcon className="h-3 w-3" />
          <span className="text-[10px] font-mono">
            {formatChange(coin.price_change_percentage_24h)}
          </span>
        </div>
        <p className="text-[9px] text-slate-600 mt-0.5">
          MCap {formatMarketCap(coin.market_cap)}
        </p>
      </div>
    </div>
  );
}
