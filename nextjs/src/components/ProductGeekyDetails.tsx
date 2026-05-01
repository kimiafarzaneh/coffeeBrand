"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Coffee, Leaf, CupSoda, Heart } from "lucide-react";
import type { Product } from "@/types/directus-schema";

export default function ProductGeekyDetails({ product }: { product: Product }) {
  const [showDescription, setShowDescription] = useState(false);

  // ✅ Pull values safely from product (fallbacks)
  const title = product.details_title || "the geeky details";
  const description = product.details_description || "";

  const imageId =
    typeof product.details_image === "string"
      ? product.details_image
      : product.details_image?.id;

  const imageUrl = imageId
    ? `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${imageId}?format=webp&width=800`
    : null;

  // ✅ Geeky detail fields (user-editable in Directus)
  const leftItems = [
    {
      label: product.detail_type_label || "Roast Profile",
      value: product.detail_type_value || "",
      icon: <Coffee className="w-6 h-6 text-[#003865]" strokeWidth={1.5} />,
    },
    {
      label: product.detail_origin_label || "Origin",
      value: product.detail_origin_value || "",
      icon: <Leaf className="w-6 h-6 text-[#003865]" strokeWidth={1.5} />,
    },
  ];

  const rightItems = [
    {
      label: product.detail_tasting_label || "Tasting Notes",
      value: product.detail_tasting_value || "",
      icon: <CupSoda className="w-6 h-6 text-[#003865]" strokeWidth={1.5} />,
    },
    {
      label: product.detail_created_label || "Created with Love",
      value: product.detail_created_value || "",
      icon: <Heart className="w-6 h-6 text-[#003865]" strokeWidth={1.5} />,
    },
  ];

  // ✅ Auto-hide section if all fields are empty
  const hasGeekyData =
    leftItems.concat(rightItems).some((i) => i.value && i.value.trim() !== "") ||
    imageUrl ||
    description;

  if (!hasGeekyData) return null;

  return (
    <section className="bg-[#e3ecf1] py-16 text-center">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl font-bold text-[#003865] mb-10">
          {title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          {/* Left */}
          <div className="flex flex-col items-center justify-center gap-20 text-sm text-[#003865] font-medium">
            {leftItems.map(
              (item, i) =>
                item.value && (
                  <div
                    key={i}
                    className="text-center transition-transform hover:scale-105"
                  >
                    <div className="mb-2 flex justify-center">{item.icon}</div>
                    <p className="uppercase text-xs tracking-wide text-[#003865]/80">
                      {item.label}
                    </p>
                    <p className="mt-1">{item.value}</p>
                  </div>
                )
            )}
          </div>

          {/* Center Image */}
          <div className="mb-[100%] w-full sm:mb-[75%] md:flex-[0_0_60%] md:mb-[-40px] md:w-auto md:mb-auto">
          <div className="pl-[105px] md:pl-[172px] mx-auto relative">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={product.title || ""}
                width={400}
                height={400}
                className="absolute left-[27%] w-[80%] sm:w-[60%] sm:left-[32%] md:w-full md:left-[22%] lg:w-[60%] lg:left-[31%]"
              />
            )}
          </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center justify-center gap-20 text-sm text-[#003865] font-medium">
            {rightItems.map(
              (item, i) =>
                item.value && (
                  <div
                    key={i}
                    className="text-center transition-transform hover:scale-105"
                  >
                    <div className="mb-2 flex justify-center">{item.icon}</div>
                    <p className="uppercase text-xs tracking-wide text-[#003865]/80">
                      {item.label}
                    </p>
                    <p className="mt-1">{item.value}</p>
                  </div>
                )
            )}
          </div>
        </div>

        {/* Description (Collapsible) */}
        {description && (
          <div className="max-w-3xl mx-auto mt-40 text-[#003865]">
            <button
              onClick={() => setShowDescription((s) => !s)}
              className="flex justify-between items-center w-full border-b border-[#003865]/40 pb-1 text-left font-medium text-sm"
            >
              <span>Description</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  showDescription ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                showDescription
                  ? "max-h-96 mt-4 opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-sm leading-relaxed text-[#003865]/90">
                {description}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
