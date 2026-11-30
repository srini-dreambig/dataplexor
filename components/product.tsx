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
          <Label rule={false}>What is at stake</Label>
          <h2 className="display display-2 mt-6">{stakes.heading}</h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
          <div className="space-y-5 text-[18px] leading-relaxed text-ink-soft">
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
      <div className="mx-auto w-full max-w-[1360px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Label rule={false}>{scenario.label}</Label>
        <h2 className="display display-2 mt-6 max-w-4xl">{scenario.heading}</h2>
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
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-x-12 gap-y-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
        <div className="lg:col-span-7">
          <Label rule={false} dark>
            The idea
          </Label>
          <h2 className="display display-1 mt-6">{idea.heading}</h2>
          <p className="mt-8 max-w-[40rem] text-[19px] leading-[1.6] text-white/80">{idea.body}</p>
        </div>
        {art ? (
          <div className="lg:col-span-4 lg:col-start-9">
            <svg
              viewBox="0 0 48 48"
              className="mx-auto h-auto w-full max-w-[300px]"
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
      <Label>How it works</Label>
      <div className="mt-10 grid gap-x-12 gap-y-14 lg:grid-cols-12">
        {steps?.items.length ? (
          <div className={specimen ? "lg:col-span-6" : "lg:col-span-12"}>
            <h2 className="display display-2">{steps.heading}</h2>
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
          <figure className={steps?.items.length ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-8"}>
            <div className="bg-ink text-white">
              <p className="border-b border-white/15 px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.09em] text-white/60">
                {specimen.title}
              </p>
              <div className="space-y-4 px-6 py-7 font-mono text-[15px] leading-relaxed">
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

/** What each person in the buying decision gets from it. */
export function ProductRoles({ product }: { product: Product }) {
  const roles = product.story?.roles;
  if (!roles?.length) return null;
  return (
    <Section>
      <SectionHead label="Who it is for" title="What each person in the room gets" />
      <div className="mt-14">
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
      <div className="mx-auto w-full max-w-[1360px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Label rule={false}>The practicalities</Label>
        <h2 className="display display-2 mt-6">{trust.heading}</h2>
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
