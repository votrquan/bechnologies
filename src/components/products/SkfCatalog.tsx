import Link from "next/link";
import { getSupplier } from "@/lib/suppliers";
import {
  getSkfChildren,
  getSkfTopGroups,
  skfNodeHref,
  skfProducts,
  type SkfNode,
} from "@/lib/skf-products";
import SkfRemoteImage from "@/components/products/SkfRemoteImage";

type Props = {
  /** When the catalog shows every supplier, keep the SKF section heading. */
  showHeading?: boolean;
};

function SkfCard({ node }: { node: SkfNode }) {
  const childCount = getSkfChildren(node.slug).length;
  return (
    <Link
      href={skfNodeHref(node.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-100 hover:border-brand-navy/25 hover:shadow-lg transition-all"
    >
      <div className="relative h-36 bg-gradient-to-br from-brand-navy to-brand-navy-deep overflow-hidden">
        <SkfRemoteImage
          src={node.image}
          alt={node.name}
          className="absolute inset-0 h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-cyan text-brand-navy text-[10px] font-bold uppercase tracking-wide">
          SKF
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold text-brand-navy mb-2 leading-snug group-hover:text-brand-navy-hover transition-colors">
          {node.name}
        </h3>
        {node.description ? (
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-3 flex-1">
            {node.description}
          </p>
        ) : (
          <span className="flex-1" />
        )}
        <p className="text-xs font-semibold text-brand-navy-mid">
          {childCount > 0
            ? `${childCount} mục trong nhóm`
            : "Xem chi tiết"}
        </p>
      </div>
    </Link>
  );
}

export default function SkfCatalog({ showHeading = false }: Props) {
  const groups = getSkfTopGroups();
  const supplier = getSupplier("skf");

  return (
    <section>
      {showHeading && supplier && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 mt-8 pt-8 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-white border border-gray-100 rounded-lg px-3 py-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={supplier.logo}
                alt="SKF"
                className="h-6 w-auto object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy">SKF</h3>
              <p className="text-sm text-gray-500">{supplier.title}</p>
            </div>
          </div>
          <Link
            href="/product?brand=skf#catalog"
            className="text-sm font-semibold text-brand-navy hover:text-brand-navy-mid"
          >
            Chỉ xem SKF →
          </Link>
        </div>
      )}

      <p className="text-sm text-gray-500 mb-5">
        {groups.length} nhóm sản phẩm SKF
        {skfProducts.length > 0 && (
          <>
            {" "}
            ·{" "}
            <span className="font-semibold text-brand-navy">
              {skfProducts.length}
            </span>{" "}
            dòng sản phẩm
          </>
        )}
        . Chọn một nhóm để xem danh mục con.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((group) => (
          <SkfCard key={group.slug} node={group} />
        ))}
      </div>
    </section>
  );
}

export function SkfChildGrid({ nodes }: { nodes: SkfNode[] }) {
  if (!nodes.length) return null;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {nodes.map((node) => (
        <SkfCard key={node.slug} node={node} />
      ))}
    </div>
  );
}
