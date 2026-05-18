"use client";

// ─── Shop Provider ─────────────────────────────────────────────────────
// Top-level provider that:
// 1. Extracts subdomain → shopId
// 2. Calls the bootstrap API (single call)
// 3. Provides shop config + homepage data to the tree
// 4. Wraps children in ThemeProvider for dynamic theming

import { useEffect, useState, useMemo } from "react";
import type { BootstrapResponse, ThemeName } from "@/lib/shop/types";
import { resolveShopId } from "@/lib/shop/subdomain";
import { fetchBootstrap } from "@/lib/api/bootstrap";
import { ThemeProvider } from "@/lib/theme/ThemeProvider";
import { ShopContext, type ShopContextValue } from "./shop-context";

import { motion } from "framer-motion";
import { AlertCircle, RefreshCcw } from "lucide-react";
import Link from "next/link";

interface ShopProviderProps {
  children: React.ReactNode;
}

export function ShopProvider({ children }: ShopProviderProps) {
  const [shopId, setShopId] = useState<string | null>(null);
  const [data, setData] = useState<BootstrapResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const resolvedId = resolveShopId();
    if (resolvedId !== shopId) {
      queueMicrotask(() => setShopId(resolvedId));
    }
  }, [shopId]);

  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchBootstrap(shopId);
        if (!cancelled) setData(response);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load shop data");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    bootstrap();
    return () => { cancelled = true; };
  }, [shopId]);

  const contextValue = useMemo<ShopContextValue>(
    () => ({
      shopId: data?.config?.shopId || shopId, // Prioritize the real ID from KV for D1 calls
      config: data?.config || null,
      homepage: data?.homepage || null,
      isLoading,
      error,
    }),
    [shopId, data, isLoading, error]
  );

  const themeName: ThemeName = data?.config?.theme || "basic";

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAF8]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative size-12">
            <div className="absolute inset-0 animate-ping rounded-full bg-gray-300/50" />
            <div className="absolute inset-0 animate-pulse rounded-full bg-gray-400/30" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 animate-pulse">Loading Store...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAFAF8]">
        {/* Aesthetic Background Accents */}
        <div className="absolute -left-24 -top-24 size-96 rounded-full bg-gray-200/40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 size-96 rounded-full bg-gray-300/30 blur-3xl" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-lg px-8 py-16 text-center"
        >
          <div className="mb-8 flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-xl shadow-black/5">
              <AlertCircle className="size-8 text-gray-400" strokeWidth={1.5} />
            </div>
          </div>

          <h2 className="mb-4 font-serif text-4xl font-medium tracking-tight text-gray-900 sm:text-5xl">
            Store Unavailable
          </h2>
          
          <p className="mb-10 text-sm leading-relaxed tracking-wide text-gray-500 sm:text-base">
            We couldn&apos;t establish a connection to <span className="font-bold text-gray-900">{shopId || "this store"}</span>. 
            The shop might be currently offline or experiencing a configuration issue.
          </p>

          <div className="flex flex-col items-center gap-6">
            <Link href="https://www.femart.shop" target="_blank" className="w-full sm:w-auto">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex w-full items-center justify-center gap-3 bg-gray-900 px-10 py-4 text-xs font-bold uppercase tracking-[0.3em] text-white shadow-2xl transition-all hover:bg-gray-800"
              >
                <RefreshCcw className="size-4 transition-transform duration-700 group-hover:rotate-180" />
                Visit Main Site
              </motion.button>
            </Link>

            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-300">
              Technical Error: {error}
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <ShopContext.Provider value={contextValue}>
      <ThemeProvider themeName={themeName}>
        {children}
      </ThemeProvider>
    </ShopContext.Provider>
  );
}

// Re-export hooks from leaf file
export { useShop, useShopConfig, useHomepage } from "./shop-context";
