import Link from "next/link";
import { ArrowBox, Label, Section } from "@/components/ui";
import type { Product } from "@/lib/site";
import { ProductMark } from "@/components/ProductLogo";

/** Fact sheet shown beside the hero of every product page. */
export function ProductFacts({ product }: { product: Product }) {
  const rows = [
    { k: "Product", v: product.name },
    { k: "Area", v: product.tag },
    ...(product.status ? [{ k: "Stage", v: product.status }] : []),
    { k: "From", v: "Dataplexor" },
  ];
  return (
    <dl className="border-t border-ink">
      {rows.map((row) => (
        <div
          key={row.k}
          className="flex items-baseline justify-between gap-6 border-b border-rule px-6 py-4 last:border-b-0"
        >
          <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">
            {row.k}
          </dt>
          <dd className="text-right text-[17px] text-ink">{row.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function OtherProducts({ products, current }: { products: Product[]; current: string }) {
  const others = products.filter((p) => p.slug !== current);
  if (!others.length) return null;
  return (
    <Section tone="sand">
      <Label>More products</Label>
      <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
        {others.map((p) => (
          <li key={p.slug} className="border-b border-rule">
            <Link
              href={`/products/${p.slug}`}
              className="group flex items-center justify-between gap-5 py-5"
            >
              <span className="flex items-center gap-4">
                <ProductMark slug={p.slug} name={p.name} size="sm" />
                <span>
                  <span className="block text-[19px] tracking-[-0.012em] text-ink group-hover:text-brand">
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-[15px] text-muted">{p.tag}</span>
                </span>
              </span>
              <ArrowBox size="sm" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
