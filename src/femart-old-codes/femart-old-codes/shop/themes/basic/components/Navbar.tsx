"use client";

// ─── Basic Navbar ──────────────────────────────────────────────────────
// Clean, functional navbar. Purple accent with bold serif logo.
// This is the original Femart navbar style.

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  User,
  UserCheck,
  Menu,
  ChevronRight,
  Globe,
  Camera,
  MessageCircle,
  Phone,
  Mail,
  Layers,
  Sparkles,
  Gem,
  Flower2,
  Flame,
  Zap,
  ShoppingBag,
  Infinity,
  Search
} from "lucide-react";

const iconMap: Record<string, any> = {
  saree: Layers,
  blouse: Sparkles,
  jewelry: Gem,
  beauty: Flower2,
  trending: Flame,
  exclusive: Zap,
  collection: ShoppingBag,
  all: Infinity,
  default: ShoppingBag
};

function getIcon(name: string) {
  const lower = name.toLowerCase();
  for (const key in iconMap) {
    if (lower.includes(key)) return iconMap[key];
  }
  return iconMap.default;
}

import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { SearchBar } from "@/components/search-bar";
import { useCartStore } from "@/store/cart-store";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useShopConfig, useHomepage } from "@/lib/shop/shop-context";
import { useTheme } from "@/lib/theme/theme-context";
import { auth, db } from "@/lib/firebase";
import { motion, AnimatePresence } from "framer-motion";
import type { ThemedNavbarProps } from "@/themes/types";

export function BasicNavbar({ }: ThemedNavbarProps) {
  const config = useShopConfig();
  const homepage = useHomepage();
  const { theme } = useTheme();

  const rawCategories = config?.categories || homepage?.categories || [];
  const categories = rawCategories.map((cat: any) => {
    if (typeof cat === "string") {
      return { id: cat.toLowerCase(), name: cat };
    }
    return cat;
  });

  const [scrolled, setScrolled] = useState(false);
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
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
            if (data.cart && Array.isArray(data.cart)) {
              setCart(data.cart);
            }
          }
        } catch (error) {
          console.error("Error fetching cart from Firestore:", error);
        }
      }
    });

    return () => unsubscribe();
  }, [setCart]);

  const totalCartItems = cartItems.reduce((t, i) => t + i.quantity, 0);
  const userLabel = user?.displayName || user?.email || "Signed in";

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled
          ? "bg-background/95 border-b shadow-sm backdrop-blur-md"
          : "bg-background"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 pr-9 sm:gap-4 sm:px-4 lg:px-6">
        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-all hover:bg-secondary active:scale-95 lg:hidden">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-full border-none p-0 sm:w-[400px]">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <div className="flex h-full flex-col bg-background">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/50 p-6">
                <Link
                  href="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-primary font-serif text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {shopName}
                </Link>
              </div>

              {/* Navigation */}
              <nav className="flex-1 space-y-6 overflow-y-auto p-8 pt-10">
                <div className="space-y-4">
                  {["Home", "Shop", "Hot Deals"].map((item: any, index: number) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href="/"
                        onClick={() => setIsMenuOpen(false)}
                        className="font-serif text-4xl font-bold tracking-tight text-primary transition-opacity hover:opacity-60"
                      >
                        {item}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => setShowMobileCategories((open) => !open)}
                    className="flex w-full items-center justify-between py-4 text-left font-serif text-2xl font-bold text-primary/80"
                  >
                    Categories
                    <ChevronRight className={`size-6 transition-transform duration-300 ${showMobileCategories ? "rotate-90" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {showMobileCategories && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-2 pb-6 pl-2">
                          {categories.map((cat: any, index: number) => {
                            const Icon = getIcon(cat.name);
                            return (
                              <Link
                                key={cat.id}
                                href={`/view-all/${cat.id}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-4 py-3 transition-all hover:translate-x-2"
                              >
                                <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                                  <Icon className="size-5" />
                                </span>
                                <span className="text-sm font-bold uppercase tracking-widest text-primary/70">
                                  {cat.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  {["About", "Shipping", "Returns"].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Link
                        href="/"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary"
                      >
                        {item}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              {/* Footer */}
              <div className="border-t border-border/50 bg-secondary/30 p-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Follow Us</h4>
                    <div className="flex gap-4">
                      {[Camera, Globe, MessageCircle].map((Icon, i) => (
                        <a key={i} href="#" className="text-primary/60 transition-colors hover:text-primary">
                          <Icon className="size-5" />
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Contact</h4>
                    <div className="space-y-2">
                      <a href="tel:+" className="flex items-center gap-2 text-[10px] font-bold text-primary/70">
                        <Phone className="size-3" /> Call Us
                      </a>
                      <a href="mailto:+" className="flex items-center gap-2 text-[10px] font-bold text-primary/70">
                        <Mail className="size-3" /> Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link href="/" className="shrink-0">
          <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
            {shopName}
          </h1>
        </Link>

        {/* Search - Desktop */}
        <div className="hidden flex-1 justify-center lg:flex">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Search - Mobile Trigger */}
          <Sheet open={isSearchOpen} onOpenChange={setIsSearchOpen}>
            <SheetTrigger className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary lg:hidden">
              <Search className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="!w-screen !max-w-full sm:!max-w-lg border-none p-0">
              <div className="flex h-full flex-col bg-background p-8 pt-20">
                <div className="mb-8 text-center">
                  <SheetTitle className="font-serif text-3xl font-bold tracking-tight">Search</SheetTitle>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground/60">
                    Find your next favorite piece
                  </p>
                </div>

                <div className="relative">
                  <SearchBar />
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-secondary/30 p-4 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Trending</p>
                    <p className="mt-1 text-xs font-bold">New Arrivals</p>
                  </div>
                  <div className="rounded-2xl bg-secondary/30 p-4 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Popular</p>
                    <p className="mt-1 text-xs font-bold">Best Sellers</p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* Cart */}
          <button
            onClick={() => setOpen(true)}
            className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
          >
            <ShoppingCart className="size-5" />
            {mounted && totalCartItems > 0 && (
              <span className="absolute right-0 top-0 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* User */}
          {mounted && user ? (
            <Link
              href="/profile"
              title={`View profile for ${userLabel}`}
              className="relative inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <span className="sr-only">View Profile</span>
              <UserCheck className="size-5" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <User className="size-5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
