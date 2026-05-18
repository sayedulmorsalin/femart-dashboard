"use client";

import { X, ShoppingCart, Minus, Plus, Heart, Share2, Grid, Camera, RotateCcw, ChevronUp, ChevronDown, MessageSquare, Loader2 } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart-store";
import { useState, useEffect } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fetchProductById } from "@/lib/api/products";
import { useShopConfig } from "@/lib/shop/shop-context";
import { getMediaUrl } from "@/lib/utils";

interface ProductModalProps {
  product: Product; // Initial product data from KV
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product: initialProduct, isOpen, onClose }: ProductModalProps) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<Product>(initialProduct);
  const [loading, setLoading] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const config = useShopConfig();

  // Fetch full details from D1 when modal opens
  useEffect(() => {
    if (isOpen && initialProduct.id) {
      const loadFullProduct = async () => {
        setLoading(true);
        try {
          const fullProduct = await fetchProductById(config?.shopId || null, initialProduct.id);
          if (fullProduct) {
            setProduct(fullProduct as unknown as Product);
          }
        } catch (error) {
          console.error("Failed to fetch product details from D1:", error);
        } finally {
          setLoading(false);
        }
      };
      loadFullProduct();
    }
  }, [isOpen, initialProduct.id, config?.shopId]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleWhatsAppClick = () => {
    const whatsapp = config?.whatsapp || "1234567890";
    const message = `Hello, I'm interested in buying ${product.title} (ID: ${product.id}, Quantity: ${quantity}). Price: ৳${product.discountPrice}`;
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 lg:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className={`relative z-10 w-full bg-background shadow-2xl transition-all duration-700 sm:rounded-[2.5rem] overflow-hidden ${
        isDesktop 
          ? "max-w-6xl aspect-[1.8/1]" 
          : "h-[100dvh] rounded-none"
      }`}>
        
        {/* Loading Overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-background/60 backdrop-blur-md"
            >
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="size-10 animate-spin text-primary" />
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40">Fetching from D1 Store...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-8 top-8 z-30 flex size-12 items-center justify-center rounded-full bg-background/80 text-primary backdrop-blur-md transition-all hover:bg-primary hover:text-primary-foreground shadow-sm"
        >
          <X className="size-6" />
        </button>

        {isDesktop ? (
          <div className="flex h-full">
            {/* Gallery Section */}
            <div className="relative w-[55%] bg-secondary/30 flex items-center justify-center p-20">
              <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
                {product.images.map((img, i) => (
                  <div key={i} className={`size-1.5 rounded-full transition-all duration-500 ${i === 0 ? 'bg-primary h-6' : 'bg-primary/20'}`} />
                ))}
              </div>
              <motion.img 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                src={getMediaUrl(product.images[0])} 
                alt={product.title}
                className="max-h-full w-auto object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)]"
              />
              {/* Badge */}
              <div className="absolute top-12 left-12 flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/40">New Season</span>
                <div className="h-px w-8 bg-primary/20" />
              </div>
            </div>

            {/* Info Section */}
            <div className="flex-1 flex flex-col p-16 justify-center">
              <div className="space-y-10">
                <div className="space-y-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/40">Premium Collection</span>
                  <h2 className="font-serif text-5xl font-bold tracking-tight text-primary leading-tight">
                    {product.title}
                  </h2>
                  <div className="flex items-center gap-6 pt-2">
                    <span className="text-3xl font-bold text-primary">{config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.discountPrice.toFixed(2)}</span>
                    <span className="text-lg text-muted-foreground/30 line-through decoration-muted-foreground/30">{config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/60">Select Size</p>
                    <div className="flex gap-3">
                      {product.sizes?.map((size) => (
                        <button 
                          key={size}
                          className="flex h-12 min-w-[56px] items-center justify-center rounded-xl border border-border text-xs font-bold transition-all hover:border-primary hover:bg-primary/5 active:scale-95"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground/80 max-w-md italic">
                    &quot;{product.description}&quot;
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex gap-4">
                    <div className="flex h-16 items-center rounded-full border border-border px-6 gap-6">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-primary/40 hover:text-primary transition-colors"><Minus className="size-4" /></button>
                      <span className="min-w-4 text-center font-bold text-primary">{quantity}</span>
                      <button onClick={() => setQuantity(quantity + 1)} className="text-primary/40 hover:text-primary transition-colors"><Plus className="size-4" /></button>
                    </div>
                    <Button 
                      onClick={() => {
                        addItem(product, product.colors?.[0] || "");
                        onClose();
                      }}
                      className="flex-1 h-16 rounded-full bg-primary text-[11px] font-bold uppercase tracking-[0.3em] text-primary-foreground shadow-2xl transition-all hover:scale-[1.02] active:scale-95"
                    >
                      Add to Shopping Bag
                    </Button>
                  </div>
                  <button 
                    onClick={handleWhatsAppClick}
                    className="flex h-14 w-full items-center justify-center gap-3 rounded-full border border-border/50 text-[10px] font-bold uppercase tracking-[0.3em] text-primary/60 transition-all hover:bg-secondary/50"
                  >
                    <MessageSquare className="size-4" />
                    Inquiry via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full bg-background overflow-y-auto pb-40">
            <div className="relative aspect-square w-full bg-secondary/20 flex items-center justify-center p-12">
              <img src={getMediaUrl(product.images[0])} alt={product.title} className="size-full object-contain drop-shadow-2xl" />
            </div>
            
            <div className="p-8 space-y-10">
              <div className="space-y-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/40">Exclusive Selection</span>
                <h2 className="font-serif text-3xl font-bold text-primary leading-tight">{product.title}</h2>
                <div className="flex items-center gap-4 pt-1">
                  <span className="text-2xl font-bold text-primary">{config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.discountPrice.toFixed(2)}</span>
                  <span className="text-base text-muted-foreground/30 line-through">{config?.currency === "BDT" ? "৳" : (config?.currency || "৳")}{product.price.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/60">Product Story</p>
                <p className="text-sm leading-relaxed text-muted-foreground/80 italic">
                  {product.description}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-primary/60">Available Sizes</p>
                <div className="flex gap-2">
                  {product.sizes?.map((size) => (
                    <button key={size} className="flex h-12 min-w-[50px] items-center justify-center rounded-xl border border-border text-xs font-bold">{size}</button>
                  ))}
                </div>
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-6 pb-12 bg-background/80 backdrop-blur-xl border-t border-border/50 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-14 items-center rounded-full border border-border px-4 gap-4">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="size-4 text-primary/40" /></button>
                    <span className="min-w-4 text-center font-bold text-primary">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)}><Plus className="size-4 text-primary/40" /></button>
                  </div>
                  <Button 
                    onClick={() => {
                      addItem(product, product.colors?.[0] || "");
                      onClose();
                    }}
                    className="flex-1 h-14 rounded-full bg-primary text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-xl"
                  >
                    Add to Bag
                  </Button>
                </div>
                <button 
                  onClick={handleWhatsAppClick}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border/50 text-[9px] font-bold uppercase tracking-widest text-primary/60"
                >
                  <MessageSquare className="size-4" /> Inquiry via WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
