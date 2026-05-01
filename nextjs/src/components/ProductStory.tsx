"use client";

import { useEffect } from "react";
import Image from "next/image";

export default function ProductStory({ story }: { story: any }) {
  if (!story?.items || !Array.isArray(story.items) || story.items.length === 0)
    return null;

  // 🌿 Leaf scroll animation
  useEffect(() => {
    const leaf = document.getElementById("leaf");
    const section = document.getElementById("product-story-section");
    if (!leaf || !section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight))
      );
      leaf.style.transform = `translate(-50%, ${progress * (rect.height - 120)}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="product-story-section"
      className="relative py-24 bg-[#003865] overflow-hidden"
    >
      <div className="container mx-auto text-center px-4 sm:px-8 lg:px-16">
        {/* Title */}
        {story.title && (
          <h2 className="text-white text-3xl font-bold mb-20">
            {story.title}
          </h2>
        )}

        <div className="relative flex flex-col items-center">
          {/* Vertical dashed line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px border-l-2 border-dashed border-white/40">
            {/* Animated leaf */}
            <div
              id="leaf"
              className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-[url('/images/leaf-icon.svg')] bg-contain bg-no-repeat transition-transform duration-300"
            ></div>
          </div>

          {/* Story items */}
          <div className="relative z-10 flex flex-col gap-20 w-full max-w-5xl mx-auto">
            {story.items.map((item: any, i: number) => {
              const imageId =
                typeof item?.image === "string"
                  ? item.image
                  : item?.image?.id;
              const imageUrl = imageId
                ? `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${imageId}?width=600&quality=80`
                : null;

              const isEven = i % 2 === 0;

              return (
                <div
                  key={item.id ?? i}
                  className={`relative flex flex-col md:flex-row items-center justify-center gap-8 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text Block */}
                  <div
                    className={`text-white text-sm leading-relaxed max-w-xs md:w-1/2 ${
                      isEven
                        ? "md:text-center md:pr-8 md:translate-x-[50px]"
                        : "md:text-center md:pl-8 md:-translate-x-[50px]"
                    }`}
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />

                  {/* Image Block */}
                  {imageUrl && (
                    <div
                      className={`flex-shrink-0 w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden shadow-lg ${
                        isEven ? "md:translate-x-[50px]" : "md:-translate-x-[50px]"
                      }`}
                    >
                      <Image
                        src={imageUrl}
                        alt={item.image?.description || "Story image"}
                        width={500}
                        height={500}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
