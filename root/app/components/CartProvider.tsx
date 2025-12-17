"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = {
  id: number;
  name: string;
  priceCents: number;
  image: string;
  quantity: number;
};

type AddToCartProduct = {
  id: number;
  name: string;
  priceCents: number;
  image: string;
};

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalPriceCents: number;
  addItem: (product: AddToCartProduct, quantity?: number) => void;
  decreaseItem: (id: number) => void;
  removeItem: (id: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "fashioo_cart_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, it) => sum + it.quantity, 0);
    const totalPriceCents = items.reduce((sum, it) => sum + it.priceCents * it.quantity, 0);

    return {
      items,
      totalItems,
      totalPriceCents,
      addItem: (product, quantity = 1) => {
        const q = Math.max(1, Math.floor(quantity));
        setItems((prev) => {
          const existing = prev.find((p) => p.id === product.id);
          if (!existing) {
            return [...prev, { ...product, quantity: q }];
          }
          return prev.map((p) =>
            p.id === product.id ? { ...p, quantity: p.quantity + q } : p
          );
        });
      },
      decreaseItem: (id) => {
        setItems((prev) =>
          prev
            .map((p) => (p.id === id ? { ...p, quantity: p.quantity - 1 } : p))
            .filter((p) => p.quantity > 0)
        );
      },
      removeItem: (id) => {
        setItems((prev) => prev.filter((p) => p.id !== id));
      },
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
