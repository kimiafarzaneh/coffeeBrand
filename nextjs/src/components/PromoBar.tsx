'use client';

import { Coffee, Leaf, Heart } from 'lucide-react';

export default function PromoBar() {
	return (
		<section className="bg-[#f7f9fb] border-t border-b border-gray-200 text-sm text-gray-700">
			<div className="container mx-auto flex flex-wrap justify-around gap-8 py-3 sm:py-4">
				<div className="flex items-center gap-2">
					<span className="text-yellow-500">★ 4.8</span>
					<span>18,100 Reviews</span>
				</div>
				<div className="flex items-center gap-2">
					<Leaf className="w-4 h-4 text-green-600" />
					<span>Organic options</span>
				</div>
				<div className="flex items-center gap-2">
					<Coffee className="w-4 h-4 text-amber-700" />
					<span>Freshly roasted</span>
				</div>
				<div className="flex items-center gap-2">
					<Heart className="w-4 h-4 text-pink-500" />
					<span>Created with love</span>
				</div>
			</div>
		</section>
	);
}
