'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = {
  id: string; // cart item id
  productId: string; // ✅ changed from number → string
  slug: string;
  title: string;
  imageId?: string | null;
  price: number;
  currency: string;
  qty: number;
  variant?: { id?: string | number; title?: string } | null; // ✅ more flexible
};



type CartState = {
  items: CartItem[];
  isOpen: boolean;

  // derived
  count: () => number;        // total qty
  subtotal: () => number;     // cents

  // actions
  open: () => void;
  close: () => void;
  toggle: () => void;
  clear: () => void;

  add: (item: Omit<CartItem, 'id'> & { id?: string }) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
};

function makeId(productId: string | number, variantId?: string | number) {
  return `${productId}-${variantId ?? ''}`;
}


export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      count: () => get().items.reduce((n, it) => n + it.qty, 0),
      subtotal: () => get().items.reduce((sum, it) => sum + it.price * it.qty, 0),

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
      clear: () => set({ items: [] }),

      add: (raw) => {
        const id = raw.id ?? makeId(raw.productId, raw.variant?.id);
        const items = [...get().items];
        const ix = items.findIndex((i) => i.id === id);
        if (ix >= 0) {
          items[ix] = { ...items[ix], qty: items[ix].qty + raw.qty };
        } else {
          items.push({ ...raw, id });
        }
        set({ items });
      },

      increase: (id) => {
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)),
        });
      },

      decrease: (id) => {
        set({
          items: get().items
            .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
            .filter((i) => i.qty > 0),
        });
      },

      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
    }),
    { name: 'cart-v1' }
  )
);
