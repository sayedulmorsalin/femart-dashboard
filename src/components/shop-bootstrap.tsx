"use client";

// ─── Shop Bootstrap ───────────────────────────────────────────────────
// The shell of the shop. Wraps all pages.
// Injects the ShopProvider and ThemeProvider based on shopId.
// Theme MUST load before any chrome renders → no flicker.
// Theme is determined EXCLUSIVELY by KV data — no manual switcher.

import { ShopProvider } from "@/lib/shop/ShopProvider";
import { CartDrawer } from "@/components/cart-drawer";
import { useActiveTheme } from "@/lib/theme/theme-context";

interface ShopBootstrapProps {
  children: React.ReactNode;
}

function ThemeShell({ children }: { children: React.ReactNode }) {
  const theme = useActiveTheme();
  
  if (!theme || !theme.components) {
    console.error("[ThemeShell] Active theme or components are undefined!");
    return <div className="flex min-h-screen items-center justify-center p-8 text-center font-bold text-red-500">Theme System Error: Components Missing</div>;
  }

  const { Navbar, Footer, AnnouncementBar } = theme.components;

  // Final validation before render
  if (!AnnouncementBar || !Navbar || !Footer) {
    console.error("[ThemeShell] One or more core components are missing:", { AnnouncementBar, Navbar, Footer });
  }

  return (
    <div className="flex min-h-screen flex-col">
      {AnnouncementBar ? <AnnouncementBar /> : <div className="h-8 bg-primary/10" />}
      {Navbar ? <Navbar /> : <div className="h-16 bg-secondary" />}
      <main className="flex-1">{children}</main>
      {Footer ? <Footer /> : <div className="h-32 bg-muted" />}
      <CartDrawer />
    </div>
  );
}

export function ShopBootstrap({ children }: ShopBootstrapProps) {
  return (
    <ShopProvider>
      <ThemeShell>{children}</ThemeShell>
    </ShopProvider>
  );
}
