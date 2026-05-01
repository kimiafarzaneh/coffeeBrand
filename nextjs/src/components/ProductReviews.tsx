"use client";

import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";

export default function ProductReviews({
  reviews,
  productId,
  recommendPercent = 0,
}: {
  reviews: any[];
  productId: number;
  recommendPercent?: number;
}) {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredReviews = selectedRating
    ? reviews.filter((r) => r.rating === selectedRating)
    : reviews;

  return (
    <section className="bg-[#e9f2f8] py-16">
      <div className="container mx-auto px-4">
        {/* ===================== HEADER ===================== */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-[#003865]">
              Customer Reviews
            </h2>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedRating(null)}
                className="bg-white px-4 py-2 rounded-lg shadow hover:bg-gray-100"
              >
                Filters
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("reviewModal")
                    ?.classList.remove("hidden")
                }
                className="bg-[#003865] text-white px-4 py-2 rounded-lg hover:bg-[#002b4a]"
              >
                Write a Review
              </button>
            </div>
          </div>

          {/* ✅ Recommendation Summary directly under title */}
          {recommendPercent > 0 && (
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-xl shadow-sm">
                <ThumbsUp className="text-green-600" size={20} />
                <p className="text-lg font-semibold text-[#003865]">
                  {recommendPercent}% of customers recommend this product
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ===================== RATING FILTER ===================== */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {[5, 4, 3, 2, 1].map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRating(r)}
                className={`flex items-center gap-1 px-3 py-1 border rounded-full transition ${
                  selectedRating === r
                    ? "bg-[#003865] text-white"
                    : "bg-white text-[#003865]"
                }`}
              >
                {[...Array(r)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </button>
            ))}
          </div>



        {/* ===================== REVIEWS LIST ===================== */}
        <div className="space-y-6">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((r: any) => (
              <div
                key={r.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f5b50a" color="#f5b50a" />
                  ))}
                </div>
                <p className="text-gray-700">{r.body}</p>
                <p className="text-sm text-gray-500 mt-2">
                  — {r.author_name || "Anonymous"}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No reviews yet.</p>
          )}
        </div>
      </div>

      {/* ===================== REVIEW MODAL ===================== */}
      <div
        id="reviewModal"
        className="hidden fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      >
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md relative">
          <button
            onClick={() =>
              document.getElementById("reviewModal")?.classList.add("hidden")
            }
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>

          <h3 className="text-xl font-bold text-[#003865] mb-4">
            Write a Review
          </h3>

          {/* ===================== REVIEW FORM ===================== */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);

              const form = e.target as HTMLFormElement;
              const formData = new FormData(form);

              const data = {
                product: productId,
                rating: parseInt(formData.get("rating") as string),
                title: (formData.get("title") as string)?.trim(),
                body: (formData.get("comment") as string)?.trim(),
                recommend: formData.get("recommend") === "on",
                verified_buyer: false,
                author_name: (formData.get("username") as string)?.trim(),
                author_email: (formData.get("email") as string)?.trim(),
                status: "pending",
              };

              try {
                const res = await fetch(
                  `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/items/reviews`,
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                  }
                );

                if (!res.ok) throw new Error("Failed to submit review");

                alert(
                  "✅ Your review has been submitted and is pending approval."
                );
                document
                  .getElementById("reviewModal")
                  ?.classList.add("hidden");
                form.reset();
              } catch (err) {
                alert("⚠️ Something went wrong. Please try again.");
                console.error(err);
              } finally {
                setIsSubmitting(false);
              }
            }}
            className="space-y-4"
          >
            <input type="hidden" name="productId" value={productId} />

            <input
              type="text"
              name="username"
              placeholder="Your name"
              className="border w-full px-3 py-2 rounded-lg"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              className="border w-full px-3 py-2 rounded-lg"
              required
            />

            <input
              type="text"
              name="title"
              placeholder="Review title"
              className="border w-full px-3 py-2 rounded-lg"
              required
            />

            <select
              name="rating"
              className="border w-full px-3 py-2 rounded-lg"
              required
            >
              <option value="">Select rating</option>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>

            <textarea
              name="comment"
              placeholder="Write your review here..."
              className="border w-full px-3 py-2 rounded-lg"
              rows={4}
              required
            />

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" name="recommend" />
              I recommend this product
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full text-white px-6 py-2 rounded-lg transition ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#003865] hover:bg-[#002b4a]"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
