import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, CartItem } from "@/types";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  addItem: (product: Product, color?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const syncCartToFirestore = async (items: CartItem[]) => {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await setDoc(doc(db, "users", user.uid), { cart: items }, { merge: true });
  } catch (error) {
    console.error("Failed to sync cart to Firestore", error);
  }
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      setOpen: (open: boolean) => set({ isOpen: open }),

      setCart: (items: CartItem[]) => {
        set({ items });
      },

      addItem: (product: Product, color?: string) => {
        const items = get().items;
        const existing = items.find(
          (item) => item.product.id === product.id && item.selectedColor === color
        );

        let newItems;
        if (existing) {
          newItems = items.map((item) =>
            item.product.id === product.id && item.selectedColor === color
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          newItems = [...items, { product, quantity: 1, selectedColor: color }];
        }
        
        set({ items: newItems, isOpen: true });
        syncCartToFirestore(newItems);
      },

      removeItem: (productId: string) => {
        const newItems = get().items.filter((item) => item.product.id !== productId);
        set({ items: newItems });
        syncCartToFirestore(newItems);
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        const newItems = get().items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        );
        set({ items: newItems });
        syncCartToFirestore(newItems);
      },

      clearCart: () => {
        set({ items: [] });
        syncCartToFirestore([]);
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.product.discountPrice * item.quantity,
          0
        );
      },
    }),
    { name: "femart-cart" }
  )
);
