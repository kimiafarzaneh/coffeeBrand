import { fetchCategoryBySlug, fetchProductsInCategory } from '@/lib/queries';
import Link from 'next/link';
import Image from 'next/image';
import ProductCard from "@/components/ProductCard";

export default async function CollectionPage({ params }: { params: { slug: string } }) {
  const category = await fetchCategoryBySlug(params.slug);
  const products = await fetchProductsInCategory(params.slug);

  if (!category) return <div className="container mx-auto px-4 py-10">Category not found</div>;

  return (
    <>
      {/* Category Hero Section */}
      <section className="bg-[#e3ecf1] py-12 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-[#003865]">
          {category.name}
        </h1>
        {category.description && (
          <p className="mt-2 text-gray-700 text-base md:text-lg max-w-2xl mx-auto">
            {category.description}
          </p>
        )}
      </section>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 mt-4 text-sm text-gray-500">
        <Link href="/" className="hover:underline">Home</Link> → {category.name}
      </div>

      {/* Product Grid */}
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 py-10">
        {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
