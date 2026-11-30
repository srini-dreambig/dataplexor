import Link from "next/link";
import { ArrowBox, Label, Section, SectionHead } from "@/components/ui";
import { CellGrid } from "@/components/sections";
import type { Product } from "@/lib/site";
import { ProductMark, PRODUCT_MARKS } from "@/components/ProductLogo";

/** Fact sheet shown beside the hero of every product page. */
export function ProductFacts({ product }: { product: Product }) {
  const rows = [
    { k: "Product", v: product.name },
    { k: "Area", v: product.tag },
    { k: "From", v: "Dataplexor" },
  ];
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-3">
      {rows.map((row, i) => (
        <div
          key={row.k}
          className={`border-rule px-5 py-6 lg:px-8 ${i % 2 ? "border-l" : ""} ${
            i > 1 ? "border-t lg:border-t-0" : ""
          } ${i ? "lg:border-l" : ""}`}
        >
          <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">
            {row.k}
          </dt>
          <dd className="mt-2 text-[19px] tracking-[-0.01em] text-ink">{row.v}</dd>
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

/** Chapter 1 and 2 of a product page: the problem, then the idea that answers it. */
export function ProductProblemAndIdea({ product }: { product: Product }) {
  const story = product.story;
  if (!story) return null;
  const art = PRODUCT_MARKS[product.slug];
  return (
    <>
      <Section>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label rule={false}>The problem</Label>
            <h2 className="display display-2 mt-6">{story.problem.heading}</h2>
          </div>
          <div className="space-y-5 text-[18px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-12">
            {story.problem.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <section className="on-dark bg-ink text-white">
        <div className="mx-auto grid w-full max-w-[1360px] items-center gap-x-12 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
          <div className="lg:col-span-7">
            <Label rule={false} dark>
              The idea
            </Label>
            <h2 className="display display-1 mt-6">{story.idea.heading}</h2>
            <p className="mt-8 max-w-[40rem] text-[19px] leading-[1.6] text-white/80">
              {story.idea.body}
            </p>
          </div>
          {art ? (
            <div className="lg:col-span-4 lg:col-start-9">
              <svg
                viewBox="0 0 48 48"
                className="mx-auto h-auto w-full max-w-[300px]"
                style={
                  {
                    "--mark-a": "#ffffff",
                    "--mark-b": "var(--color-brand-light)",
                  } as React.CSSProperties
                }
                aria-hidden
                dangerouslySetInnerHTML={{ __html: art }}
              />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

/** Chapter 3: the steps, in the order they happen. */
export function ProductSteps({ product }: { product: Product }) {
  const steps = product.story?.steps;
  if (!steps?.items.length) return null;
  return (
    <Section>
      <SectionHead label="How it works" title={steps.heading} />
      <div className="mt-14">
        <CellGrid items={steps.items} columns={steps.items.length % 3 === 0 ? 3 : 4} numbered />
      </div>
    </Section>
  );
}

/** Chapter 5: what is different afterwards, set side by side. */
export function ProductChanges({ product }: { product: Product }) {
  const changes = product.story?.changes;
  if (!changes?.items.length) return null;
  return (
    <Section>
      <SectionHead label="The difference" title={changes.heading} />
      <div className="mt-12 border-t border-ink">
        <div className="hidden grid-cols-2 gap-x-12 border-b border-rule py-4 text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:grid">
          <p>Before</p>
          <p className="text-brand">With {product.name}</p>
        </div>
        {changes.items.map((item) => (
          <div
            key={item.before}
            className="grid gap-x-12 gap-y-3 border-b border-rule py-7 md:grid-cols-2"
          >
            <p className="text-[18px] leading-relaxed text-ink-soft">
              <span className="mb-1 block text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:hidden">
                Before
              </span>
              {item.before}
            </p>
            <p className="display text-[24px] leading-[1.25] text-ink">
              <span className="mb-1 block font-sans text-[13px] font-medium uppercase tracking-[0.09em] text-brand md:hidden">
                With {product.name}
              </span>
              {item.after}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Chapter 6: who the product is for. */
export function ProductAudiences({ product }: { product: Product }) {
  const audiences = product.story?.audiences;
  if (!audiences?.length) return null;
  return (
    <Section>
      <SectionHead label="Who it is for" title={`Who uses ${product.name}`} />
      <div className="mt-14">
        <CellGrid
          columns={audiences.length % 3 === 0 ? 3 : 4}
          items={audiences.map((a) => ({ title: a.role, body: a.body }))}
        />
      </div>
    </Section>
  );
}
