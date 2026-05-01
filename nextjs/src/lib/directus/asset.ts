// src/lib/directus/asset.ts
export const assetURL = (v?: string | { id?: string } | null) => {
  const base = process.env.NEXT_PUBLIC_DIRECTUS_URL || "";
  if (!v) return "";
  if (typeof v === "string") return `${base}/assets/${v}`;
  if (v?.id) return `${base}/assets/${v.id}`;
  return "";
};
