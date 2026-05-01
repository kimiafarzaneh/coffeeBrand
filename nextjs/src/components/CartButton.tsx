'use client';

import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/types/cart';

export default function CartButton() {
  const count = useCart((s) => s.count());
  const open = useCart((s) => s.open);

  return (
    <button
      onClick={open}
      className="relative p-2 rounded-full hover:bg-gray-100"
      aria-label="Cart"
    >
      <ShoppingCart />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1c4c2d] text-white text-[11px] flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}
