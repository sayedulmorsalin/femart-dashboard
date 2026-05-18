export const SHOPS = [
  {
    id: "1",
    name: "Aura Ceramics",
    tagline: "Sculpted with soul",
    category: "Handmade",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=800&auto=format&fit=crop",
    featured: true,
    slug: "aura-ceramics"
  },
  {
    id: "2",
    name: "Bloom Atelier",
    tagline: "Timeless elegance",
    category: "Jewelry",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop",
    featured: true,
    slug: "bloom-atelier"
  },
  {
    id: "3",
    name: "Silk & Stone",
    tagline: "Where fabric meets form",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
    featured: true,
    slug: "silk-stone"
  },
  {
    id: "4",
    name: "Luna Botanica",
    tagline: "Nature, refined",
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop",
    featured: true,
    slug: "luna-botanica"
  },
  {
    id: "5",
    name: "Velvet & Thread",
    tagline: "Woven with intention",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop",
    featured: false,
    slug: "velvet-thread"
  }
];

export const PRODUCTS = [
  {
    id: "p1",
    name: "Artisan Stoneware Vase",
    price: "$45",
    shop: "Aura Ceramics",
    image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p2",
    name: "Gilded Leaf Earrings",
    price: "$32",
    shop: "Bloom Atelier",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p3",
    name: "Draped Silk Midi",
    price: "$120",
    shop: "Silk & Stone",
    image: "https://images.unsplash.com/photo-1539109132345-c49ac021721b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "p4",
    name: "Botanical Glow Elixir",
    price: "$28",
    shop: "Luna Botanica",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=800&auto=format&fit=crop"
  }
];

export const CATEGORIES = [
  { 
    name: "Fashion", 
    icon: "Shirt", 
    color: "bg-[#F4E4DC] text-[#A67466]",
    image: "/categories/fashion.png",
    count: "124 Shops",
    description: "Curated slow fashion and conscious textiles."
  },
  { 
    name: "Handmade", 
    icon: "Hammer", 
    color: "bg-[#E8E4DF] text-[#8B7355]",
    image: "/categories/handmade.png",
    count: "86 Shops",
    description: "Artisanal ceramics and traditional crafts."
  },
  { 
    name: "Jewelry", 
    icon: "Gem", 
    color: "bg-[#FFF3E0] text-[#B08D4F]",
    image: "/categories/jewelry.png",
    count: "52 Shops",
    description: "Hand-forged adornments and timeless metals."
  },
  { 
    name: "Beauty", 
    icon: "Sparkles", 
    color: "bg-[#E8F0E4] text-[#6B8F6B]",
    image: "/categories/beauty.png",
    count: "43 Shops",
    description: "Organic skincare and botanical self-care."
  }
];
