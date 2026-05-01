'use client';

import Image from 'next/image';
import Link from 'next/link';
import { setAttr } from '@directus/visual-editing';
import { Star } from 'lucide-react';

const ASSETS = process.env.NEXT_PUBLIC_DIRECTUS_URL + '/assets';

export default function BlockFeaturedReviews({ data }: any) {
  if (!data?.reviews?.length) return null;

  // ✅ Limit to max 4 reviews
  const limitedReviews = data.reviews.slice(0, 4);

  return (
    <section
      className="relative w-full bg-[#F1F6F9] rounded-[40px] md:rounded-[48px] py-20 md:py-24 my-20"
      data-directus={setAttr({
        collection: 'block_featured_reviews',
        item: data.id,
        mode: 'modal',
      })}
    >
      <div className="container mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-[#083B64] mb-16">
          See what the buzz is about
        </h2>

        {/* Review Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {limitedReviews.map((r: any) => {
            const review = r.reviews_id;
            if (!review) return null;
            const product = review.product;
            const imageId = product?.cover_image?.id;

            return (
              <div
                key={review.id}
                className="group  rounded-[24px] shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center text-center"
              >
                {/* Product Image */}
                {imageId ? (
                  <Image
                    src={`${ASSETS}/${imageId}`}
                    alt={product?.title || 'Product'}
                    width={280}
                    height={280}
                    className="rounded-2xl mb-6 object-cover"
                  />
                ) : (
                  <div className="w-[280px] h-[280px] bg-gray-100 rounded-2xl mb-6" />
                )}

                {/* Stars */}
                <div className="flex justify-center mb-2 text-[#f5b301]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < (review.rating || 0) ? '#f5b301' : 'none'}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                {/* Author */}
                <p className="text-sm text-gray-700 mb-1">{review.author_name}</p>

                {/* Product Name */}
                <h3 className="text-sm font-bold text-[#083B64] mb-2">
                  {product?.title || review.title}
                </h3>

                {/* Review Body */}
                <p className="text-xs italic text-gray-600 mb-6 max-w-[250px]">
                  “{review.body?.length > 160
                    ? review.body.slice(0, 160) + '…'
                    : review.body}”
                </p>

                {/* Button */}
                {product?.slug && (
                  <Link
                    href={`/product/${product.slug}`}
                    className="bg-[#1C4E2E] hover:bg-[#256d40] text-white font-semibold text-sm rounded-xl px-6 py-3 transition"
                  >
                    Explore product
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
