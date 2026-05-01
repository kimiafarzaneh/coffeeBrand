'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ReactImageMagnify from 'react-image-magnify';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

function getImageUrl(id: string, size = 1000) {
  return `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${id}?format=webp&width=${size}`;
}

export default function ProductGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [activeImage, setActiveImage] = useState(images[0]);
  const [isClient, setIsClient] = useState(false);

  // ReactImageMagnify uses window size — ensure hydration safety
  useEffect(() => setIsClient(true), []);

  return (
    <div className="w-full">
      {/* ✅ Main Image with Proper Magnifier */}
      <div className="relative w-full max-w-[550px] mx-auto mb-6 rounded-2xl overflow-hidden bg-white shadow-lg productMainPicContainer">
        {isClient ? (
          <ReactImageMagnify
            {...{
              smallImage: {
                alt: title,
                isFluidWidth: true,
                src: getImageUrl(activeImage, 900),
              },
              largeImage: {
                src: getImageUrl(activeImage, 1800),
                width: 1800,
                height: 1800,
              },
              enlargedImageContainerDimensions: {
                width: '100%',
                height: '100%',
              },
              enlargedImagePosition: 'over',
              lensStyle: { backgroundColor: 'rgba(255,255,255,0.2)' },
              imageStyle: {
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
              },
              isHintEnabled: true,
              shouldUsePositiveSpaceLens: true,
            }}
          />
        ) : (
          <Image
            src={getImageUrl(activeImage, 900)}
            alt={title}
            width={900}
            height={900}
            className="object-contain w-full h-auto"
          />
        )}
      </div>

      {/* ✅ Thumbnails Carousel */}
      <Swiper
        modules={[Navigation]}
        slidesPerView={4}
        spaceBetween={12}
        navigation={images.length > 4}
        className="max-w-[560px] mx-auto"
      >
        {images.map((imgId) => (
          <SwiperSlide key={imgId}>
            <button
              onClick={() => setActiveImage(imgId)}
              className={`border-2 rounded-lg overflow-hidden ${
                activeImage === imgId
                  ? 'border-[#003865]'
                  : 'border-transparent hover:border-gray-300'
              }`}
            >
              <Image
                src={getImageUrl(imgId, 200)}
                alt={title}
                width={120}
                height={120}
                className="object-cover w-full h-full"
              />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
