// ─── Products API Client (D1 Powered) ──────────────────────────────────
// Handles dynamic product fetching for "View All", search, and details.
// In production, this calls the Cloudflare Worker which queries D1.
//
// Homepage MUST NOT use this. Homepage data comes from KV snapshot in bootstrap.

import type { SnapshotProduct } from "@/lib/shop/types";

// Real API base URL (Cloudflare Worker - D1 Backend)
const RAW_API_BASE = process.env.NEXT_PUBLIC_D1_API_BASE || "";
const API_BASE = RAW_API_BASE.startsWith("http") 
  ? RAW_API_BASE 
  : `https://${RAW_API_BASE}`;

/**
 * Fetches all products (paginated).
 */
export async function fetchAllProducts(shopId: string | null): Promise<SnapshotProduct[]> {
  const res = await fetch(`${API_BASE}/api/products?shopId=${shopId}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

/**
 * Fetches products by category.
 */
export async function fetchProductsByCategory(shopId: string | null, category: string): Promise<SnapshotProduct[]> {
  const res = await fetch(`${API_BASE}/api/products/category?shopId=${shopId}&category=${category}`);
  if (!res.ok) throw new Error("Failed to fetch category products");
  return res.json();
}

/**
 * Fetches products by section.
 */
export async function fetchProductsBySection(shopId: string | null, section: string): Promise<SnapshotProduct[]> {
  const res = await fetch(`${API_BASE}/api/products/section?shopId=${shopId}&section=${section}`);
  if (!res.ok) throw new Error("Failed to fetch section products");
  return res.json();
}

/**
 * Fetches "New Arrivals" (D1 query).
 */
export async function fetchNewArrivals(shopId: string | null): Promise<SnapshotProduct[]> {
  return fetchProductsBySection(shopId, "new-arrivals");
}

/**
 * Fetches "Hot Deals" (D1 query).
 */
export async function fetchHotDeals(shopId: string | null): Promise<SnapshotProduct[]> {
  return fetchProductsBySection(shopId, "hot-deals");
}

/**
 * Fetches a single product by ID (D1 query).
 */
export async function fetchProductById(shopId: string | null, productId: string): Promise<SnapshotProduct | null> {
  const res = await fetch(`${API_BASE}/api/products/${productId}?shopId=${shopId}`);
  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error("Failed to fetch product");
  }
  return res.json();
}

/**
 * Searches products (D1 search).
 */
export async function searchProducts(shopId: string | null, query: string): Promise<SnapshotProduct[]> {
  const res = await fetch(`${API_BASE}/api/products/search?shopId=${shopId}&q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}
