"use client";

// ─── Elegant Navbar ────────────────────────────────────────────────────
// Minimal luxury. Centered wide-tracked logo, split navigation,
// and thin editorial dividers.

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShoppingCart, User, UserCheck, Menu, Search, X } from "lucide-react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useCartStore } from "@/store/cart-store";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useShopConfig, useHomepage } from "@/lib/shop/shop-context";
import { auth, db } from "@/lib/firebase";
import { motion, AnimatePresence } from "framer-motion";
import type { ThemedNavbarProps } from "@/themes/types";

export function ElegantNavbar({ }: ThemedNavbarProps) {
  const config = useShopConfig();
  const homepage = useHomepage();
  const rawCategories = (config?.curatedBySubject || config?.topCategories || config?.categories || homepage?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    return cat;
  });
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => { }, () => true, () => false);
  const cartItems = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const setCart = useCartStore((s) => s.setCart);
  const shopName = config?.shopName || "Femart";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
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

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-700 ${scrolled
            ? "bg-[#FDF9F6]/95 border-b border-primary/10 py-3 backdrop-blur-xl shadow-sm"
            : "bg-[#FDF9F6]/60 py-6 border-b border-primary/5 backdrop-blur-sm"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:grid lg:grid-cols-3 lg:px-10">

          {/* Mobile: Left Menu | Desktop: Left Links */}
          <div className="flex items-center lg:hidden">
            <Sheet>
              <SheetTrigger>
                <Menu className="size-5 text-primary" />
              </SheetTrigger>
              <SheetContent side="left" className="bg-[#FDF9F6] border-none p-12">
                <SheetTitle className="font-serif italic text-3xl mb-12">{shopName}</SheetTitle>
                <nav className="flex flex-col gap-8">
                  {["Home", "Collections", "Journal", "About"].map((item) => (
                    <Link key={item} href="/" className="text-2xl font-serif italic text-primary/80 hover:text-primary">
                      {item}
                    </Link>
                  ))}
                  <div className="h-px w-20 bg-primary/20 my-4" />
                  {categories.map((cat: any) => (
                    <Link key={cat.id} href={`/view-all/${cat.id}`} className="text-sm font-bold uppercase tracking-[0.3em] text-primary/60 hover:text-primary transition-colors">
                      {cat.name}
                    </Link>
                  ))}
                  <div className="h-px w-20 bg-primary/20 my-4" />
                  {mounted && user ? (
                    <Link href="/profile" className="text-xl font-serif italic text-primary/60">Profile</Link>
                  ) : (
                    <Link href="/login" className="text-xl font-serif italic text-primary/60">Login</Link>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <nav className="hidden items-center gap-10 lg:flex">
            {["Home", "Archive", "Journal"].map((item) => (
              <Link
                key={item}
                href="/"
                className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/70 transition-colors hover:text-primary"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Center: Logo */}
          <Link href="/" className="flex justify-center">
            <h1
              className={`font-serif text-xl font-light tracking-[0.3em] uppercase transition-all duration-700 sm:text-3xl text-primary/90`}
              style={{ fontFamily: "var(--theme-heading-font)", fontStyle: "italic" }}
            >
              {shopName}
            </h1>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-1 sm:gap-6">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex size-10 items-center justify-center transition-colors text-primary/70 hover:text-primary"
            >
              <Search className="size-4" strokeWidth={1.5} />
            </button>

            <button
              onClick={() => setOpen(true)}
              className="relative inline-flex size-10 items-center justify-center transition-colors text-primary/70 hover:text-primary"
            >
              <ShoppingCart className="size-4" strokeWidth={1.5} />
              {mounted && totalCartItems > 0 && (
                <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-white">
                  {totalCartItems}
                </span>
              )}
            </button>

            <div className="hidden h-4 w-px bg-primary/20 sm:block" />

            {mounted && user ? (
              <Link
                href="/profile"
                className="hidden lg:inline-flex size-10 items-center justify-center transition-colors text-primary/70 hover:text-primary"
              >
                <UserCheck className="size-4" strokeWidth={1.5} />
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden lg:inline-flex size-10 items-center justify-center transition-colors text-primary/70 hover:text-primary"
              >
                <User className="size-4" strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Global Search Overlay for Elegant */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#FDF9F6]/95 backdrop-blur-xl p-10"
          >
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute right-10 top-10 flex size-12 items-center justify-center rounded-full border border-primary/10 transition-all hover:bg-primary hover:text-white"
            >
              <X className="size-5" />
            </button>
            <div className="w-full max-w-4xl text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary/60 mb-8 block">Search Our Series</span>
              <input
                autoFocus
                type="text"
                placeholder="TYPE TO SEARCH..."
                className="w-full bg-transparent border-b border-primary/20 py-8 text-center font-serif text-4xl italic outline-none text-primary placeholder:text-primary/30 focus:border-primary/60 transition-all"
              />
              <div className="mt-20 flex flex-wrap justify-center gap-12">
                {categories.slice(0, 4).map((cat: any, index: number) => (
                  <Link
                    key={cat.id}
                    href={`/view-all/${cat.id}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="group flex flex-col items-center gap-4"
                  >
                    <div className="size-20 overflow-hidden rounded-full border border-primary/10 p-1 transition-all group-hover:border-primary/40">
                      <img src={`https://picsum.photos/seed/${cat.id}/200`} className="size-full object-cover rounded-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary/70 group-hover:text-primary">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
