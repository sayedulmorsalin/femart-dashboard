"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useSearchProducts } from "@/hooks/use-products";
import { Input } from "@/components/ui/input";
import { getMediaUrl } from "@/lib/utils";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { data: results, isLoading } = useSearchProducts(query);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="search-input"
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => query && setIsOpen(true)}
          className="h-11 rounded-full border-border bg-secondary/50 pl-10 pr-10 text-sm shadow-none transition-all focus:bg-background focus:ring-1 focus:ring-primary focus:shadow-sm"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      {isOpen && query && (
        <div className="absolute top-full z-50 mt-3 w-full overflow-hidden rounded-2xl border border-border bg-background shadow-2xl animate-in fade-in zoom-in-95 duration-200">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : results && results.length > 0 ? (
            <div className="max-h-[400px] overflow-y-auto py-2">
              <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                Products
              </div>
              {results.slice(0, 6).map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    setIsOpen(false);
                    setQuery("");
                    router.push(`/product-details/${product.id}`);
                  }}
                  className="flex w-full items-center gap-4 px-4 py-3 text-left transition-all hover:bg-secondary/50 active:scale-[0.98]"
                >
                  <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <img
                      src={getMediaUrl(product.images[0])}
                      alt={product.title}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {product.title}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-primary">
                      ৳{product.discountPrice.toFixed(2)}
                      <span className="ml-2 text-[10px] font-normal text-muted-foreground line-through">
                        ৳{product.price.toFixed(2)}
                      </span>
                    </p>
                  </div>
                </button>
              ))}
              <div className="border-t border-border mt-2 p-2 px-4">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    router.push(`/view-all/all-products?q=${encodeURIComponent(query)}`);
                  }}
                  className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors py-2"
                >
                  View all results
                </button>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-muted-foreground">
              <p>No products found for &ldquo;<span className="font-bold text-foreground">{query}</span>&rdquo;</p>
              <p className="mt-1 text-xs opacity-60">Try searching for something else</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
