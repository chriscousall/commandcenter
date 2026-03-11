"use client";

import { useState } from "react";
import { X, Plus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";

const POPULAR_COINS = [
  { id: "bitcoin", label: "BTC — Bitcoin" },
  { id: "ethereum", label: "ETH — Ethereum" },
  { id: "solana", label: "SOL — Solana" },
  { id: "ripple", label: "XRP — Ripple" },
  { id: "cardano", label: "ADA — Cardano" },
  { id: "dogecoin", label: "DOGE — Dogecoin" },
  { id: "polkadot", label: "DOT — Polkadot" },
  { id: "chainlink", label: "LINK — Chainlink" },
  { id: "litecoin", label: "LTC — Litecoin" },
];

interface CryptoConfigProps {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export function CryptoConfig({ selectedIds, onChange }: CryptoConfigProps) {
  const [open, setOpen] = useState(false);

  const toggle = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((i) => i !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="ml-auto flex items-center gap-1 rounded-md px-2 py-1 text-[10px] text-slate-500 hover:text-[#00f5ff] hover:bg-white/5 transition-colors"
        aria-label="Configure tracked coins"
      >
        <Settings className="h-3 w-3" />
        <span>Configure</span>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Track Assets">
        <div className="flex flex-col gap-1.5">
          {POPULAR_COINS.map((coin) => {
            const active = selectedIds.includes(coin.id);
            return (
              <button
                key={coin.id}
                onClick={() => toggle(coin.id)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-all",
                  active
                    ? "bg-[#00f5ff]/10 border border-[#00f5ff]/30 text-[#00f5ff]"
                    : "bg-white/5 border border-white/5 text-slate-400 hover:bg-white/10"
                )}
              >
                <span>{coin.label}</span>
                {active ? (
                  <X className="h-3 w-3" />
                ) : (
                  <Plus className="h-3 w-3" />
                )}
              </button>
            );
          })}
        </div>
      </Modal>
    </>
  );
}
