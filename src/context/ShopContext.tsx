import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "@/lib/data";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  size: string;
  quantity: number;
};

type ShopState = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  addToCart: (product?: Product, opts?: { size?: string; quantity?: number }) => void;
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, qty: number) => void;
  clearCart: () => void;
  addToWishlist: () => void;
};

const ShopContext = createContext<ShopState | null>(null);
const STORAGE_KEY = "luxreve_cart";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCart(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const addToCart: ShopState["addToCart"] = (product, opts) => {
    if (!product) return;
    const size = opts?.size ?? "M";
    const quantity = opts?.quantity ?? 1;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          size,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (id: string, size: string) =>
    setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size)));

  const updateQuantity = (id: string, size: string, qty: number) =>
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size ? { ...i, quantity: Math.max(1, qty) } : i
        )
    );

  const clearCart = () => setCart([]);

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        wishlistCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addToWishlist: () => setWishlistCount((c) => c + 1),
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
