'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useRef } from 'react';
import { setAttr } from '@directus/visual-editing';

type Slide = {
  id: string | number;
  thumbnail?: { id: string };
  video?: { id: string };
  caption?: string;
  sort?: number;
};

interface RecipeArchiveProps {
  data: {
    id: string | number;
    small_title?: string;
    title?: string;
    description?: string;
    button_label?: string;
    button_url?: string;
    slides?: Slide[];
  };
}

const ASSETS = process.env.NEXT_PUBLIC_DIRECTUS_URL + '/assets';

export default function RecipeArchive({ data }: RecipeArchiveProps) {
  const { id, small_title, title, description, button_label, button_url, slides = [] } = data;
  if (!slides.length) return null;

  // store refs to video elements
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // only pause all videos when changing slide (no autoplay)
  const handleSlideChange = () => {
    videoRefs.current.forEach((v) => {
      if (v && !v.paused) {
        v.pause();
        v.currentTime = 0;
      }
    });
  };

  return (
    <section
      className="relative w-full rounded-[40px] md:rounded-[48px] overflow-hidden"
      style={{ backgroundColor: '#083B64' }}
      data-directus={setAttr({
        collection: 'blocks_recipe_archive',
        item: id,
        mode: 'modal',
      })}
    >
      <div className="container mx-auto py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <div className="text-white relative z-10 px-5">
            {small_title && (
              <p className="text-lg md:text-xl opacity-80 mb-2">{small_title}</p>
            )}
            {title && (
              <h2 className="text-3xl md:text-5xl font-semibold leading-tight mb-4">
                {title}
              </h2>
            )}
            {description && (
              <p className="opacity-90 max-w-xl mb-8">{description}</p>
            )}
            {button_label && button_url && (
              <Link
                href={button_url}
                className="inline-flex items-center justify-center rounded-xl bg-white text-[#083B64] font-semibold px-6 py-3 hover:bg-gray-100 transition"
              >
                {button_label}
              </Link>
            )}
          </div>

          {/* Slider */}
          <div className="relative flex justify-center">
            <div className="lg:w-[60%] w-full"> {/* limits width of video container */}
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                onSlideChange={handleSlideChange}
                className="w-full"
              >
                {slides.map((s, index) => {
                  const poster = s.thumbnail?.id ? `${ASSETS}/${s.thumbnail.id}` : undefined;
                  const videoSrc = s.video?.id ? `${ASSETS}/${s.video.id}` : undefined;

                  return (
                    <SwiperSlide key={s.id}>
                      <div className="rounded-3xl p-2 md:p-3">
                        <div className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl bg-black">
                          {videoSrc ? (
                            <video
                              ref={(el) => {
                                videoRefs.current[index] = el;
                              }}
                              className="w-full h-full object-cover"
                              controls
                              poster={poster}
                              playsInline
                              preload="none"
                            >
                              <source src={videoSrc} />
                            </video>
                          ) : poster ? (
                            <Image
                              src={poster}
                              alt={s.caption || 'Recipe video'}
                              fill
                              className="object-cover"
                              sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                          ) : (
                            <div className="w-full h-full bg-gray-800" />
                          )}
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left decoration */}
      <div className="pointer-events-none absolute left-6 bottom-6 hidden md:block">
        <Image
          src="/images/mugs.svg"
          alt=""
          width={200}
          height={160}
          className="object-contain"
          priority
        />
      </div>
    </section>
  );
}
