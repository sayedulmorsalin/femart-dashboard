export interface Product {
  id: string;
  title: string;
  price: number;
  discountPrice: number;
  images: string[];
  badge?: string;
  category: string;
  rating: number;
  reviews: number;
  sold?: number;
  colors?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
  bgColor: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  color: string;
}
