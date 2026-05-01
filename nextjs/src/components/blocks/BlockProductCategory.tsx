'use client';

import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { setAttr } from '@directus/visual-editing';

interface Product {
  id: string | number;
  title: string;
  slug: string;
  price_amount?: number;
  price_currency?: string;
  average_rating?: number;
  review_count?: number;
  cover_image?: { id: string };
}

interface BlockProductCategoryProps {
  data: {
    id: string | number;
    title?: string;
    description?: string;
    category?: { id: string | number; name: string; slug: string };
    products?: Product[];
  };
}

export default function BlockProductCategory({ data }: BlockProductCategoryProps) {
  const { id, title, description, category, products = [] } = data;

  if (!category || !category.slug) {
    return (
      <section className="py-20 text-center bg-[#e6eff5]">
        <h2 className="text-2xl font-semibold text-gray-800">
          Please select a category in Directus
        </h2>
      </section>
    );
  }

  return (
    <section
      className="bg-[#e6eff5] py-20 rounded-b-[60px]"
      data-directus={setAttr({
        collection: 'block_product_category_highlight',
        item: id,
        mode: 'modal',
      })}
    >
      <div className="container mx-auto text-center">
        {title && <h2 className="text-3xl font-semibold mb-3">{title}</h2>}
        {description && (
          <p className="text-gray-700 max-w-2xl mx-auto mb-12">{description}</p>
        )}

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 mt-8">
            No products found in this category.
          </p>
        )}
      </div>
    </section>
  );
}
