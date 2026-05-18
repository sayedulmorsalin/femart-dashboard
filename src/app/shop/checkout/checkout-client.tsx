"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { districtToThanas } from "@/lib/districts";
import { MapPin, Phone, User as UserIcon, Home, Loader2, CreditCard, ChevronDown, CheckCircle2 } from "lucide-react";
import { placeOrder, type OrderPayload } from "@/lib/api/orders";
import { useShop } from "@/lib/shop/ShopProvider";
import { getMediaUrl } from "@/lib/utils";

export default function CheckoutClient() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { shopId } = useShop();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zila, setZila] = useState("");
  const [thana, setThana] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setMounted(true), []);

  const subtotal = getTotalPrice();
  const deliveryCharge = zila === "Dhaka" ? 60 : zila ? 120 : 0;
  const total = subtotal + deliveryCharge;

  useEffect(() => {
    if (items.length === 0 && !orderSuccess) {
      router.push("/");
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            
            // Handle new schema (addresses array)
            const defaultAddr = data.addresses?.find((a: any) => a.isDefault) || data.addresses?.[0];
            
            if (defaultAddr) {
              setName(defaultAddr.name || data.name || currentUser.displayName || "");
              setPhone(defaultAddr.phone || data.phone || "");
              setZila(defaultAddr.zila || data.zila || "");
              setThana(defaultAddr.thana || data.thana || "");
              setAddress(defaultAddr.address || data.address || "");
            } else {
              // Legacy fallback
              setName(data.name || currentUser.displayName || "");
              setPhone(data.phone || "");
              setZila(data.zila || "");
              setThana(data.thana || "");
              setAddress(data.address || "");
            }
          } else {
            setName(currentUser.displayName || "");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, items.length, orderSuccess]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary/20" />
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setPlacingOrder(true);
    setError("");
    setMessage("");

    try {
      const orderData: OrderPayload = {
        shopId,
        userId: user ? user.uid : null,
        customerDetails: {
          name: name.trim(),
          phone: phone.trim(),
          zila: zila.trim(),
          thana: thana.trim(),
          address: address.trim(),
          email: user?.email || null,
        },
        items: items.map(item => ({
          productId: item.product.id,
          title: item.product.title,
          price: item.product.discountPrice,
          quantity: item.quantity,
          selectedColor: item.selectedColor || null,
          image: item.product.images[0],
        })),
        paymentMethod,
        subtotal,
        deliveryCharge,
        total,
      };

      // 1. Process via Worker/D1 (Global Source of Truth)
      await placeOrder(orderData);

      // 2. Sync to Firebase (User History - Source of truth for Profile)
      // This ensures the order appears in the user's /profile page immediately.
      await addDoc(collection(db, "orders"), {
        ...orderData,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      setOrderSuccess(true);
      clearCart();
    } catch (err) {
      console.error("Error placing order:", err);
      setError(err instanceof Error ? err.message : "Failed to place order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-32 text-center">
        <div className="mb-8 rounded-full bg-secondary p-6 text-primary">
          <CheckCircle2 className="size-20" />
        </div>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground">Order Placed Successfully!</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Thank you for shopping with us. We have received your order and will process it shortly.
        </p>
        <Button
          onClick={() => router.push("/")}
          className="mt-10 h-14 rounded-full px-10 bg-primary text-[11px] font-bold uppercase tracking-widest text-primary-foreground shadow-xl transition-all active:scale-95"
        >
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground mb-12">Checkout</h1>
      
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left Column: Form */}
        <div className="flex-1 space-y-10">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <h2 className="mb-10 flex items-center font-serif text-2xl font-bold">
              <MapPin className="mr-4 size-6 text-accent" />
              Delivery Details
            </h2>
            
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" htmlFor="name">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60" />
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name"
                      className="h-12 rounded-lg border-border bg-secondary/30 pl-11 focus:bg-background"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" htmlFor="phone">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60" />
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX XXXXXX"
                      className="h-12 rounded-lg border-border bg-secondary/30 pl-11 focus:bg-background"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" htmlFor="zila">
                    Zila / District
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60 pointer-events-none" />
                    <select
                      id="zila"
                      value={zila}
                      onChange={(e) => {
                        setZila(e.target.value);
                        setThana("");
                      }}
                      className="h-12 w-full appearance-none rounded-lg border border-border bg-secondary/30 pl-11 pr-11 text-xs font-bold uppercase tracking-widest outline-none transition-colors focus:bg-background"
                      required
                    >
                      <option value="" disabled>Select District</option>
                      {Object.keys(districtToThanas).sort().map((district) => (
                        <option key={district} value={district}>{district}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" htmlFor="thana">
                    Thana / Upazila
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60 pointer-events-none" />
                    <select
                      id="thana"
                      value={thana}
                      onChange={(e) => setThana(e.target.value)}
                      className="h-12 w-full appearance-none rounded-lg border border-border bg-secondary/30 pl-11 pr-11 text-xs font-bold uppercase tracking-widest outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus:bg-background"
                      required
                      disabled={!zila}
                    >
                      <option value="" disabled>Select Thana</option>
                      {zila && (districtToThanas[zila] || []).sort().map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground" htmlFor="address">
                  Full Address
                </label>
                <div className="relative">
                  <Home className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/60" />
                  <Input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No, Road No, Area"
                    className="h-12 rounded-lg border-border bg-secondary/30 pl-11 focus:bg-background"
                    required
                  />
                </div>
              </div>
            </form>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <h2 className="mb-10 flex items-center font-serif text-2xl font-bold">
              <CreditCard className="mr-4 size-6 text-accent" />
              Payment Method
            </h2>
            
            <div className="space-y-4">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-5 items-center justify-center rounded-full border border-primary">
                    <div className="size-2.5 rounded-full bg-primary" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-foreground">Cash on Delivery</span>
                </div>
                <CreditCard className="size-5 text-primary" />
              </label>
            </div>
            
            {error && (
              <div className="mt-8 rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-[10px] font-bold uppercase tracking-widest text-destructive">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="w-full lg:w-[420px] shrink-0">
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h2 className="mb-10 font-serif text-2xl font-bold">Order Summary</h2>
            
            <div className="mb-6 max-h-64 overflow-y-auto pr-2 space-y-4">
              {items.map((item, index) => (
                <div key={`${item.product.id}-${item.selectedColor || index}`} className="flex gap-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <Image
                      src={getMediaUrl(item.product.images[0])}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <h3 className="line-clamp-1 text-sm font-medium">
                      {item.product.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      <span>Qty: {item.quantity}</span>
                      <span className="text-primary">
                        ৳{(item.product.discountPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-border pt-8">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground">৳{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>Delivery Charge</span>
                <span className="text-foreground">
                  {zila ? `৳${deliveryCharge.toFixed(2)}` : "TBD"}
                </span>
              </div>
              
              <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
                <span className="font-serif text-xl font-bold">Total</span>
                <span className="text-3xl font-bold text-primary">
                  ৳{total.toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              form="checkout-form"
              className="mt-10 h-14 w-full rounded-full bg-primary text-[11px] font-bold uppercase tracking-widest text-primary-foreground shadow-xl transition-all active:scale-[0.98]"
              disabled={placingOrder || !zila || items.length === 0}
            >
              {placingOrder ? (
                <>
                  <Loader2 className="mr-2 size-6 animate-spin" />
                  Placing Order...
                </>
              ) : (
                "Place Order"
              )}
            </Button>
            
            {!zila && (
              <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-widest text-accent opacity-60">
                Please select a District/Zila to see delivery charge.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
