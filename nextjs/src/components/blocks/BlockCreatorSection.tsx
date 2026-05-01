'use client';

import Image from 'next/image';
import Link from 'next/link';
import { setAttr } from '@directus/visual-editing';

const ASSETS = process.env.NEXT_PUBLIC_DIRECTUS_URL + '/assets';

interface CreatorBlockProps {
  data: {
    id: string | number;
    title?: string;
    content?: string;
    button_label?: string;
    button_url?: string;
    image?: { id: string; description?: string };
  };
}

export default function BlockCreatorSection({ data }: CreatorBlockProps) {
  const { id, title, content, button_label, button_url, image } = data || {};
  if (!title && !content && !image) return null;

  return (
    <section
      className="relative w-full py-20 md:py-28 bg-[#EAF1F5]"
      data-directus={setAttr({
        collection: 'block_creator_section',
        item: id,
        mode: 'modal',
      })}
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 rounded-[32px] overflow-hidden">
        {/* LEFT: TEXT */}
        <div className="bg-[#083B64] text-white flex flex-col justify-center items-center px-10 py-40  text-center">
          {title && (
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
          )}
          {content && (
            <p className="text-sm md:text-base leading-relaxed opacity-90 mb-10 max-w-md">
              {content}
            </p>
          )}
          {button_label && button_url && (
            <Link
              href={button_url}
              className="bg-white text-[#083B64] font-semibold text-sm px-8 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              {button_label}
            </Link>
          )}
        </div>

        {/* RIGHT: IMAGE */}
        {image?.id && (
          <div className="relative h-[400px] md:h-auto">
            <Image
              src={`${ASSETS}/${image.id}`}
              alt={image.description || title || 'Creator image'}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
