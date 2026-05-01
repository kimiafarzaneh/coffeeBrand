// components/ProductCard.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { useCart } from '@/types/cart';

export default function ProductCard({ product }: { product: any }) {
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);

  const priceAmount = Number(product.price_amount);
  const priceCurrency = product.price_currency || '€';
  const reviewCount = Number(product.review_count ?? 0);
  const avgRating = Number(product.average_rating ?? 0);

  const imageId =
    typeof product.cover_image === 'object'
      ? product.cover_image?.id
      : product.cover_image;

  const renderStars = (rating: number) => {
    const full = Math.round(rating);
    return (
      <>
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill={i < full ? '#f5b50a' : 'none'} color="#f5b50a" strokeWidth={1.5} />
        ))}
      </>
    );
  };

  const handleAdd = () => {
    // you can choose a default variant here if you have one
    add({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      imageId,
      price: priceAmount,
      currency: priceCurrency,
      qty: 1,
      variant: null,
    });
    open(); // optional: open the cart right away
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 flex flex-col items-center text-center transition hover:shadow-md">
      <Link href={`/product/${product.slug}`} className="block">
        {imageId && (
          <Image
            src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${imageId}`}
            alt={product.title}
            width={300}
            height={300}
            className="object-contain mx-auto mb-4 rounded-lg"
          />
        )}
      </Link>

      <h2 className="text-base font-medium text-gray-900 mb-1 line-clamp-2">{product.title}</h2>

      {priceAmount ? (
        <p className="text-sm font-semibold text-gray-900 mb-4">
          {(priceAmount / 100).toFixed(0)} {priceCurrency}
        </p>
      ) : (
        <p className="text-sm text-gray-500 mb-4">Price unavailable</p>
      )}

      <button
        onClick={handleAdd}
        className="bg-[#1c4c2d] text-white font-semibold w-full py-2 rounded-full hover:opacity-90 transition"
      >
        Add to cart
      </button>

      {reviewCount > 0 && avgRating > 0 ? (
        <div className="flex items-center justify-center gap-2 mt-3 text-sm text-gray-600">
          <div className="flex">{renderStars(avgRating)}</div>
          <span className="text-gray-700">({reviewCount} reviews)</span>
        </div>
      ) : (
        <p className="text-gray-400 text-xs mt-3">No reviews yet</p>
      )}
    </div>
  );
}
