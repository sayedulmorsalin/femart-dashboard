"use client";

import { useState } from "react";
import { ShoppingCart, Heart, Eye, Star, MessageCircle } from "lucide-react";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
}

export default function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = Math.round(
    ((product.price - product.discountPrice) / product.price) * 100
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
  };

  const getBadgeClass = (badge: string) => {
    if (badge === "FLASH") return "flash-badge";
    if (badge === "HOT") return "hot-badge";
    if (badge === "NEW") return "new-badge";
    return "discount-badge";
  };

  if (layout === "list") {
    return (
      <div className="product-card flex-row" id={`product-${product.id}`}>
        <div className="relative w-44 shrink-0 overflow-hidden bg-purple-50">
          <img
            src={product.images[0]}
            alt={product.title}
            className="card-img h-full"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1 p-5 justify-center text-left items-start">
          <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 leading-relaxed">{product.title}</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="stars text-sm text-yellow-500">{"★".repeat(Math.round(product.rating))}</span>
            <span className="text-xs text-gray-400 font-medium">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="price-current text-xl font-extrabold text-purple-600">৳{product.discountPrice.toLocaleString()}</span>
            {discount > 0 && (
              <span className="price-original text-sm line-through text-gray-400">৳{product.price.toLocaleString()}</span>
            )}
            {discount > 0 && (
              <span className="text-xs font-bold text-red-500 bg-red-50 px-2.5 py-1 rounded-md">-{discount}% OFF</span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-card group" id={`product-${product.id}`}>
      {/* Image container */}
      <div className="relative overflow-hidden bg-purple-50/50" style={{ aspectRatio: "1/1" }}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="card-img"
          loading="lazy"
        />

        {/* Badge */}
        {product.badge && (
          <div className={`card-badge ${getBadgeClass(product.badge)}`}>
            {product.badge}
          </div>
        )}

        {/* Discount % */}
        {discount > 0 && !product.badge && (
          <div className="card-badge discount-badge">-{discount}%</div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-md hover:scale-110 transition-transform opacity-0 group-hover:opacity-100"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-pink-500 text-pink-500" : "text-gray-400"}
          />
        </button>

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-purple-950/10 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-10">
          <button className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-purple-600">
            <Eye size={18} />
          </button>
        </div>

        {/* Add to cart hover button */}
        <button
          onClick={handleAddToCart}
          className={`cart-btn z-20 py-3.5 text-sm ${addedToCart ? "bg-emerald-500 translate-y-0" : ""}`}
        >
          <ShoppingCart size={16} />
          {addedToCart ? "Added!" : "Add to Cart"}
        </button>
      </div>

      {/* Info Section - Premium Sizing and Centered Spacing */}
      <div className="product-details flex-1">
        {/* Title */}
        <h3 className="product-title text-sm font-bold text-gray-800 line-clamp-2 hover:text-purple-600 transition-colors w-full">
          {product.title}
        </h3>

        {/* Rating Row - Left aligned */}
        <div className="rating-badge flex items-center gap-1.5 bg-purple-50/80 text-purple-700 text-[11px] font-bold mb-3.5">
          <Star size={11} className="fill-purple-600 text-purple-600" />
          <span>{product.rating}</span>
          <span className="text-purple-400 font-semibold">({product.reviews.toLocaleString()} reviews)</span>
        </div>

        {/* Price Section */}
        <div className="flex items-baseline gap-2 mt-auto mb-2 w-full">
          <span className="price-current text-purple-600 text-lg md:text-xl font-black">
            ৳{product.discountPrice.toLocaleString()}
          </span>
          {discount > 0 && (
            <span className="price-original text-xs md:text-sm font-medium line-through text-gray-400">
              ৳{product.price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Discount & colors row - Unified horizontal row with nice spacing */}
        <div className="flex items-center justify-between gap-2 mt-1.5 w-full border-t border-gray-100/70 pt-3">
          {discount > 0 ? (
            <span className="text-[10px] font-extrabold text-pink-600 bg-pink-50 px-2 py-0.5 rounded uppercase tracking-wider shrink-0">
              {discount}% OFF
            </span>
          ) : (
            <span className="text-[10px] font-bold text-purple-500 bg-purple-50 px-2 py-0.5 rounded uppercase shrink-0">
              Standard
            </span>
          )}

          {product.colors && (
            <div className="flex gap-1 flex-wrap justify-end">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c}
                  className="text-[9px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded shrink-0"
                >
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* WhatsApp Inquiry Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            const msg = encodeURIComponent(`Hi, I'm interested in "${product.title}"`);
            window.open(`https://wa.me/880XXXXXXXXX?text=${msg}`, "_blank");
          }}
          className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 shadow-sm"
          style={{ background: "#25d366" }}
        >
          <MessageCircle size={14} /> WhatsApp Inquiry
        </button>
      </div>
    </div>
  );
}
