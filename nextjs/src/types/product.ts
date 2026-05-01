// src/types/product.ts

export type PriceRow = {
  id?: string;
  currency: string;
  amount: number;
  active?: boolean;
};

export type Variant = {
  id: string;
  title: string;
  is_default?: boolean;
  prices?: PriceRow[];
};

export interface ProductForBuyBox {
  id: string;
  slug: string;
  title: string;
  price_amount?: number | null;
  price_currency?: string | null;
  variants?: Variant[];

  // ✅ Add this line (matches your ProductCard logic)
  cover_image?: string | { id: string } | null;
}

