import { directus } from '@/lib/directus/directus';
import { readItems } from '@directus/sdk';

// ✅ fetch all categories (for nav menus)
export async function fetchCategories() {
  return directus.request(
    readItems('categories', {
      fields: ['id', 'name', 'slug', 'image', 'description'],
      sort: ['sort', 'name'],
    })
  );
}

// ✅ fetch products (general, not filtered)
export async function fetchProducts() {
  return directus.request(
    readItems('products', {
      fields: [
        'id',
        'title',
        'slug',
        'cover_image',
        'status',
        'price_amount',
        'price_currency',
        "review_count",
        "average_rating",
      ],
      filter: { status: { _eq: 'published' } },
      limit: 12,
    })
  );
}

// ✅ get single product by slug (with variants + prices)
export async function fetchProductBySlug(slug: string) {
  try {
    const results = await directus.request(
      readItems("products", {
        fields: [
          "id",
          "title",
          "slug",
          "description",
          "cover_image",
          "price_amount",
          "price_currency",
          {
            category: ["id", "name", "slug"], // 👈 add this
          },
          {
            variants: [
              "id",
              "title",
              "is_default",
              {
                prices: ["currency", "amount", "active"],
              },
            ],
         
          },
           { details_image: ["id"] },
            "details_description",
            "detail_type_label",
            "detail_type_value",
            "detail_origin_label",
            "detail_origin_value",
            "detail_tasting_label",
            "detail_tasting_value",
            "detail_created_label",
            "detail_created_value",
            
        // ✅ How to Use fields
            'howto_title',
            'howto_steps',
            {
                howto_video: ['id', 'filename_disk', 'type'],
            },
            'howto_button_url',
        ],
       deep: { variants: { _filter: {} } },
        filter: { slug: { _eq: slug }, status: { _eq: "published" } },
        limit: 1,
      })
    );

    return results?.[0] ?? null;
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    return null;
  }
}

// ✅ get category detail by slug
export async function fetchCategoryBySlug(slug: string) {
  try {
    const results = await directus.request(
      readItems('categories', {
        fields: ['id', 'name', 'slug', 'description', 'image'],
        filter: { slug: { _eq: slug } },
        limit: 1,
      })
    );

    return results?.[0] ?? null;
  } catch (error) {
    console.error('Error fetching category by slug:', error);
    return null;
  }
}

// ✅ fetch products inside a category (by SLUG)
export async function fetchProductsInCategory(categorySlug: string) {
  try {
    return await directus.request(
      readItems('products', {
        fields: [
          'id',
          'title',
          'slug',
          'cover_image',
          'price_amount',
          'price_currency',
          'review_count',
          'average_rating',
          {
            category: ['id', 'name', 'slug'],
          },
        ],
        filter: {
          status: { _eq: 'published' },
          category: { slug: { _eq: categorySlug } }, // ✅ FIXED: use slug, not id
        },
        sort: ['sort', 'title'],
        limit: 24,
      })
    );
  } catch (error) {
    console.error('Error fetching products in category:', error);
    return [];
  }
}



export async function fetchProductStory(categoryId?: string) {
  if (!categoryId) return null;

  const base = process.env.NEXT_PUBLIC_DIRECTUS_URL;
  const url = `${base}/items/product_stories` +
    `?filter[category][_eq]=${encodeURIComponent(categoryId)}` +
    `&fields=title,items.id,items.title,items.description,items.image.id,items.image.description,items.sort` +
    `&sort=items.sort` +
    `&limit=1`;

  const res = await fetch(url, { cache: "no-store" });
  const json = await res.json();

  // returns a single story (or null) for the given category
  return json?.data?.[0] ?? null;
}
export async function fetchReviewsByProduct(productId: number) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/items/reviews?filter[product][_eq]=${productId}&filter[status][_eq]=approved&limit=-1`
    );

    const { data } = await res.json();

    // ✅ Always return an array
    if (Array.isArray(data)) {
      return data;
    }

    // ✅ If data is wrapped (e.g. { list: [...] })
    if (data && Array.isArray(data.list)) {
      return data.list;
    }

    // ✅ Default empty array fallback
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

// ✅ fetch recommended products (average_rating ≥ 4.5)
export async function fetchRecommendedProducts() {
  return await fetch(
    `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/items/products?filter[average_rating][_gte]=4.5&filter[review_count][_gt]=0&filter[status][_eq]=published&sort[]=-average_rating&limit=8&fields=id,title,slug,cover_image,price_amount,price_currency,average_rating,review_count,variants.id,variants.title,variants.is_default,variants.prices.amount,variants.prices.currency,variants.prices.active`,
    { cache: "no-store" }
  )
    .then((res) => res.json())
    .then((data) => data.data || [])
    .catch((err) => {
      console.error("Error fetching recommended products:", err);
      return [];
    });
}


