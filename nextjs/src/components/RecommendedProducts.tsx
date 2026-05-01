import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import BuyBox from "@/components/BuyBox";
import type { ProductForBuyBox } from "@/types/product";

export default function RecommendedProducts({ products }: { products: any[] }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="bg-[#e9f2f8] py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-[#003865] mb-10">
          Recommended Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const avg = parseFloat(product.average_rating || 0);
            const fullStars = Math.round(avg);

            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-lg transition"
              >
                <div>
                  {/* Product Image */}
                  <Link href={`/product/${product.slug}`}>
                    {product.cover_image && (
                      <Image
                        src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${product.cover_image}?format=webp&width=500`}
                        alt={product.title}
                        width={500}
                        height={500}
                        className="rounded-2xl mb-4 mx-auto object-contain"
                      />
                    )}
                  </Link>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                    {product.title}
                  </h3>

                  {/* Price */}
                  <p className="text-center text-gray-800 font-medium mb-4">
                    {(product.price_amount / 100).toFixed(0)}{" "}
                    {product.price_currency || "€"}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < fullStars ? "#f5b50a" : "none"}
                        color="#f5b50a"
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">
                      {product.review_count} reviews
                    </span>
                  </div>
                </div>

                {/* Buy Box (Add to Cart + Variant) */}
                <div className="mt-auto">
                  <BuyBox product={product as ProductForBuyBox} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
