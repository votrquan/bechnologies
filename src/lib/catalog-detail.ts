import catalogData from "@/data/hongfa/catalog.json";
import {
  hongfaProducts,
  productCategoryLabel,
  type ProductItem,
} from "@/lib/products";

export type CatalogDetail = ProductItem & {
  categoryLabel: string;
  pdf?: string;
};

type RawCatalogProduct = {
  id: string;
  pdf?: string | null;
};

const pdfById = new Map<string, string>();
for (const raw of catalogData.products as RawCatalogProduct[]) {
  if (typeof raw.pdf === "string" && raw.pdf.trim()) {
    pdfById.set(raw.id.toLowerCase(), raw.pdf);
  }
}

const productById = new Map(
  hongfaProducts.map((product) => [product.id.toLowerCase(), product])
);

/** On-site catalog page. SKF placeholders and unknown ids stay missing. */
export function getCatalogDetail(slug: string): CatalogDetail | null {
  const key = slug.trim().toLowerCase();
  if (!key || key.startsWith("skf-")) return null;

  const product = productById.get(key);
  if (!product) return null;

  const pdf = pdfById.get(key);
  return {
    ...product,
    categoryLabel:
      product.listLabel || productCategoryLabel(product.category) || product.type,
    ...(pdf ? { pdf } : {}),
  };
}

export function getRelatedCatalogProducts(product: ProductItem, limit = 6) {
  const sameList = product.listSlug
    ? hongfaProducts.filter(
        (item) => item.id !== product.id && item.listSlug === product.listSlug
      )
    : [];
  const pool =
    sameList.length > 0
      ? sameList
      : hongfaProducts.filter(
          (item) => item.id !== product.id && item.category === product.category
        );
  return pool.slice(0, limit);
}
