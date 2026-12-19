import catalog from "@/data/skf/catalog.json";

export type SkfNode = {
  id: string;
  slug: string;
  name: string;
  parentSlug: string | null;
  description: string;
  image: string | null;
  sourceUrl: string;
};

type SkfCatalogFile = {
  updatedAt: string;
  source: string;
  groups: SkfNode[];
  products: SkfNode[];
};

const data = catalog as SkfCatalogFile;

export const skfCatalogUpdatedAt = data.updatedAt;
export const skfCatalogSource = data.source;
export const skfGroups = data.groups;
export const skfProducts = data.products;

const bySlug = new Map<string, SkfNode>();
const childrenByParent = new Map<string, SkfNode[]>();

for (const node of [...skfGroups, ...skfProducts]) {
  bySlug.set(node.slug, node);
  if (!node.parentSlug) continue;
  const list = childrenByParent.get(node.parentSlug) ?? [];
  list.push(node);
  childrenByParent.set(node.parentSlug, list);
}

export function getSkfTopGroups() {
  return skfGroups.filter((group) => !group.parentSlug);
}

export function getSkfNode(slug: string) {
  return bySlug.get(slug.toLowerCase()) ?? null;
}

export function getSkfChildren(slug: string) {
  return childrenByParent.get(slug) ?? [];
}

export function getSkfParent(node: SkfNode) {
  if (!node.parentSlug) return null;
  return bySlug.get(node.parentSlug) ?? null;
}

export function skfNodeHref(slug: string) {
  return `/product/skf/${slug}`;
}
