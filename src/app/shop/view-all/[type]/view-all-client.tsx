"use client";

import { useParams } from "next/navigation";
import { 
  useProducts, 
  useProductsByCategory, 
  useProductsBySection 
} from "@/hooks/use-products";
import { useActiveTheme } from "@/lib/theme/theme-context";
import { useShopConfig } from "@/lib/shop/shop-context";
import { Skeleton } from "@/components/ui/skeleton";

const sectionMap = {
  "new-arrivals": { 
    title: "New Arrivals", 
    subtitle: "Browse our latest fashion collections",
    dbValue: "New Arrivals"
  },
  "hot-deals": { 
    title: "Hot Deals", 
    subtitle: "Incredible discounts on trending items",
    dbValue: "Hot Deals"
  },
  "trending": { 
    title: "Trending Products", 
    subtitle: "Discover what's popular in our store right now",
    dbValue: "Trending"
  },
  "featured": {
    title: "Featured Collection",
    subtitle: "Handpicked premium items for you",
    dbValue: "Featured"
  }
};

interface ViewAllClientProps {
  type?: string;
}

export default function ViewAllClient({ type: propType }: ViewAllClientProps) {
  const params = useParams();
  let type = (propType || params.type as string || "").toLowerCase();
  
  // Normalize types
  if (type === "newarrivals") type = "new-arrivals";
  if (type === "hotdeals") type = "hot-deals";
  if (type === "featuredproducts") type = "featured";
  if (type === "all") type = "all-products";

  const config = useShopConfig();

  // 1. Resolve Categories
  const rawCategories = (config?.categories || []) as (string | any)[];
  const categories = rawCategories.map((cat) => {
    if (typeof cat === "string") return { id: cat.toLowerCase(), name: cat };
    return cat;
  });

  const isCategory = categories.some((cat) => cat.id === type);
  const category = categories.find((cat) => cat.id === type);

  // 2. Resolve Sections
  const isSection = Object.keys(sectionMap).includes(type);
  const section = sectionMap[type as keyof typeof sectionMap];

  // 3. Page Metadata
  const pageConfig = category
    ? { title: category.name, subtitle: `Browse all ${category.name.toLowerCase()} items` }
    : section
      ? { title: section.title, subtitle: section.subtitle }
      : { title: "All Products", subtitle: "Explore our entire catalog of premium items" };

  // 4. Data Fetching (D1)
  const allProducts = useProducts();
  const categoryProducts = useProductsByCategory(category?.name || type);
  const sectionProducts = useProductsBySection(section?.dbValue || type);

  // Exceptional handling for "all-products" to show all latest items
  const query = (type === "all-products")
    ? allProducts
    : isCategory
      ? categoryProducts
      : isSection
        ? sectionProducts
        : allProducts;

  const { data: products, isLoading } = query;
  const { components } = useActiveTheme();
  const { ProductCard } = components;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-black text-gray-900 sm:text-5xl dark:text-gray-100" style={{ fontFamily: "var(--theme-heading-font)" }}>
          {pageConfig.title}
        </h1>
        <p className="mt-4 text-gray-500 dark:text-gray-400">
          {pageConfig.subtitle}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-border/40 bg-card shadow-sm"
            >
              <Skeleton className="aspect-[4/5] w-full" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!isLoading && products?.length === 0 && (
        <div className="flex h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/40">
          <p className="text-muted-foreground">No products found in this {isCategory ? 'category' : 'section'}.</p>
        </div>
      )}
    </section>
  );
}
