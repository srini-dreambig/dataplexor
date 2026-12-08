import Link from "next/link";
import { ArrowBox, Container, Section, SectionHead } from "@/components/ui";
import type { Product } from "@/lib/site";
import { ProductMark, PRODUCT_MARKS } from "@/components/ProductLogo";

const MARK_ON_DARK = {
  "--mark-a": "#ffffff",
  "--mark-b": "var(--color-brand-light)",
} as React.CSSProperties;

/** A short strip of buying facts under the hero. */
export function ProductFacts({ product }: { product: Product }) {
  const wanted = ["Deployment", "Pricing", "Network", "Models and keys", "Where it runs", "Role", "Deployment and access"];
  const items = (product.story?.trust?.items ?? [])
    .filter((i) => wanted.includes(i.label) && !/walkthrough/i.test(i.body) && i.body.length < 160)
    .slice(0, 3);
  if (!items.length) return null;
  return (
    <dl className="grid divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
      {items.map((item) => (
        <div key={item.label} className="py-5 md:px-6 md:first:pl-0">
          <dt className="text-[14px] font-medium text-muted">{item.label}</dt>
          <dd className="mt-1.5 text-[16px] leading-snug text-ink">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 1. What is at stake: the failure modes, in the buyer's vocabulary. */
export function ProductProblems({ product }: { product: Product }) {
  const problems = product.story?.problems;
  if (!problems) return null;
  return (
    <Section>
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <h2 className="display display-2 lg:col-span-7">{problems.heading}</h2>
        <p className="text-[18px] leading-relaxed text-ink lg:col-span-5 lg:pt-2">{problems.intro}</p>
      </div>
      <ul className="mt-10 grid border-l border-t border-rule md:grid-cols-3">
        {problems.items.map((item) => (
          <li key={item.title} className="border-b border-r border-rule p-7">
            <h3 className="text-[19px] font-medium tracking-[-0.012em]">{item.title}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{item.body}</p>
          </li>
        ))}
      </ul>
      {product.story?.whyNow ? (
        <div className="mt-10 max-w-3xl border-l-2 border-brand pl-6">
          <p className="text-[14px] font-medium text-brand">Why now</p>
          <p className="mt-2 text-[17px] leading-relaxed text-ink">{product.story.whyNow}</p>
        </div>
      ) : null}
    </Section>
  );
}

/** 2. One worked scenario, moment by moment. */
export function ProductScenario({ product }: { product: Product }) {
  const scenario = product.story?.scenario;
  if (!scenario) return null;
  return (
    <section className="border-t border-rule bg-tint">
      <Container className="py-14 lg:py-20">
        <h2 className="display display-2 max-w-4xl">{scenario.heading}</h2>
        <p className="mt-4 text-[15px] text-ink-soft">{scenario.label}</p>
        <ol className="mt-10 border-t border-ink">
          {scenario.moments.map((m) => (
            <li key={m.when} className="grid gap-x-12 gap-y-2 border-b border-rule py-6 md:grid-cols-12">
              <p className="display text-[22px] leading-tight text-brand md:col-span-4 lg:col-span-3">{m.when}</p>
              <p className="text-[18px] leading-relaxed text-ink md:col-span-8">{m.what}</p>
            </li>
          ))}
        </ol>
        {scenario.close ? <p className="display display-3 mt-10 max-w-3xl">{scenario.close}</p> : null}
      </Container>
    </section>
  );
}

/** 3. The idea, and the three things it gets you. */
export function ProductIdea({ product }: { product: Product }) {
  const story = product.story;
  if (!story?.idea) return null;
  const art = PRODUCT_MARKS[product.slug];
  return (
    <section className="on-dark bg-ink text-white">
      <Container className="py-14 lg:py-20">
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="display display-1">{story.idea.heading}</h2>
            <p className="mt-6 max-w-[42rem] text-[19px] leading-[1.6] text-white/80">{story.idea.body}</p>
          </div>
          {art ? (
            <div className="hidden lg:col-span-3 lg:col-start-10 lg:block">
              <svg
                viewBox="0 0 48 48"
                className="mx-auto h-auto w-full max-w-[220px]"
                style={MARK_ON_DARK}
                aria-hidden
                dangerouslySetInnerHTML={{ __html: art }}
              />
            </div>
          ) : null}
        </div>
        {story.pillars?.length ? (
          <ul className="mt-12 grid border-l border-t border-white/18 md:grid-cols-3">
            {story.pillars.map((p) => (
              <li key={p.title} className="border-b border-r border-white/18 p-7">
                <h3 className="text-[19px] font-medium tracking-[-0.012em]">{p.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">{p.body}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}

type Specimen = NonNullable<NonNullable<Product["story"]>["specimen"]>;

/** Splits "label    value" rows into their two parts. */
function splitRow(text: string) {
  const m = text.match(/^(\S[^\s]*(?: \S+)?)\s{2,}(.+)$/);
  return m ? { label: m[1], value: m[2] } : { label: "", value: text };
}

/**
 * A light, illustrated reading of the specimen: the request at the top, each
 * step on a connected path, and the result picked out in a card.
 */
function SpecimenFlow({ product, specimen }: { product: Product; specimen: Specimen }) {
  return (
    <div className="relative overflow-hidden border border-rule bg-mist">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: "radial-gradient(var(--color-line) 1.2px, transparent 1.2px)",
          backgroundSize: "18px 18px",
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 text-brand opacity-[0.12]"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="100" cy="100" r="40" strokeWidth="10" />
        <circle cx="100" cy="100" r="70" strokeWidth="2" />
        <circle cx="100" cy="100" r="95" strokeWidth="1" strokeDasharray="3 6" />
      </svg>
      <div className="relative flex items-center gap-3 border-b border-line bg-white/70 px-6 py-4">
        <ProductMark slug={product.slug} name={product.name} size="sm" />
        <p className="text-[14.5px] font-medium leading-snug text-ink">{specimen.title}</p>
      </div>
      <ol className="relative px-6 py-7">
        <span aria-hidden className="absolute bottom-10 left-[35px] top-10 w-px bg-brand/25" />
        {specimen.lines.map((line, i) => {
          const { label, value } = splitRow(line.text);
          const failed = /:\s*failed$/i.test(value);
          const shown = failed ? value.replace(/:\s*failed$/i, "") : value;
          const node =
            line.t === "cmd" ? (
              <span className="relative z-10 mt-1 flex h-6 w-6 items-center justify-center bg-brand text-white">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            ) : line.t === "out" ? (
              <span className="relative z-10 mt-3.5 flex h-6 w-6 items-center justify-center border-2 border-brand bg-white">
                <span className="h-2 w-2 bg-brand" />
              </span>
            ) : (
              <span className="relative z-10 mt-1.5 flex h-6 w-6 items-center justify-center">
                <span className="h-2.5 w-2.5 rounded-full border border-brand/50 bg-white" />
              </span>
            );
          let body: React.ReactNode;
          if (line.t === "cmd") {
            const parts = value.split(/\s*\|\s*/);
            body =
              parts.length > 1 ? (
                <div className="flex flex-wrap gap-2.5">
                  {parts.map((part, k) => (
                    <span
                      key={part}
                      className={`inline-flex h-10 items-center px-4 text-[14.5px] font-medium ${
                        k === 0 ? "bg-brand text-white" : "border border-rule bg-white text-ink"
                      }`}
                    >
                      {part}
                    </span>
                  ))}
                </div>
              ) : (
                <p
                  className={`border border-line bg-white px-4 py-3 text-ink shadow-[0_1px_2px_rgba(12,14,20,0.04)] ${
                    value.endsWith("?") ? "text-[16.5px] font-medium leading-snug" : "break-words font-mono text-[14px] text-brand-dark"
                  }`}
                >
                  {value.endsWith("?") ? `“${value}”` : value}
                </p>
              );
          } else if (line.t === "out") {
            body = (
              <div className="border border-line border-l-2 border-l-brand bg-white px-4 py-3 shadow-[0_1px_2px_rgba(12,14,20,0.04)]">
                {label ? <p className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-brand">{label}</p> : null}
                <p className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15.5px] font-medium leading-snug text-ink ${label ? "mt-1" : ""}`}>
                  {shown}
                  {failed ? (
                    <span className="inline-flex items-center bg-[#fdecea] px-2 py-0.5 text-[12.5px] font-medium text-[#b42318]">Failed</span>
                  ) : null}
                </p>
              </div>
            );
          } else {
            body = label ? (
              <p className="text-[15px] leading-snug">
                <span className="mr-2 text-[12.5px] font-medium uppercase tracking-[0.08em] text-muted">{label}</span>
                <span className="text-ink-soft">{value}</span>
              </p>
            ) : (
              <p className="text-[15px] leading-relaxed text-ink-soft">{value}</p>
            );
          }
          return (
            <li key={i} className="grid grid-cols-[1.5rem_1fr] gap-x-4 py-2">
              {node}
              <div className="min-w-0">{body}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** 4. How it works, beside a sample of what the product itself says. */
export function ProductHow({ product }: { product: Product }) {
  const steps = product.story?.steps;
  const specimen = product.story?.specimen;
  if (!steps?.items.length && !specimen) return null;
  return (
    <Section id="how" className="scroll-mt-24">
      <h2 className="display display-2">{steps?.heading ?? "How it works"}</h2>
      <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-12">
        {steps?.items.length ? (
          <ol className={`border-t border-ink ${specimen ? "lg:col-span-6" : "lg:col-span-12"}`}>
            {steps.items.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-3 border-b border-rule py-5">
                <span className="figures pt-0.5 text-[14px] font-medium text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[18px] font-medium tracking-[-0.012em]">{step.title}</span>
                  <span className="mt-1.5 block text-[16px] leading-relaxed text-ink-soft">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
        ) : null}
        {specimen ? (
          <figure className={`lg:sticky lg:top-32 lg:self-start ${steps?.items.length ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-8"}`}>
            <SpecimenFlow product={product} specimen={specimen} />
            <figcaption className="mt-4 text-[15px] leading-relaxed text-ink-soft">{specimen.caption}</figcaption>
          </figure>
        ) : null}
      </div>
    </Section>
  );
}

/** 5. Capabilities, grouped under the claim each group proves. */
export function ProductCapabilities({ product }: { product: Product }) {
  const groups = product.story?.capabilityGroups;
  if (!groups?.length) return null;
  return (
    <Section tone="white">
      <SectionHead title={`What ${product.name} does`} />
      <div className="mt-10 space-y-10">
        {groups.map((g) => (
          <div key={g.heading} className="grid gap-x-12 gap-y-4 border-t border-ink pt-6 lg:grid-cols-12">
            <h3 className="display display-3 lg:col-span-4">{g.heading}</h3>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {g.items.map((it) => (
                <div key={it.title}>
                  <dt className="text-[17px] font-medium tracking-[-0.01em]">{it.title}</dt>
                  <dd className="mt-1.5 text-[15.5px] leading-relaxed text-ink-soft">{it.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** 6. What each member of the buying committee gets. */
export function ProductRoles({ product }: { product: Product }) {
  const roles = product.story?.roles;
  if (!roles?.length) return null;
  return (
    <Section>
      <SectionHead title="What each team gets" />
      <ul className={`mt-10 grid border-l border-t border-rule sm:grid-cols-2 ${roles.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {roles.map((r) => (
          <li key={r.role} className="border-b border-r border-rule p-7">
            <h3 className="text-[18px] font-medium tracking-[-0.012em]">{r.role}</h3>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{r.body}</p>
          </li>
        ))}
      </ul>
    </Section>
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
            <tr className="border-b border-rule text-[14px] font-medium">
              <th scope="col" className="w-[22%] py-4 pr-6" />
              <th scope="col" className="py-4 pr-6 text-brand">{product.name}</th>
              <th scope="col" className="py-4 text-muted">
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

/** 7. The facts a security or procurement reviewer asks for. */
export function ProductTrust({ product }: { product: Product }) {
  const trust = product.story?.trust;
  const stack = product.story?.stack;
  if (!trust?.items.length && !stack?.groups.length) return null;
  return (
    <section id="facts" className="scroll-mt-24 border-t border-rule bg-tint">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          {trust?.items.length ? (
            <div className={stack?.groups.length ? "lg:col-span-7" : "lg:col-span-12"}>
              <h2 className="display display-2">{trust.heading}</h2>
              <dl className="mt-8 border-t border-ink">
                {trust.items.map((item) => (
                  <div key={item.label} className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="text-[15px] font-medium text-muted">{item.label}</dt>
                    <dd className="text-[16.5px] leading-relaxed text-ink">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {stack?.groups.length ? (
            <div className={trust?.items.length ? "lg:col-span-4 lg:col-start-9" : "lg:col-span-12"}>
              <h2 className="display display-3">{stack.heading}</h2>
              <dl className="mt-8 border-t border-ink">
                {stack.groups.map((g) => (
                  <div key={g.label} className="border-b border-rule py-4">
                    <dt className="text-[15px] font-medium text-muted">{g.label}</dt>
                    <dd className="mt-1 text-[16px] leading-relaxed text-ink">{g.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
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

/** 8. How to begin. */
export function ProductStart({ product }: { product: Product }) {
  const start = product.story?.start;
  if (!start) return null;
  return (
    <Section id="start" className="scroll-mt-24">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display display-2">{start.heading}</h2>
          <p className="mt-5 text-[18px] leading-relaxed text-ink-soft">{start.body}</p>
        </div>
        <ol className="border-t border-ink lg:col-span-6 lg:col-start-7">
          {start.steps.map((s, i) => (
            <li key={s} className="grid grid-cols-[2.75rem_1fr] gap-x-3 border-b border-rule py-5">
              <span className="figures pt-0.5 text-[14px] font-medium text-brand">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[17px] leading-relaxed text-ink">{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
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
            <Link href={`/products/${p.slug}`} className="group flex items-center justify-between gap-5 py-5">
              <span className="flex items-center gap-4">
                <ProductMark slug={p.slug} name={p.name} size="sm" />
                <span>
                  <span className="block text-[18px] tracking-[-0.012em] text-ink group-hover:text-brand">{p.name}</span>
                  <span className="mt-0.5 block text-[14.5px] text-muted">{p.tag}</span>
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
