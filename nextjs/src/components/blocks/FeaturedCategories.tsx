'use client';

import Image from 'next/image';
import Link from 'next/link';
import { setAttr } from '@directus/visual-editing';
import { cn } from '@/lib/utils';

interface FeaturedItem {
  id: number | string;
  label: string;
  url: string;
  hover_effect?: string;
  image?: { id: string };
  sort?: number;
}

interface FeaturedCategoriesProps {
  data: {
    id: number | string;
    title?: string;
    items?: FeaturedItem[];
  };
}

export default function FeaturedCategories({ data }: FeaturedCategoriesProps) {
  if (!data?.items?.length) return null;

  return (
    <section
      className="bg-[#fff] py-20 rounded-[60px]"
      data-directus={setAttr({
        collection: 'blocks_featured_categories',
        item: data.id,
        mode: 'modal',
      })}
    >
      <div className="container mx-auto text-center">
        {data.title && (
          <h2 className="text-3xl font-semibold mb-16">{data.title}</h2>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 justify-items-center">
          {data.items.map((item) => (
            <Link
              key={item.id}
              href={item.url || '#'}
              className="group flex flex-col items-center text-center transition-transform"
              data-directus={setAttr({
                collection: 'blocks_featured_category_items',
                item: item.id,
                mode: 'modal',
              })}
            >
              {item.image?.id && (
                <div
                  className={cn(
                    'w-40 h-40 flex items-center justify-center',
                    'transition-transform duration-300',
                    item.hover_effect === 'scale'
                      ? 'group-hover:scale-105'
                      : item.hover_effect === 'shakeScale'
                      ? 'group-hover:animate-shakeScale'
                      : 'group-hover:animate-shake'
                  )}
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${item.image.id}`}
                    alt={item.label || ''}
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
              )}
              {item.label && (
                <span className="mt-4 font-semibold text-[#082032] group-hover:text-[#1d4d2c] transition">
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Shake + ShakeScale animations */}
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        @keyframes shakeScale {
          0%, 100% { transform: translateX(0) scale(1); }
          20%, 60% { transform: translateX(-6px) scale(1.05); }
          40%, 80% { transform: translateX(6px) scale(1.05); }
        }
        .animate-shake {
          animation: shake 0.6s ease-in-out;
        }
        .animate-shakeScale {
          animation: shakeScale 0.6s ease-in-out;
        }
      `}</style>
    </section>
  );
}
