import {
  fetchProductBySlug,
  fetchProductStory,
  fetchReviewsByProduct,
  fetchRecommendedProducts,
} from "@/lib/queries";
import Link from "next/link";
import BuyBox from "@/components/BuyBox";
import ProductGallery from "@/components/ProductGallery";
import type { ProductForBuyBox } from "@/types/product";
import type { Product, Category } from "@/types/directus-schema";
import ProductGeekyDetails from "@/components/ProductGeekyDetails";
import ProductHowToUse from "@/components/ProductHowToUse";
import ProductStory from "@/components/ProductStory";
import ProductReviews from "@/components/ProductReviews";
import RecommendedProducts from "@/components/RecommendedProducts";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  // ✅ Fetch product
  const product = (await fetchProductBySlug(params.slug)) as Product | null;
  const recommended = await fetchRecommendedProducts();

  if (!product)
    return <div className="p-10 text-center">Product not found</div>;

  // ✅ Resolve category object
  const category =
    typeof product.category === "object"
      ? (product.category as Category)
      : null;

  // ✅ Fetch story for this category (if any)
  const story = category?.id ? await fetchProductStory(category.id) : null;

  // ✅ Prepare gallery images array (cover + gallery)
  const galleryImages: string[] = [
    typeof product.cover_image === "string"
      ? product.cover_image
      : product.cover_image?.id,
    ...(Array.isArray(product.gallery_images)
      ? product.gallery_images.map((img: any) =>
          typeof img === "string" ? img : img?.id
        )
      : []),
  ].filter(Boolean) as string[];

  // ✅ Price data
  const priceAmount = product.price_amount ?? null;
  const priceCurrency = product.price_currency ?? "€";

  // ✅ Fetch approved reviews
  const reviews = await fetchReviewsByProduct(product.id);

  // ✅ Calculate recommendation percentage
  const totalReviews = reviews.length;
  const recommendedCount = reviews.filter((r: any) => r.recommend === true).length;
  const recommendPercent =
    totalReviews > 0 ? Math.round((recommendedCount / totalReviews) * 100) : 0;

  return (
    <main>
      {/* Breadcrumb */}
      <div className="text-sm text-gray-600 mb-4 container mx-auto px-4 py-8">
        <Link href="/" className="hover:underline">
          Home
        </Link>{" "}
        /{" "}
        {category ? (
          <Link
            href={`/collections/${category.slug}`}
            className="hover:underline capitalize"
          >
            {category.name}
          </Link>
        ) : (
          <span>Uncategorized</span>
        )}{" "}
        / <span>{product.title}</span>
      </div>

      {/* Product Header Section */}
      <section className="bg-[#bdd6e6] rounded-b-3xl">
        <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Product Gallery */}
          <div>
            <ProductGallery
              title={product.title ?? "Product"}
              images={galleryImages}
            />
          </div>

          {/* Right: Product Info */}
          <div>
            {/* Category */}
            <p className="text-sm uppercase tracking-wide text-gray-700 mb-2">
              {category ? category.name : "Uncategorized"}
            </p>

            {/* Title */}
            <h1 className="text-3xl font-bold text-[#003865] mb-4">
              {product.title ?? "Untitled Product"}
            </h1>

            {/* Price */}
            {priceAmount !== null && (
              <p className="text-xl font-semibold text-gray-900 mb-4">
                {(priceAmount / 100).toFixed(0)} {priceCurrency}
              </p>
            )}

            {/* Description */}
            {product.description && (
              <div
                className="text-sm text-gray-800 leading-relaxed mb-6"
                dangerouslySetInnerHTML={{
                  __html: product.description ?? "",
                }}
              />
            )}

            {/* Buy box (variants, qty, CTA) */}
            <div className="flex flex-col gap-4 mb-6">
              <BuyBox product={product as unknown as ProductForBuyBox} />
            </div>

            {/* Installment Info */}
            {priceAmount && (
              <p className="text-sm text-gray-700">
                ✓ Pay in <span className="font-semibold">4 interest-free</span>{" "}
                installments on orders over {priceCurrency}
                {(priceAmount / 100).toFixed(0)}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Geeky Details */}
      <ProductGeekyDetails product={product} />

      {/* How to Use */}
      {(product.howto_title ||
        (Array.isArray(product.howto_steps) &&
          product.howto_steps.length > 0) ||
        product.howto_video) && <ProductHowToUse product={product} />}

      {/* Behind the Product */}
      {story && <ProductStory story={story} />}

      {/* ✅ Customer Reviews */}
      <ProductReviews
        reviews={reviews}
        productId={product.id}
        recommendPercent={recommendPercent}
      />

      {/* ✅ Recommended Products */}
      <RecommendedProducts products={recommended} />
    </main>
  );
}
