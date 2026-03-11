"use client";

import useSWR from "swr";
import type { CryptoApiResponse } from "@/types/crypto";

async function fetchCrypto(url: string): Promise<CryptoApiResponse> {
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error ?? "Failed to fetch crypto prices");
  }
  return res.json();
}

export function useCrypto(ids: string[] = []) {
  const idParam = ids.length > 0 ? ids.join(",") : "bitcoin,ethereum,solana";
  const key = `/api/crypto?ids=${idParam}`;

  return useSWR<CryptoApiResponse>(key, fetchCrypto, {
    refreshInterval: 60 * 1000, // 60 seconds
    revalidateOnFocus: false,
  });
}
