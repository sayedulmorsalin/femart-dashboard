"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { districtToThanas } from "@/lib/districts";
import { 
  MapPin, 
  Phone, 
  User as UserIcon, 
  Home, 
  Loader2, 
  Save, 
  LogOut, 
  Mail, 
  ChevronDown, 
  Package, 
  Settings, 
  LayoutDashboard, 
  ShoppingBag,
  CreditCard,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  UserCheck,
  ArrowRight,
  Heart,
  Plus,
  Trash2,
  Globe,
  Coins,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveTheme, useTheme } from "@/lib/theme/theme-context";
import { useShopConfig } from "@/lib/shop/shop-context";
import type { UserProfile, UserAddress } from "@/types/user";

type OrderItem = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  selectedColor: string | null;
  image: string;
};

type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: Timestamp | null;
  paymentMethod: string;
};

export default function ProfileClient() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const config = useShopConfig();
  const { themeName } = useTheme();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "orders" | "addresses" | "wishlist" | "settings">("dashboard");
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  
  // Local state for profile editing (Settings tab)
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
  // New Address state
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<Partial<UserAddress>>({
    label: "Home",
    isDefault: false
  });

  const isPremium = themeName === "premium" || themeName === "elegant";
  const shopName = config?.shopName || "Femart";

  useEffect(() => setMounted(true), []);

  const fetchOrders = async (userId: string) => {
    setOrdersLoading(true);
    try {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", userId)
      );
      const querySnapshot = await getDocs(q);
      const fetchedOrders: Order[] = [];
      querySnapshot.forEach((doc) => {
        fetchedOrders.push({ id: doc.id, ...doc.data() } as Order);
      });
      
      fetchedOrders.sort((a, b) => {
        const dateA = a.createdAt?.seconds || 0;
        const dateB = b.createdAt?.seconds || 0;
        return dateB - dateA;
      });
      
      setOrders(fetchedOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }
      setUser(currentUser);
      
      try {
        const userDoc = await getDoc(doc(db, "users", currentUser.uid));
        if (userDoc.exists()) {
          const data = userDoc.data() as any;
          
          // Data Migration / Fallback for flexible schema
          const normalizedProfile: UserProfile = {
            ...data,
            uid: data.uid || currentUser.uid,
            email: data.email || currentUser.email || "",
            name: data.name || currentUser.displayName || "",
            addresses: data.addresses || (data.address ? [{
              id: "primary",
              label: "Primary",
              name: data.name || currentUser.displayName || "",
              phone: data.phone || "",
              zila: data.zila || "",
              thana: data.thana || "",
              address: data.address,
              isDefault: true
            }] : []),
            wishlist: data.wishlist || [],
            preferences: data.preferences || {
              newsletter: true,
              language: "English",
              currency: "USD"
            },
            metadata: data.metadata || {},
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || new Date().toISOString(),
          };

          setProfile(normalizedProfile);
          setName(normalizedProfile.name);
          setPhone(normalizedProfile.phone || "");
        } else {
          // Initialize profile if it doesn't exist
          const initialProfile: UserProfile = {
            uid: currentUser.uid,
            email: currentUser.email || "",
            name: currentUser.displayName || "",
            addresses: [],
            wishlist: [],
            preferences: {
              newsletter: true,
              language: "English",
              currency: "USD"
            },
            metadata: {},
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setProfile(initialProfile);
          setName(initialProfile.name);
        }

        fetchOrders(currentUser.uid);
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary/20" />
      </div>
    );
  }

  const handleUpdateProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!user || !profile) return;
    
    setSaving(true);
    setMessage("");

    try {
      const updatedProfile = {
        ...profile,
        name: name.trim(),
        phone: phone.trim(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, "users", user.uid), updatedProfile, { merge: true });
      setProfile(updatedProfile);
      setMessage("Account information updated!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAddresses = async (addresses: UserAddress[]) => {
    if (!user || !profile) return;
    setSaving(true);
    try {
      const updatedProfile = { ...profile, addresses, updatedAt: new Date().toISOString() };
      await setDoc(doc(db, "users", user.uid), updatedProfile, { merge: true });
      setProfile(updatedProfile);
      setMessage("Addresses updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Failed to update addresses.");
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/");
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending": return isPremium ? "bg-[var(--theme-gold)]/10 text-[var(--theme-gold)]" : "bg-amber-100 text-amber-700";
      case "processing": return "bg-blue-100 text-blue-700";
      case "shipped": return "bg-purple-100 text-purple-700";
      case "delivered": return "bg-emerald-100 text-emerald-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <Loader2 className="relative size-12 animate-spin text-primary" />
        </div>
        <p className={`text-xs font-bold uppercase tracking-[0.3em] text-primary/40 ${isPremium ? 'font-serif italic' : ''}`}>
          Entering the Atelier...
        </p>
      </div>
    );
  }

  const stats = {
    totalOrders: orders.length,
    deliveredOrders: orders.filter(o => o.status === "delivered").length,
    pendingOrders: orders.filter(o => o.status === "pending" || o.status === "processing").length,
    totalSpent: orders.reduce((acc, curr) => acc + curr.total, 0)
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Premium Header */}
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-1"
        >
          <span className={`text-[10px] font-bold uppercase tracking-[0.5em] text-primary/40 ${isPremium ? 'font-serif italic' : ''}`}>
            Customer Account
          </span>
          <h1 className={`text-4xl font-bold tracking-tight text-foreground sm:text-5xl ${isPremium ? 'font-serif italic' : ''}`}>
            {activeTab === "dashboard" ? "My Profile" : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h1>
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row">
          
          {/* Sidebar Navigation */}
          <aside className="w-full lg:w-72 shrink-0">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`sticky top-32 space-y-8 rounded-[2rem] border border-primary/5 bg-secondary/20 p-8 backdrop-blur-xl transition-all ${isPremium ? 'shadow-[0_20px_50px_rgba(0,0,0,0.05)]' : 'shadow-sm'}`}
            >
              <div className="flex items-center gap-4 border-b border-primary/5 pb-8">
                <div className={`flex size-16 shrink-0 items-center justify-center rounded-2xl text-white font-serif text-2xl font-bold transition-transform hover:rotate-3 ${isPremium ? 'bg-[var(--theme-gold)]' : 'bg-primary'}`}>
                  {profile?.name.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className={`truncate font-serif text-lg font-bold text-foreground`}>{profile?.name || "Guest Patron"}</p>
                  <p className="truncate text-[10px] font-bold uppercase tracking-widest text-primary/40">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                {[
                  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                  { id: "orders", label: "Order Archive", icon: ShoppingBag },
                  { id: "wishlist", label: "Wishlist", icon: Heart },
                  { id: "addresses", label: "Address Book", icon: MapPin },
                  { id: "settings", label: "Account Info", icon: UserCheck },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`group flex w-full items-center justify-between rounded-xl px-5 py-4 transition-all duration-500 ${
                      activeTab === tab.id 
                        ? isPremium ? "bg-primary text-primary-foreground shadow-xl" : "bg-primary text-primary-foreground"
                        : "text-primary/60 hover:bg-primary/5 hover:text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <tab.icon className={`size-5 transition-transform duration-500 group-hover:scale-110`} />
                      <span className={`text-xs font-bold uppercase tracking-widest ${isPremium ? 'font-serif italic' : ''}`}>
                        {tab.label}
                      </span>
                    </div>
                    <ChevronRight className={`size-4 transition-transform duration-500 ${activeTab === tab.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`} />
                  </button>
                ))}

                <div className="pt-6 mt-6 border-t border-primary/5">
                  <button
                    onClick={handleSignOut}
                    className="group flex w-full items-center gap-4 rounded-xl px-5 py-4 text-xs font-bold uppercase tracking-widest text-red-500/70 transition-all hover:bg-red-500/5 hover:text-red-500"
                  >
                    <LogOut className="size-5 transition-transform group-hover:-translate-x-1" />
                    <span className={isPremium ? 'font-serif italic' : ''}>Sign Out</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {activeTab === "dashboard" && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-10"
                >
                  <div className="flex flex-col gap-2">
                    <h2 className={`text-3xl font-bold tracking-tight text-foreground ${isPremium ? 'font-serif italic' : ''}`}>
                      Welcome back, {profile?.name.split(' ')[0]}!
                    </h2>
                    <p className="text-sm text-muted-foreground">Your collection and activity at a glance.</p>
                  </div>
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: "Total Orders", val: stats.totalOrders, icon: ShoppingBag },
                      { label: "Delivered", val: stats.deliveredOrders, icon: CheckCircle2 },
                      { label: "Pending", val: stats.pendingOrders, icon: Clock },
                      { label: "Total Spent", val: `৳${stats.totalSpent.toFixed(2)}`, icon: CreditCard },
                    ].map((stat, i) => (
                      <motion.div 
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="group rounded-[1.5rem] border border-primary/5 bg-secondary/20 p-6 backdrop-blur-sm transition-all hover:border-primary/10 hover:bg-secondary/40"
                      >
                        <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-background shadow-sm transition-transform group-hover:scale-110 group-hover:rotate-3">
                          <stat.icon className={`size-5 text-primary/70`} />
                        </div>
                        <p className={`text-[10px] font-bold uppercase tracking-widest text-primary/40 ${isPremium ? 'font-serif italic' : ''}`}>{stat.label}</p>
                        <p className={`mt-1 text-2xl font-bold text-foreground`}>{stat.val}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Recent Orders */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-primary/5 pb-4">
                      <h3 className={`text-xl font-bold text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Recent Orders</h3>
                      <button onClick={() => setActiveTab("orders")} className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 hover:text-primary flex items-center gap-2">
                        View Archive <ArrowRight className="size-3" />
                      </button>
                    </div>
                    {orders.length === 0 ? (
                      <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-primary/10 py-16">
                        <Package className="size-10 text-primary/20 mb-4" />
                        <p className="text-sm text-primary/40 font-bold uppercase tracking-widest">No acquisitions yet</p>
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-[2rem] border border-primary/5 bg-secondary/10 backdrop-blur-md">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-sm">
                            <thead>
                              <tr className="border-b border-primary/5 bg-primary/5">
                                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Reference</th>
                                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Date</th>
                                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Status</th>
                                <th className="px-8 py-5 text-right text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Total</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-primary/5">
                              {orders.slice(0, 3).map((order) => (
                                <tr key={order.id} className="group hover:bg-primary/5 transition-colors">
                                  <td className="px-8 py-6 font-bold text-foreground">#{order.id.slice(-8).toUpperCase()}</td>
                                  <td className="px-8 py-6 text-primary/60">
                                    {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'N/A'}
                                  </td>
                                  <td className="px-8 py-6">
                                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="px-8 py-6 font-bold text-foreground text-right">৳{order.total.toFixed(2)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "wishlist" && (
                <motion.div 
                  key="wishlist"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col gap-2 border-b border-primary/5 pb-8">
                    <h2 className={`text-3xl font-bold tracking-tight text-foreground ${isPremium ? 'font-serif italic' : ''}`}>My Wishlist</h2>
                    <p className="text-sm text-muted-foreground">Items you&apos;ve curated for future acquisition.</p>
                  </div>
                  {profile?.wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-[3rem] border border-dashed border-primary/10 py-32">
                      <Heart className="mb-6 size-16 text-primary/10" />
                      <h3 className={`text-2xl font-bold text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Your wishlist is empty</h3>
                      <Button onClick={() => router.push("/")} className="mt-10 rounded-full px-10 h-14">Explore Collection</Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {/* Note: In a real app, you'd fetch full product details for these IDs */}
                      {profile?.wishlist.map((id) => (
                        <div key={id} className="group relative rounded-[2rem] border border-primary/5 bg-secondary/10 p-6 overflow-hidden">
                           <div className="flex items-center justify-between mb-4">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/40">ID: {id.slice(0,8)}</span>
                              <button className="text-red-500/50 hover:text-red-500 transition-colors">
                                <Trash2 className="size-4" />
                              </button>
                           </div>
                           <h4 className="font-bold text-foreground">Wishlisted Product</h4>
                           <Button className="mt-6 w-full rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-xs">View Details</Button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "addresses" && (
                <motion.div 
                  key="addresses"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between border-b border-primary/5 pb-8">
                    <div className="flex flex-col gap-2">
                      <h2 className={`text-3xl font-bold tracking-tight text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Address Book</h2>
                      <p className="text-sm text-muted-foreground">Manage your primary and secondary delivery locations.</p>
                    </div>
                    <Button 
                      onClick={() => setIsAddingAddress(true)}
                      className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white flex items-center gap-2"
                    >
                      <Plus className="size-4" /> Add New
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {profile?.addresses.map((addr) => (
                      <div 
                        key={addr.id} 
                        className={`relative rounded-[2.5rem] border p-8 transition-all ${addr.isDefault ? 'border-primary bg-primary/5 shadow-xl shadow-primary/5' : 'border-primary/5 bg-secondary/10'}`}
                      >
                        {addr.isDefault && (
                          <span className="absolute right-8 top-8 rounded-full bg-primary px-3 py-1 text-[8px] font-bold uppercase tracking-widest text-primary-foreground">
                            Default
                          </span>
                        )}
                        <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-background shadow-sm">
                          <Home className="size-5 text-primary/70" />
                        </div>
                        <h4 className={`text-lg font-bold text-foreground ${isPremium ? 'font-serif italic' : ''}`}>{addr.label}</h4>
                        <div className="mt-4 space-y-2 text-sm text-primary/60 font-medium">
                          <p>{addr.name}</p>
                          <p>{addr.phone}</p>
                          <p className="leading-relaxed">{addr.address}</p>
                          <p>{addr.thana}, {addr.zila}</p>
                        </div>
                        <div className="mt-8 flex gap-4 border-t border-primary/5 pt-6">
                           {!addr.isDefault && (
                             <button 
                               onClick={() => {
                                 const updated = profile.addresses.map(a => ({ ...a, isDefault: a.id === addr.id }));
                                 handleUpdateAddresses(updated);
                               }}
                               className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline"
                             >
                               Set as Default
                             </button>
                           )}
                           <button 
                             onClick={() => {
                               const updated = profile.addresses.filter(a => a.id !== addr.id);
                               handleUpdateAddresses(updated);
                             }}
                             className="text-[10px] font-bold uppercase tracking-widest text-red-500/70 hover:text-red-500"
                           >
                             Remove
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {isAddingAddress && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-[3rem] border border-primary/10 bg-secondary/20 p-8 md:p-12"
                    >
                      <div className="flex items-center justify-between mb-8">
                         <h3 className="font-bold text-xl">New Address</h3>
                         <button onClick={() => setIsAddingAddress(false)} className="text-primary/40 hover:text-primary">Cancel</button>
                      </div>
                      {/* Simple form for adding address */}
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                         <Input placeholder="Label (e.g. Home, Work)" value={newAddress.label} onChange={e => setNewAddress({...newAddress, label: e.target.value})} className="rounded-xl h-14 bg-background" />
                         <Input placeholder="Full Name" value={newAddress.name} onChange={e => setNewAddress({...newAddress, name: e.target.value})} className="rounded-xl h-14 bg-background" />
                         <Input placeholder="Phone Number" value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value})} className="rounded-xl h-14 bg-background" />
                         <Input placeholder="Detailed Address" value={newAddress.address} onChange={e => setNewAddress({...newAddress, address: e.target.value})} className="rounded-xl h-14 bg-background" />
                         <select 
                            onChange={(e) => {
                              const z = e.target.value;
                              setNewAddress({...newAddress, zila: z, thana: ""});
                            }}
                            className="h-14 rounded-xl border border-primary/5 bg-background px-4 outline-none text-sm"
                          >
                            <option value="">Select District</option>
                            {Object.keys(districtToThanas).sort().map(d => <option key={d} value={d}>{d}</option>)}
                          </select>
                          <select 
                            disabled={!newAddress.zila}
                            onChange={(e) => setNewAddress({...newAddress, thana: e.target.value})}
                            className="h-14 rounded-xl border border-primary/5 bg-background px-4 outline-none text-sm disabled:opacity-50"
                          >
                            <option value="">Select Thana</option>
                            {newAddress.zila && districtToThanas[newAddress.zila]?.sort().map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                      </div>
                      <Button 
                        onClick={() => {
                          if (profile && newAddress.label && newAddress.name) {
                            const addr: UserAddress = {
                              id: crypto.randomUUID(),
                              label: newAddress.label!,
                              name: newAddress.name!,
                              phone: newAddress.phone || "",
                              zila: newAddress.zila || "",
                              thana: newAddress.thana || "",
                              address: newAddress.address || "",
                              isDefault: profile.addresses.length === 0
                            };
                            handleUpdateAddresses([...profile.addresses, addr]);
                            setIsAddingAddress(false);
                            setNewAddress({label: "Home"});
                          }
                        }}
                        className="mt-8 rounded-full h-14 px-12"
                      >
                        Save Address
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {activeTab === "settings" && (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-10"
                >
                  <div className="flex flex-col gap-2 border-b border-primary/5 pb-8">
                    <h2 className={`text-3xl font-bold tracking-tight text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Account Registry</h2>
                    <p className="text-sm text-muted-foreground">Universal identity and platform preferences.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Basic Info */}
                    <div className="rounded-[3rem] border border-primary/5 bg-secondary/10 p-10 backdrop-blur-md">
                      <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                         <UserIcon className="size-5 text-primary/40" /> Identity Details
                      </h3>
                      <form onSubmit={handleUpdateProfile} className="space-y-8">
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Full Name</label>
                          <Input value={name} onChange={e => setName(e.target.value)} className="h-14 rounded-2xl bg-background/50" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Phone Number</label>
                          <Input value={phone} onChange={e => setPhone(e.target.value)} className="h-14 rounded-2xl bg-background/50" />
                        </div>
                        <Button type="submit" disabled={saving} className="w-full h-14 rounded-2xl">
                           {saving ? <Loader2 className="animate-spin" /> : "Save Changes"}
                        </Button>
                      </form>
                    </div>

                    {/* Preferences */}
                    <div className="rounded-[3rem] border border-primary/5 bg-secondary/10 p-10 backdrop-blur-md">
                      <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
                         <Globe className="size-5 text-primary/40" /> Platform Preferences
                      </h3>
                      <div className="space-y-8">
                        <div className="flex items-center justify-between">
                           <div>
                              <p className="font-bold text-sm">Newsletter</p>
                              <p className="text-xs text-primary/40">Receive curation alerts and offers.</p>
                           </div>
                           <input 
                             type="checkbox" 
                             checked={profile?.preferences.newsletter} 
                             onChange={async (e) => {
                               if (profile) {
                                 const updated = { ...profile, preferences: { ...profile.preferences, newsletter: e.target.checked } };
                                 await setDoc(doc(db, "users", user!.uid), updated, { merge: true });
                                 setProfile(updated);
                               }
                             }}
                             className="size-5 accent-primary" 
                           />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Language</label>
                          <div className="relative">
                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-primary/30" />
                            <select className="h-14 w-full pl-12 rounded-2xl border border-primary/5 bg-background/50 outline-none text-sm">
                               <option>English</option>
                               <option>Bengali</option>
                            </select>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Preferred Currency</label>
                          <div className="relative">
                            <Coins className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-primary/30" />
                            <select className="h-14 w-full pl-12 rounded-2xl border border-primary/5 bg-background/50 outline-none text-sm">
                               <option>USD ($)</option>
                               <option>BDT (৳)</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {message && (
                    <div className="fixed bottom-10 right-10 bg-primary text-primary-foreground px-8 py-4 rounded-2xl shadow-2xl font-bold text-sm z-50">
                      {message}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "orders" && (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col gap-2 border-b border-primary/5 pb-8">
                    <h2 className={`text-3xl font-bold tracking-tight text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Order Archive</h2>
                    <p className="text-sm text-muted-foreground">Detailed history of all your acquisitions.</p>
                  </div>
                  
                  {ordersLoading ? (
                    <div className="flex h-64 items-center justify-center">
                      <Loader2 className="size-8 animate-spin text-primary/40" />
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-[3rem] border border-dashed border-primary/10 py-32">
                      <ShoppingBag className="mb-6 size-16 text-primary/10" />
                      <h3 className={`text-2xl font-bold text-foreground ${isPremium ? 'font-serif italic' : ''}`}>Your archive is empty</h3>
                      <Button className="mt-10 rounded-full h-14 px-10" onClick={() => router.push("/")}>Explore Collection</Button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order, i) => (
                        <div key={order.id} className="overflow-hidden rounded-[2.5rem] border border-primary/5 bg-secondary/10 hover:bg-secondary/20 transition-all">
                          <div className="flex flex-col gap-4 border-b border-primary/5 bg-primary/5 p-8 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-wrap gap-x-10 gap-y-4">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Date</p>
                                <p className="text-sm font-bold text-foreground mt-1">
                                  {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'N/A'}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Total</p>
                                <p className="text-sm font-bold text-foreground mt-1">৳{order.total.toFixed(2)}</p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/40">Reference</p>
                                <p className="text-sm font-bold text-foreground mt-1 opacity-60">#{order.id.slice(-12).toUpperCase()}</p>
                              </div>
                            </div>
                            <span className={`inline-flex items-center rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="p-8 space-y-6">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex gap-6">
                                <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-primary/5">
                                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                                </div>
                                <div className="flex flex-1 flex-col justify-center">
                                   <h4 className="font-bold text-foreground">{item.title}</h4>
                                   <p className="text-xs text-primary/40 font-bold uppercase tracking-widest mt-1">Qty: {item.quantity} • {item.selectedColor}</p>
                                </div>
                                <p className="font-bold text-foreground self-center">৳{(item.price * item.quantity).toFixed(2)}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
      
      {/* Editorial Branding */}
      <div className="py-24 text-center opacity-10">
        <span className="font-serif text-8xl font-black italic tracking-tighter text-primary">
          {shopName}
        </span>
      </div>
    </div>
  );
}

