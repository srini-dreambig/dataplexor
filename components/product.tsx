import Link from "next/link";
import { ArrowBox, Section, SectionHead } from "@/components/ui";
import { CellGrid } from "@/components/sections";
import type { Product } from "@/lib/site";
import { ProductMark, PRODUCT_MARKS } from "@/components/ProductLogo";

/** A short strip of buying facts under the hero, taken from the product's practical details. */
export function ProductFacts({ product }: { product: Product }) {
  const wanted = ["Deployment", "Pricing", "Evaluation", "Works with", "Models", "Network", "Study design"];
  const items = (product.story?.trust?.items ?? [])
    .filter((i) => wanted.includes(i.label))
    .slice(0, 3);
  if (!items.length) return null;
  return (
    <dl className="grid divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
      {items.map((item) => (
        <div key={item.label} className="py-5 md:px-6 md:first:pl-0">
          <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">
            {item.label}
          </dt>
          <dd className="mt-1.5 text-[16px] leading-snug text-ink">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function OtherProducts({ products, current }: { products: Product[]; current: string }) {
  const others = products.filter((p) => p.slug !== current);
  if (!others.length) return null;
  return (
    <Section>
      <h2 className="display display-3 border-b border-rule pb-5">More products</h2>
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

const MARK_ON_DARK = {
  "--mark-a": "#ffffff",
  "--mark-b": "var(--color-brand-light)",
} as React.CSSProperties;

/** Why the problem matters to the business, and why now. */
export function ProductStakes({ product }: { product: Product }) {
  const stakes = product.story?.stakes;
  if (!stakes) return null;
  return (
    <Section>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display display-2">{stakes.heading}</h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-2">
          <div className="space-y-5 text-[18px] leading-relaxed text-ink">
            {stakes.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {stakes.whyNow ? (
            <div className="mt-9 border-l-2 border-brand pl-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                Why now
              </p>
              <p className="mt-3 text-[17px] leading-relaxed text-ink">{stakes.whyNow}</p>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}

/** One worked example, told moment by moment. */
export function ProductScenario({ product }: { product: Product }) {
  const scenario = product.story?.scenario;
  if (!scenario) return null;
  return (
    <section className="border-t border-rule bg-tint">
      <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h2 className="display display-2 max-w-4xl">{scenario.heading}</h2>
        <p className="mt-4 text-[15px] text-ink-soft">{scenario.label}</p>
        <ol className="mt-12 border-t border-ink">
          {scenario.moments.map((m) => (
            <li
              key={m.when}
              className="grid gap-x-12 gap-y-2 border-b border-rule py-7 md:grid-cols-12"
            >
              <p className="display text-[24px] leading-tight text-brand md:col-span-4 lg:col-span-3">
                {m.when}
              </p>
              <p className="text-[18px] leading-relaxed text-ink md:col-span-8 lg:col-span-8">
                {m.what}
              </p>
            </li>
          ))}
        </ol>
        {scenario.close ? (
          <p className="display display-3 mt-10 max-w-3xl">{scenario.close}</p>
        ) : null}
      </div>
    </section>
  );
}

/** The idea that answers the problem, with the product's mark drawn large. */
export function ProductIdea({ product }: { product: Product }) {
  const idea = product.story?.idea;
  if (!idea) return null;
  const art = PRODUCT_MARKS[product.slug];
  return (
    <section className="on-dark bg-ink text-white">
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-x-12 gap-y-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="display display-1">{idea.heading}</h2>
          <p className="mt-8 max-w-[40rem] text-[19px] leading-[1.6] text-white/80">{idea.body}</p>
        </div>
        {art ? (
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <svg
              viewBox="0 0 48 48"
              className="mx-auto h-auto w-full max-w-[260px]"
              style={MARK_ON_DARK}
              aria-hidden
              dangerouslySetInnerHTML={{ __html: art }}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** How it works, beside a sample of what the product itself says. */
export function ProductHow({ product }: { product: Product }) {
  const steps = product.story?.steps;
  const specimen = product.story?.specimen;
  if (!steps?.items.length && !specimen) return null;
  return (
    <Section>
      <h2 className={`display display-2 ${steps?.items.length ? "lg:hidden" : ""}`}>{steps?.heading ?? "How it works"}</h2>
      <div className="mt-8 grid gap-x-12 gap-y-12 lg:mt-0 lg:grid-cols-12">
        {steps?.items.length ? (
          <div className={specimen ? "lg:col-span-6" : "lg:col-span-12"}>
            <h2 className="display display-2 hidden lg:block">{steps.heading}</h2>
            <ol
              className={`mt-10 border-t border-ink ${
                specimen ? "" : "grid border-l border-rule sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {steps.items.map((step, i) => (
                <li
                  key={step.title}
                  className={
                    specimen
                      ? "grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6"
                      : "border-b border-r border-rule p-7"
                  }
                >
                  <span className="figures text-[14px] font-medium text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={specimen ? "" : "mt-4 block"}>
                    <span className="block text-[19px] font-medium tracking-[-0.012em]">
                      {step.title}
                    </span>
                    <span className="mt-2 block text-[16px] leading-relaxed text-ink-soft">
                      {step.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        {specimen ? (
          <figure className={`lg:sticky lg:top-32 lg:self-start ${steps?.items.length ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-8"}`}>
            <div className="bg-ink text-white">
              <p className="border-b border-white/15 px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.09em] text-white/60">
                {specimen.title}
              </p>
              <div className="space-y-4 overflow-x-auto px-6 py-7 font-mono text-[15px] leading-relaxed">
                {specimen.lines.map((line) => (
                  <p
                    key={line.text}
                    className={
                      line.t === "cmd"
                        ? "text-[var(--color-brand-light)]"
                        : line.t === "dim"
                          ? "text-white/60"
                          : "text-white"
                    }
                  >
                    {line.t === "cmd" ? <span className="mr-3 text-white/40">$</span> : null}
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
            <figcaption className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              {specimen.caption}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </Section>
  );
}

/** What is different afterwards, set side by side. */
export function ProductChanges({ product }: { product: Product }) {
  const changes = product.story?.changes;
  if (!changes?.items.length) return null;
  return (
    <Section>
      <SectionHead title={`Before and with ${product.name}`} />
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
              <span className="mb-2 block text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:hidden">
                Before
              </span>
              {item.before}
            </p>
            <p className="display text-[23px] leading-[1.32] text-ink">
              <span className="mb-2 block font-sans text-[13px] font-medium uppercase tracking-[0.09em] text-brand md:hidden">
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

/** What each person in the buying decision gets from it. */
export function ProductRoles({ product }: { product: Product }) {
  const roles = product.story?.roles;
  if (!roles?.length) return null;
  return (
    <Section>
      <SectionHead title="What each team gets" />
      <div className="mt-10">
        <CellGrid
          columns={roles.length % 3 === 0 ? 3 : 4}
          items={roles.map((r) => ({ title: r.role, body: r.body }))}
        />
      </div>
    </Section>
  );
}

/** The facts a security or procurement reviewer asks for. */
export function ProductTrust({ product }: { product: Product }) {
  const trust = product.story?.trust;
  if (!trust?.items.length) return null;
  return (
    <section className="border-t border-rule bg-tint">
      <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h2 className="display display-2">{trust.heading}</h2>
        <dl className="mt-12 border-t border-ink">
          {trust.items.map((item) => (
            <div
              key={item.label}
              className="grid gap-x-12 gap-y-1 border-b border-rule py-5 md:grid-cols-12"
            >
              <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:col-span-3 md:pt-1.5">
                {item.label}
              </dt>
              <dd className="text-[18px] leading-relaxed text-ink md:col-span-9">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Side-by-side choice between two products that overlap. */
export function ProductCompare({ product, products }: { product: Product; products: Product[] }) {
  const compare = product.story?.compare;
  if (!compare?.rows.length) return null;
  const other = products.find((p) => compare.heading.includes(p.name) && p.slug !== product.slug);
  return (
    <Section tone="white">
      <SectionHead title={compare.heading} />
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-t border-ink text-left">
          <thead>
            <tr className="border-b border-rule text-[13px] font-medium uppercase tracking-[0.09em]">
              <th scope="col" className="w-[22%] py-4 pr-6 font-medium text-muted" />
              <th scope="col" className="py-4 pr-6 font-medium text-brand">{product.name}</th>
              <th scope="col" className="py-4 font-medium text-muted">
                {other ? (
                  <Link href={`/products/${other.slug}`} className="underline-offset-4 hover:text-ink hover:underline">
                    {other.name}
                  </Link>
                ) : null}
              </th>
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.label} className="border-b border-rule align-top">
                <th scope="row" className="py-5 pr-6 text-[15px] font-medium text-ink">{row.label}</th>
                <td className="py-5 pr-6 text-[17px] leading-relaxed text-ink">{row.a}</td>
                <td className="py-5 text-[17px] leading-relaxed text-ink-soft">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/** Plain statements of where the product fits and where it does not. */
export function ProductScope({ product }: { product: Product }) {
  if (!product.scope?.length) return null;
  return (
    <Section>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <h2 className="display display-2 lg:col-span-4">Where {product.name} fits, and where it does not</h2>
        <ul className="border-t border-rule lg:col-span-7 lg:col-start-6">
          {product.scope.map((item) => (
            <li key={item} className="flex gap-4 border-b border-rule py-4 text-[17px] leading-relaxed text-ink">
              <span className="mt-[0.6em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
