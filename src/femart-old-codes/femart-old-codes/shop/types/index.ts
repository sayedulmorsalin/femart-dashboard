// ─── Shared Types ──────────────────────────────────────────────────────
// These types are used across the storefront for products, cart, etc.
// SnapshotProduct from the bootstrap API is the primary product type.

import type { SnapshotProduct, SnapshotCategory } from "@/lib/shop/types";

// Re-export SnapshotProduct as the main Product type for backward compat
export type Product = SnapshotProduct;
export type Category = SnapshotCategory;

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}
