"use client";

// ─── Premium Navbar ────────────────────────────────────────────────────
// Editorial style. Navy + gold. Bold uppercase logo with tight tracking.

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShoppingCart, User, UserCheck, Menu, ChevronRight, Globe, Camera, MessageCircle, Phone, Mail } from "lucide-react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { SearchBar } from "@/components/search-bar";
import { useCartStore } from "@/store/cart-store";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useShopConfig, useHomepage } from "@/lib/shop/shop-context";
import { auth, db } from "@/lib/firebase";
import { motion, AnimatePresence } from "framer-motion";
import type { ThemedNavbarProps } from "@/themes/types";

export function PremiumNavbar({}: ThemedNavbarProps) {
  const config = useShopConfig();
  const homepage = useHomepage();
  const rawCategories = (config?.topCategories || config?.categories || homepage?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    return cat;
  });
  
  const [scrolled, setScrolled] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const cartItems = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const setCart = useCartStore((s) => s.setCart);
  const shopName = config?.shopName || "Femart";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.cart && Array.isArray(data.cart)) setCart(data.cart);
          }
        } catch (error) { console.error("Error fetching cart:", error); }
      }
    });
    return () => unsubscribe();
  }, [setCart]);

  const totalCartItems = cartItems.reduce((t, i) => t + i.quantity, 0);
  const userLabel = user?.displayName || user?.email || "Signed in";

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-500 ${
        scrolled ? "bg-background/95 border-b border-[var(--theme-gold)]/10 shadow-lg backdrop-blur-xl" : "bg-background"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 pr-9 sm:gap-4 sm:px-4 lg:px-6">
        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger className="inline-flex size-9 items-center justify-center text-foreground transition-all hover:text-[var(--theme-gold)] active:scale-95 lg:hidden">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-full border-none p-0 sm:w-[400px]">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex h-full flex-col bg-[var(--theme-footer-bg)]">
              <div className="flex items-center justify-between border-b border-[var(--theme-gold)]/10 p-6">
                <Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-2xl font-bold tracking-[-0.04em] uppercase text-white">
                  {shopName}
                </Link>
              </div>
              <nav className="flex-1 space-y-6 overflow-y-auto p-8 pt-10">
                <div className="space-y-4">
                  {["Home", "Shop", "Hot Deals"].map((item, index: number) => (
                    <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                      <Link href="/" onClick={() => setIsMenuOpen(false)} className="font-serif text-4xl font-bold tracking-tight text-[var(--theme-gold)] transition-opacity hover:opacity-60">
                        {item}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="pt-6">
                  <button type="button" onClick={() => setShowMobileCategories((o) => !o)} className="flex w-full items-center justify-between py-4 text-left font-serif text-2xl font-bold text-[var(--theme-gold)]/80">
                    Categories
                    <ChevronRight className={`size-6 transition-transform duration-300 text-[var(--theme-gold)]/60 ${showMobileCategories ? "rotate-90" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {showMobileCategories && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="mt-4 space-y-2 pb-6 pl-2">
                          {categories.map((cat: any) => (
                            <Link key={cat.id} href={`/view-all/${cat.id}`} onClick={() => setIsMenuOpen(false)} className="flex items-center gap-4 py-3 text-[var(--theme-footer-text)] transition-all hover:translate-x-2">
                              <span className="flex size-10 items-center justify-center rounded-full bg-[var(--theme-gold)]/10 text-lg">{cat.icon}</span>
                              <span className="text-sm font-bold uppercase tracking-widest text-[var(--theme-gold)]/70">{cat.name}</span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>
              <div className="border-t border-[var(--theme-gold)]/10 bg-black/20 p-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-gold)]/40">Follow Us</h4>
                    <div className="flex gap-4">
                      {[Camera, Globe, MessageCircle].map((Icon, i) => (
                        <a key={i} href="#" className="text-[var(--theme-gold)]/60 transition-colors hover:text-[var(--theme-gold)]"><Icon className="size-5" /></a>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--theme-gold)]/40">Contact</h4>
                    <div className="space-y-2">
                      <a href="tel:+" className="flex items-center gap-2 text-[10px] font-bold text-[var(--theme-gold)]/70"><Phone className="size-3" /> Call Us</a>
                      <a href="mailto:+" className="flex items-center gap-2 text-[10px] font-bold text-[var(--theme-gold)]/70"><Mail className="size-3" /> Email</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo — Editorial uppercase */}
        <Link href="/" className="shrink-0">
          <h1 className="font-serif text-2xl font-bold tracking-[-0.04em] uppercase sm:text-3xl text-foreground">
            {shopName}
          </h1>
        </Link>

        <div className="hidden flex-1 justify-center lg:flex"><SearchBar /></div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button onClick={() => setOpen(true)} className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary">
            <ShoppingCart className="size-5" />
            {mounted && totalCartItems > 0 && (
              <span className="absolute right-0 top-0 flex size-5 items-center justify-center rounded-full bg-[var(--theme-gold)] text-[10px] font-bold text-white">{totalCartItems}</span>
            )}
          </button>
          {mounted && user ? (
            <Link href="/profile" title={`View profile for ${userLabel}`} className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary">
              <span className="sr-only">View Profile</span><UserCheck className="size-5" />
            </Link>
          ) : (
            <Link href="/login" className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"><User className="size-5" /></Link>
          )}
        </div>
      </div>

      <div className="border-t px-4 pb-3 pt-1 lg:hidden"><SearchBar /></div>
    </header>
  );
}
