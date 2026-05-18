// ─── Bootstrap API Client ──────────────────────────────────────────────
// Single API call to fetch ALL critical data for the storefront.
// KV-first: the backend reads from KV (edge cache), never D1 at runtime.
//
import type { BootstrapResponse } from "@/lib/shop/types";

// Real API base URL (Cloudflare Worker)
// Ensures the URL is absolute by prepending https:// if protocol is missing
const RAW_API_BASE = process.env.NEXT_PUBLIC_KV_API_BASE || process.env.NEXT_PUBLIC_API_BASE || "";
const API_BASE = RAW_API_BASE.startsWith("http") 
  ? RAW_API_BASE 
  : `https://${RAW_API_BASE}`;

/**
 * Fetches the bootstrap payload for a shop.
 * This is the ONLY API call the homepage needs.
 */
export async function fetchBootstrap(shopId: string | null): Promise<BootstrapResponse> {
  // Production: single call to the Hono Worker
  const res = await fetch(`${API_BASE}/api/bootstrap?shopId=${shopId || "default"}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Bootstrap API failed: ${res.status}`);
  }

  return res.json();
}
