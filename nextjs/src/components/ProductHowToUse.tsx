"use client";

import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Product } from "@/types/directus-schema";

export default function ProductHowToUse({ product }: { product: Product }) {
  const title = product.howto_title || "How to Use";
  const steps = Array.isArray(product.howto_steps) ? product.howto_steps : [];
  const buttonUrl = product.howto_button_url || "#";

  const videoId =
    typeof product.howto_video === "string"
      ? product.howto_video
      : product.howto_video?.id;

  const videoUrl = videoId
    ? `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${videoId}`
    : null;

  // 🎬 Handle play toggle
  const [isPlaying, setIsPlaying] = useState(false);

  // ✅ Hide section if no data
  if (!title && !videoUrl && steps.length === 0) return null;

  return (
    <section className="bg-white rounded-t-3xl py-20">
      <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left: Video */}
        <div className="relative flex justify-end">
          <div className="relative w-[80%] max-w-[600px] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
            {!isPlaying && videoUrl ? (
              <div
                className="relative cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                {/* Thumbnail (blurred video background) */}
                <video
                  src={videoUrl}
                  className="w-full h-full object-cover opacity-60"
                  muted
                  preload="metadata"
                />

                {/* Big play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 shadow-lg flex items-center justify-center group-hover:scale-105 transition">
                    <Play className="w-10 h-10 text-[#003865]" />
                  </div>
                </div>
              </div>
            ) : (
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
                src={videoUrl || ""}
              />
            )}
          </div>
        </div>

        {/* Right: Steps */}
        <div className="lg:pl-10">
          <h2 className="text-3xl font-bold text-[#003865] mb-8 leading-tight">
            {title}
          </h2>

          {steps.length > 0 && (
            <ul className="space-y-5 mb-10">
              {steps.map((step: any, i: number) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#003865] text-white flex items-center justify-center font-semibold text-sm">
                    {i + 1}
                  </div>
                  <p className="text-[#003865]/90 text-base leading-relaxed">
                    {typeof step === "string"
                      ? step
                      : step.value || step.step || ""}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {buttonUrl && (
            <Link
              href={buttonUrl}
              className="inline-block bg-[#1c4c2d] text-white font-semibold py-3 px-8 rounded-lg hover:opacity-90 transition"
            >
              Learn More
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
