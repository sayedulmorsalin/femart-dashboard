"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { getMediaUrl } from "@/lib/utils";

export function CartDrawer() {
  const { 
    items, 
    isOpen, 
    setOpen, 
    removeItem, 
    updateQuantity, 
    getTotalPrice 
  } = useCartStore();
  
  const drawerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const subtotal = getTotalPrice();
  const deliveryCharge = items.length > 0 ? 5.00 : 0; // Example delivery charge
  const total = subtotal + deliveryCharge;

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, setOpen]);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 z-[100] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <div 
        ref={drawerRef}
        className={`fixed bottom-0 right-0 top-0 z-[101] flex w-full max-w-[450px] flex-col bg-background shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/50 p-8">
          <div className="flex items-center gap-4">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary">
              Cart
            </h2>
            <div className="rounded-full bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary/60">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </div>
          </div>
          <button 
            onClick={() => setOpen(false)}
            className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-secondary"
          >
            <X className="size-5 text-primary" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-hide">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-8 flex size-28 items-center justify-center rounded-full bg-secondary/50">
                <ShoppingBag className="size-10 text-primary/20" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">Your cart is empty</h3>
              <p className="mt-4 max-w-[240px] text-xs font-medium leading-relaxed text-muted-foreground/60">
                Discover our latest collections and find something you love.
              </p>
              <Button 
                onClick={() => setOpen(false)}
                className="mt-10 h-14 rounded-full px-10 bg-primary text-[10px] font-bold uppercase tracking-widest text-primary-foreground shadow-xl transition-all active:scale-95"
              >
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Free Shipping Indicator */}
              <div className="rounded-2xl border border-primary/10 bg-secondary/30 p-6 text-center">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70">
                  {subtotal >= 150 
                    ? "🎉 You've unlocked FREE Shipping!" 
                    : `Add ৳${(150 - subtotal).toFixed(2)} more for FREE Shipping`}
                </p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-primary/10">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 ease-out" 
                    style={{ width: `${Math.min((subtotal / 150) * 100, 100)}%` }} 
                  />
                </div>
              </div>

              <div className="space-y-8">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.selectedColor}`} className="flex gap-6">
                    {/* Item Image */}
                    <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl bg-secondary">
                      <img 
                        src={getMediaUrl(item.product.images[0])} 
                        alt={item.product.title}
                        className="size-full object-cover"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex flex-1 flex-col justify-between py-2">
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="line-clamp-2 font-serif text-lg font-bold text-primary">
                            {item.product.title}
                          </h4>
                          <button 
                            onClick={() => removeItem(item.product.id)}
                            className="text-muted-foreground/30 transition-colors hover:text-destructive"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        {item.selectedColor && (
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                            Color: {item.selectedColor}
                          </p>
                        )}
                      </div>

                      <div className="flex items-end justify-between">
                        <div className="flex items-center gap-4 rounded-full border border-border p-1">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-bold text-primary">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <p className="text-lg font-bold text-primary">
                          ৳{(item.product.discountPrice * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border/50 bg-secondary/10 p-10">
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-primary">৳{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                <span>Estimated Shipping</span>
                <span className="text-primary">
                  {subtotal >= 150 ? "FREE" : `৳${deliveryCharge.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-3xl font-bold text-primary">Total</span>
                  <div className="text-right">
                    <span className="font-serif text-3xl font-bold text-primary">
                      ৳{(subtotal >= 150 ? subtotal : total).toFixed(2)}
                    </span>
                    <p className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Inclusive of all taxes</p>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => {
                setOpen(false);
                router.push("/checkout");
              }}
              className="group mt-10 h-16 w-full rounded-full bg-primary text-[11px] font-bold uppercase tracking-[0.3em] text-primary-foreground shadow-2xl transition-all active:scale-[0.98]"
            >
              Begin Checkout
              <ArrowRight className="ml-3 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
