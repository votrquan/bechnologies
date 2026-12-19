import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SkfChildGrid } from "@/components/products/SkfCatalog";
import SkfRemoteImage from "@/components/products/SkfRemoteImage";
import {
  getSkfChildren,
  getSkfNode,
  getSkfParent,
  skfGroups,
  skfNodeHref,
  skfProducts,
} from "@/lib/skf-products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...skfGroups, ...skfProducts].map((node) => ({ slug: node.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const node = getSkfNode(slug);
  if (!node) return { title: "Sản phẩm SKF" };
  return {
    title: `${node.name} | SKF`,
    description: node.description || `${node.name} — danh mục SKF.`,
  };
}

export default async function SkfProductPage({ params }: Props) {
  const { slug } = await params;
  const node = getSkfNode(slug);
  if (!node) notFound();

  const parent = getSkfParent(node);
  const children = getSkfChildren(node.slug);
  const backHref = parent ? skfNodeHref(parent.slug) : "/product?brand=skf";
  const backLabel = parent ? parent.name : "Danh mục SKF";

  return (
    <div className="min-h-[60vh] bg-white">
      <div className="bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:brightness-110 mb-6"
          >
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-brand-cyan text-brand-navy text-xs font-bold">
              SKF
            </span>
            {parent && (
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-medium">
                {parent.name}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-4xl">
            {node.name}
          </h1>
          {node.description && (
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              {node.description}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid lg:grid-cols-[minmax(0,18rem)_1fr] gap-8 lg:gap-12 mb-12">
          <div className="relative aspect-[4/3] rounded-3xl bg-gradient-to-br from-brand-navy to-brand-navy-deep overflow-hidden border border-gray-100">
            <SkfRemoteImage
              src={node.image}
              alt={node.name}
              className="absolute inset-0 h-full w-full object-contain p-6"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-navy-mid mb-2">
              {children.length > 0 ? "Nhóm sản phẩm" : "Dòng sản phẩm"}
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              {node.description ||
                "Thông tin chi tiết được lấy từ danh mục công khai của SKF Việt Nam."}
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-mid transition-colors"
            >
              Liên hệ tư vấn / báo giá
            </Link>
          </div>
        </div>

        {children.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-brand-navy mb-2">
              Trong nhóm này
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              {children.length} mục từ danh mục SKF.
            </p>
            <SkfChildGrid nodes={children} />
          </section>
        )}
      </div>
    </div>
  );
}
