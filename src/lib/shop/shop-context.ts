"use client";

import { createContext, useContext } from "react";
import type { 
  ShopConfig, 
  HomepageSnapshot, 
} from "@/lib/shop/types";

export interface ShopContextValue {
  shopId: string | null;
  config: ShopConfig | null;
  homepage: HomepageSnapshot | null;
  isLoading: boolean;
  error: string | null;
}

export const ShopContext = createContext<ShopContextValue>({
  shopId: null,
  config: null,
  homepage: null,
  isLoading: true,
  error: null,
});

export function useShop() {
  return useContext(ShopContext);
}

export function useShopConfig() {
  const { config } = useShop();
  return config;
}

export function useHomepage() {
  const { homepage } = useShop();
  return homepage;
}
