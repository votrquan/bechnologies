import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Zap } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import {
  getCatalogDetail,
  getRelatedCatalogProducts,
} from "@/lib/catalog-detail";
import { productDetailHref } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogDetail(slug);
  if (!product) return { title: "Sản phẩm" };
  return {
    title: `${product.name} | ${product.type}`,
    description: product.description,
  };
}

export default async function CatalogProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getCatalogDetail(slug);
  if (!product) notFound();

  const related = getRelatedCatalogProducts(product);
  const backHref = `/product?brand=hongfa&cat=${product.category}#catalog`;

  return (
    <div className="min-h-[60vh] bg-white">
      <div className="bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:brightness-110 mb-6"
          >
            <ArrowLeft size={16} />
            Tất cả sản phẩm
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-brand-cyan text-brand-navy text-xs font-bold">
              Hongfa
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-brand-cyan text-xs font-semibold border border-brand-cyan/30">
              {product.categoryLabel}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            {product.name}
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl">
            {product.type}
            {product.range ? ` · ${product.range}` : ""}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-14">
          <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-brand-navy to-brand-navy-deep overflow-hidden border border-gray-100 shadow-lg">
            <ProductPhoto
              src={product.image}
              alt={`${product.name} — ${product.type}`}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8 sm:p-10"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-4 flex items-center gap-2">
              <Zap className="text-brand-cyan-readable" size={20} />
              Mô tả
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-8">
              {product.description}
            </p>

            {product.highlights && product.highlights.length > 0 && (
              <>
                <h2 className="text-xl font-bold text-brand-navy mb-4">
                  Đặc điểm
                </h2>
                <ul className="space-y-3 mb-8">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-brand-cyan-readable shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy-hover transition-colors"
              >
                Liên hệ tư vấn / báo giá
              </Link>
              {product.detailSlug && (
                <Link
                  href={`/product/${product.detailSlug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-navy/20 text-brand-navy text-sm font-semibold hover:bg-brand-cyan-soft/60 transition-colors"
                >
                  Xem thông số kỹ thuật
                </Link>
              )}
            </div>

          </div>
        </div>

        {related.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-brand-navy mb-6">
              Sản phẩm cùng nhóm {product.categoryLabel}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={productDetailHref(item)}
                  className="group rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-lg hover:border-brand-navy/20 transition-all"
                >
                  <div className="relative h-36 bg-gradient-to-br from-brand-navy to-brand-navy-deep">
                    <ProductPhoto
                      src={item.image}
                      alt={item.name}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-contain p-6 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-brand-navy">{item.name}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.range || item.type}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
