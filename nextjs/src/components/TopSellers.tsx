'use client';

import { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';

// optional utility
const toNum = (v: unknown): number | null => {
	if (v === null || v === undefined) return null;
	const n = Number(v);
	return Number.isFinite(n) ? n : null;
};

// ✅ Directus fetcher (same logic, cleaner)
async function fetchTopSellingProducts(limit = 4) {
	const base = process.env.NEXT_PUBLIC_DIRECTUS_URL!;
	const url = new URL(`${base}/items/products`);

	url.searchParams.set(
		'fields',
		[
			'id',
			'title',
			'slug',
			'cover_image.id',
			'price_amount',
			'price_currency',
			'average_rating',
			'review_count',
			'status',
		].join(',')
	);
	url.searchParams.append('sort[]', '-review_count');
	url.searchParams.append('sort[]', '-average_rating');
	url.searchParams.set('filter[status][_eq]', 'published');
	url.searchParams.set('limit', String(limit));

	const res = await fetch(url.toString(), { next: { revalidate: 120 } });
	if (!res.ok) throw new Error('Failed to fetch top sellers');
	const json = await res.json();
	return Array.isArray(json?.data) ? json.data : [];
}

export default function TopSellers() {
	const [products, setProducts] = useState<any[]>([]);

	useEffect(() => {
		fetchTopSellingProducts()
			.then(setProducts)
			.catch(console.error);
	}, []);

	if (!products.length) return null;

	return (
		<section className="bg-[#e6eff5] py-20">
			<div className="container mx-auto text-center">
				<h2 className="text-3xl font-semibold mb-12">Shop our best sellers</h2>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{products.map((product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>
			</div>
		</section>
	);
}
