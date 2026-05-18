"use client";

import Link from "next/link";
import { useShopConfig } from "@/lib/shop/shop-context";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

export function CategorySidebar() {
  const [active, setActive] = useState<string | null>(null);
  const config = useShopConfig();

  // Resolve categories from config
  const rawCategories = (config?.topCategories || config?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat, icon: "✨" };
    return cat;
  });

  return (
    <div className="hidden h-fit rounded-lg border border-border bg-card p-2 shadow-sm lg:block">
      <div className="mb-3 px-3 pt-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          Browse Categories
        </h3>
      </div>
      <nav className="space-y-0.5">
        {categories.map((cat) => {
          const isActive = active === cat.id;

          return (
            <div key={cat.id}>
              <Link
                href={`/view-all/${cat.id}`}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all ${
                  isActive
                    ? "bg-secondary font-semibold text-primary"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <span className="flex-1 text-left">{cat.name}</span>
                <ChevronRight
                  className="size-3 text-muted-foreground/30 group-hover:text-primary transition-transform"
                />
              </Link>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
