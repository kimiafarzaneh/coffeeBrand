'use client';

import Image from 'next/image';
import { useCart } from '@/types/cart';

function formatCurrency(cents: number, currency = '€') {
  return `${currency}${(cents / 100).toFixed(0)}`;
}

export default function CartSheet() {
  const { isOpen, close, items, increase, decrease, remove, subtotal } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-full max-w-[400px] bg-white shadow-xl transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Your cart"
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Your cart</h3>
          <button onClick={close} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-auto h-[calc(100%-160px)]">
          {items.length === 0 ? (
            <p className="text-sm text-gray-500">Your cart is empty.</p>
          ) : (
            items.map((it) => (
              <div key={it.id} className="flex gap-3 border-b pb-4">
                {it.imageId ? (
                  <Image
                    src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${it.imageId}?width=120&format=webp`}
                    alt={it.title}
                    width={72}
                    height={72}
                    className="rounded-md object-contain bg-gray-50"
                  />
                ) : (
                  <div className="w-[72px] h-[72px] rounded-md bg-gray-100" />
                )}

                <div className="flex-1">
                  <div className="flex justify-between">
                    <div className="text-sm font-medium">{it.title}</div>
                    <div className="text-sm">{formatCurrency(it.price, it.currency)}</div>
                  </div>
                  {it.variant?.title && (
                    <div className="text-xs text-gray-500 mt-0.5">{it.variant.title}</div>
                  )}

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => decrease(it.id)}
                      className="w-7 h-7 border rounded hover:bg-gray-50"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm">{it.qty}</span>
                    <button
                      onClick={() => increase(it.id)}
                      className="w-7 h-7 border rounded hover:bg-gray-50"
                      aria-label="Increase"
                    >
                      +
                    </button>
                    <button
                      onClick={() => remove(it.id)}
                      className="ml-auto text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t">
          <div className="flex justify-between text-sm mb-3">
            <span>Subtotal</span>
            <span className="font-semibold">
              {formatCurrency(subtotal(), items[0]?.currency || '€')}
            </span>
          </div>
          <button className="w-full h-12 rounded-xl bg-[#1c4c2d] text-white font-semibold hover:opacity-90">
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
