'use client';

import { cn } from '@/lib/utils';
import { setAttr } from '@directus/visual-editing';
import DirectusImage from '@/components/shared/DirectusImage';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface Slide {
	id: string | number;
	image?: { id: string };
	headline?: string;
	text?: string;
	badge_text?: string;
	alignment?: 'left' | 'center' | 'right';
	cta_label?: string;
	cta_url?: string;
	sort?: number;
}

interface BlocksHeroProps {
	data: {
		id: string | number;
		status?: string;
		title?: string;
		subtitle?: string;
		cta_label?: string;
		cta_url?: string;
		autoplay_ms?: number;
		slides?: Slide[];
	};
}

/**
 * Block: BlocksHero (based on Directus default pattern)
 */


export default function HeroSlide({ data }: BlocksHeroProps) {
	const { id, autoplay_ms = 5000, slides = [] } = data || {};
	if (!slides?.length) return null;

	return (
		<section
			className="relative w-full  overflow-hidden"
			data-directus={setAttr({
				collection: 'block_heroSlide',
				item: id,
				mode: 'modal',
			})}
		>
			<Swiper
				modules={[Autoplay, Pagination]}
				autoplay={{ delay: autoplay_ms, disableOnInteraction: false }}
				loop={slides.length > 1}
				pagination={{ clickable: true }}
				className="w-full h-[80vh] md:h-[90vh]"
			>
				{slides.map((slide) => (
					<SwiperSlide key={slide.id}>
						<div
							className={cn(
								'relative w-full h-full flex flex-col justify-center p-8 text-white',
								slide.alignment === 'center'
									? 'items-center text-center'
									: slide.alignment === 'right'
										? 'items-end text-right'
										: 'items-start text-left'
							)}
							data-directus={setAttr({
								collection: 'blocks_hero_slides',
								item: slide.id,
								mode: 'modal',
							})}
						>
							{/* Background Image */}
							{slide.image?.id && (
								<DirectusImage
									uuid={slide.image.id}
									alt={slide.headline || 'Hero Slide'}
									fill
									className="object-cover absolute inset-0 -z-10"
								/>
							)}

							{/* Content overlay */}
							<div className="max-w-3xl bg-black/40 p-6 rounded-xl backdrop-blur-sm">
								{slide.badge_text && (
									<span className="inline-block px-3 py-1 mb-3 text-sm font-medium bg-white/20 rounded-full">
										{slide.badge_text}
									</span>
								)}

								{slide.headline && (
									<h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
										{slide.headline}
									</h2>
								)}

								{slide.text && <p className="text-lg opacity-90">{slide.text}</p>}

								{/* Slide CTA (override if exists) */}
								{(slide.cta_label && slide.cta_url) && (
									<a
										href={slide.cta_url}
										className="mt-6 inline-flex px-5 py-2 rounded-lg bg-white text-gray-900 font-semibold hover:bg-gray-200 transition"
									>
										{slide.cta_label}
									</a>
								)}

								{/* Block-level fallback CTA */}
								{!slide.cta_label && data.cta_label && data.cta_url && (
									<a
										href={data.cta_url}
										className="mt-6 inline-flex px-5 py-2 rounded-lg bg-white text-gray-900 font-semibold hover:bg-gray-200 transition"
									>
										{data.cta_label}
									</a>
								)}
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	);
}
