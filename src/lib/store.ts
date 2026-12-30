'use client';

import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/** What the cart remembers. Prices here are only for display: the server prices every order again. */
export interface CartItem { product_id: string; slug: string; name: string; image: string; category: string; price: number; quantity: number }

interface Cart {
  items: CartItem[];
  promo: string;
  add: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  setPromo: (code: string) => void;
  clear: () => void;
}

export const useCart = create<Cart>()(
  persist(
    (set) => ({
      items: [],
      promo: '',
      add: (item, quantity = 1) => set((s) => ({
        items: s.items.some((i) => i.product_id === item.product_id)
          ? s.items.map((i) => (i.product_id === item.product_id ? { ...item, quantity: i.quantity + quantity } : i))
          : [...s.items, { ...item, quantity }],
      })),
      setQuantity: (id, quantity) => set((s) => ({
        items: quantity < 1 ? s.items.filter((i) => i.product_id !== id) : s.items.map((i) => (i.product_id === id ? { ...i, quantity } : i)),
      })),
      setPromo: (promo) => set({ promo }),
      clear: () => set({ items: [], promo: '' }),
    }),
    { name: 'us-cart', version: 1 },
  ),
);

const never = () => () => {};
/** False while the page is still the server's version, which cannot know the saved cart. */
export const useReady = () => useSyncExternalStore(never, () => true, () => false);
