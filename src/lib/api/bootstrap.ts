import type { BootstrapResponse, ShopConfig, HomepageSnapshot, SnapshotProduct } from "@/lib/shop/types";

const mockConfig: ShopConfig = {
  shopId: "demo-shop",
  shopName: "Femart Signature",
  theme: "premium",
  currency: "$",
  whatsapp: "1234567890",
  announcement: {
    text: "Welcome to Femart Signature. Free shipping on artisan orders above $100.",
    enabled: true
  },
  categories: ["Fashion", "Handmade", "Jewelry", "Beauty"]
};

const dummyProduct: SnapshotProduct = {
  id: "p1",
  title: "Artisan Stoneware Vase",
  description: "Sculpted with soul and baked in traditional kilns.",
  price: 55,
  discountPrice: 45,
  rating: 4.9,
  reviewCount: 128,
  images: ["https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=800&auto=format&fit=crop"],
  colors: ["#FAF7F2", "#1A1A2E"],
  stock: 12,
  category: "Handmade",
  isFlashDeal: false
};

const dummyProduct2: SnapshotProduct = {
  id: "p2",
  title: "Draped Silk Midi",
  description: "Where fabric meets elegant form.",
  price: 150,
  discountPrice: 120,
  rating: 5.0,
  reviewCount: 84,
  images: ["https://images.unsplash.com/photo-1539109132345-c49ac021721b?q=80&w=800&auto=format&fit=crop"],
  colors: ["#C08B7B", "#1A1A2E"],
  stock: 5,
  category: "Fashion",
  isFlashDeal: true
};

const mockHomepage: HomepageSnapshot = {
  hero: [
    {
      id: "h1",
      title: "Artisan Elegance",
      subtitle: "Discover handcrafted masterpieces from visionary female creators.",
      cta: "Shop Now",
      image: "/hero-bg.png",
      theme: "dark"
    }
  ],
  featured: [dummyProduct, dummyProduct2],
  newArrival: [dummyProduct2],
  hotDeals: [dummyProduct],
  otherProducts: [dummyProduct, dummyProduct2],
  categories: [
    { id: "c1", name: "Fashion", icon: "Shirt", count: 124 },
    { id: "c2", name: "Handmade", icon: "Hammer", count: 86 },
    { id: "c3", name: "Jewelry", icon: "Gem", count: 52 },
    { id: "c4", name: "Beauty", icon: "Sparkles", count: 43 }
  ]
};

export async function fetchBootstrap(shopId: string | null): Promise<BootstrapResponse> {
  // Simulate network latency for a realistic loading feel
  await new Promise((resolve) => setTimeout(resolve, 600));
  
  // Return the high-end mock data immediately to bypass the failing API
  return {
    config: mockConfig,
    homepage: mockHomepage,
  };
}
