import { useQuery } from "@tanstack/react-query";
import { 
  fetchAllProducts, 
  searchProducts, 
  fetchProductsByCategory, 
  fetchNewArrivals, 
  fetchHotDeals,
  fetchProductById,
  fetchProductsBySection,
} from "@/lib/api/products";
import { useShop } from "@/lib/shop/ShopProvider";

export function useProducts() {
  const { shopId } = useShop();
  return useQuery({
    queryKey: ["products", shopId],
    queryFn: () => fetchAllProducts(shopId),
  });
}

export function useSearchProducts(query: string) {
  const { shopId } = useShop();
  return useQuery({
    queryKey: ["products", "search", shopId, query],
    queryFn: () => searchProducts(shopId, query),
    enabled: query.length > 0,
  });
}

export function useProductsByCategory(category: string) {
  const { shopId } = useShop();
  return useQuery({
    queryKey: ["products", "category", shopId, category],
    queryFn: () => fetchProductsByCategory(shopId, category),
    enabled: !!category,
  });
}

export function useProductsBySection(section: string) {
  const { shopId } = useShop();
  return useQuery({
    queryKey: ["products", "section", shopId, section],
    queryFn: () => fetchProductsBySection(shopId, section),
    enabled: !!section,
  });
}

export function useNewArrivals() {
  return useProductsBySection("new-arrivals");
}

export function useHotDeals() {
  return useProductsBySection("hot-deals");
}

export function useProductById(productId: string) {
  const { shopId } = useShop();
  return useQuery({
    queryKey: ["products", "detail", shopId, productId],
    queryFn: () => fetchProductById(shopId, productId),
    enabled: !!productId,
  });
}

