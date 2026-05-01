import { fetchProducts, fetchCategories } from '@/lib/queries';
import Image from 'next/image';
import Link from 'next/link';

export default async function ProductsPage() {
  const categories = await fetchCategories();
  const products = await fetchProducts();

  return (
    <main className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Page heading from Directus? 
          If you want this dynamic, fetch it from a `collections` or `globals` item */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Shop</h1>
      </header>

      {/* Category filter bar */}
      <nav className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat: any) => (
          <Link
            key={cat.id}
            href={`/products?cat=${cat.slug}`}
            className="px-4 py-2 border rounded-full text-sm font-medium text-gray-700 hover:bg-black hover:text-white transition"
          >
            {cat.name}
          </Link>
        ))}
      </nav>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {products.map((p: any) => (
          <Link
            key={p.id}
            href={`/product/${p.slug}`}
            className="group block text-center"
          >
            {/* Product image */}
            <div className="aspect-square overflow-hidden rounded-xl border bg-gray-50">
              {p.cover_image && (
                <Image
                  src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${p.cover_image}?format=webp&width=800`}
                  alt={p.title}
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
            </div>

            {/* Product info */}
            <div className="mt-4">
              <h2 className="text-lg font-semibold">{p.title}</h2>

              {/* Example: render lowest variant price */}
              {p.variants?.[0]?.prices?.length > 0 && (
                <p className="text-gray-600 text-sm mt-1">
                  From {p.variants[0].prices[0].amount} {p.variants[0].prices[0].currency}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
