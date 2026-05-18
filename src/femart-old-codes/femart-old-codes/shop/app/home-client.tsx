"use client";

// ─── Dynamic Multi-Tenant Homepage ────────────────────────────────────
// Renders the layout corresponding to the active theme.
// All data flows from ShopProvider bootstrap.

import { useHomepage } from "@/lib/shop/shop-context";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function HomeClient() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const homepage = useHomepage();
  const theme = useActiveTheme();

  if (!mounted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary/20" />
      </div>
    );
  }

  // Safety check: if theme system is not yet initialized
  if (!theme || !theme.layouts) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const HomeLayout = theme.layouts.HomeLayout;

  if (!homepage) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return <HomeLayout data={homepage} />;
}
