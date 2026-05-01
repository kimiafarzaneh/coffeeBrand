'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import type { ProductForBuyBox, Variant } from '@/types/product';
import { useCart } from '@/types/cart'; // ✅ import your cart store

export default function BuyBox({ product }: { product: ProductForBuyBox }) {
  const variants = product.variants ?? [];

  // ✅ cart actions
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);

  // ✅ merge base product as "Original"
  const allOptions: (Variant & { isBase?: boolean })[] = useMemo(() => {
    const baseOption: Variant & { isBase?: boolean } = {
      id: 'base',
      title: 'Original',
      is_default: !variants.length || variants.every(v => !v.is_default),
      isBase: true,
      prices: [
        {
          amount: product.price_amount ?? 0,
          currency: product.price_currency ?? '€',
          active: true,
        },
      ],
    };
    return [baseOption, ...variants];
  }, [variants, product]);

  const defaultOption = useMemo(
    () => allOptions.find(v => v.isBase) ?? allOptions[0],
    [allOptions]
  );

  const [selected, setSelected] = useState<Variant & { isBase?: boolean } | null>(defaultOption);
  const [qty, setQty] = useState(1);

  // ✅ current price logic
  const currentPrice = useMemo(() => {
    if (selected?.prices?.length) {
      const active = selected.prices.find(p => p.active);
      return active ?? selected.prices[0];
    }
    return null;
  }, [selected]);

  // ✅ format money
  function formatMoney(cents?: number | null, currency?: string | null) {
    if (cents == null) return '';
    const code = currency || '€';
    return `${code}${(cents / 100).toFixed(2)}`;
  }

  const canDecrement = qty > 1;

  // ✅ handle add to cart
  const handleAddToCart = () => {
    if (!currentPrice) return;
    if (!selected || !currentPrice) return;

    const imageId =
      typeof product.cover_image === 'object'
        ? product.cover_image?.id
        : product.cover_image;

    add({
      productId: product.id,
      slug: product.slug,
      title: selected?.isBase ? product.title : `${product.title} – ${selected?.title}`,
      imageId,
      price: currentPrice.amount,
      currency: currentPrice.currency,
      qty,
      variant: selected?.isBase ? null : { id: selected.id, title: selected.title },
    });

    open();
  };

  return (
    <>
      {/* ✅ Variant selector */}
      {allOptions.length > 1 && (
        <div className="flex flex-wrap gap-3 mb-4">
          {allOptions.map(option => (
            <button
              key={option.id}
              onClick={() => setSelected(option)}
              className={`px-6 py-2 rounded-md font-medium border transition ${
                selected?.id === option.id
                  ? 'bg-[#d1e995] border-[#a2c24f] text-[#003865]'
                  : 'bg-white border-gray-300 text-[#003865] hover:border-[#003865]'
              }`}
              type="button"
            >
              {option.title}
            </button>
          ))}
        </div>
      )}

      {/* ✅ Qty + CTA */}
      <div className="flex items-center gap-3">
        <div className="flex items-center border rounded-lg overflow-hidden bg-white">
          <button
            type="button"
            onClick={() => canDecrement && setQty(q => Math.max(1, q - 1))}
            disabled={!canDecrement}
            className={`px-3 py-2 ${canDecrement ? 'hover:bg-gray-100' : 'opacity-50 cursor-not-allowed'}`}
          >
            –
          </button>
          <span className="px-4 py-2 select-none">{qty}</span>
          <button
            type="button"
            onClick={() => setQty(q => q + 1)}
            className="px-3 py-2 hover:bg-gray-100"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!currentPrice}
          className={`flex-1 font-semibold py-3 rounded-lg transition ${
            currentPrice
              ? 'bg-[#1c4c2d] text-white hover:opacity-90'
              : 'bg-gray-400 text-white cursor-not-allowed'
          }`}
        >
          {currentPrice
            ? `Add to cart – ${formatMoney(currentPrice.amount, currentPrice.currency)}`
            : 'Price unavailable'}
        </button>
      </div>
    </>
  );
}
