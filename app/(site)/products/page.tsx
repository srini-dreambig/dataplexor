import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getProducts } from "@/lib/sitecontent";
import { Button, Section, SectionHead } from "@/components/ui";
import { CellGrid, CtaBanner, PageHero, ProductGrid } from "@/components/sections";
import Link from "next/link";
import { ProductMark } from "@/components/ProductLogo";

export const metadata: Metadata = pageMeta({
  title: "Products",
  description:
    "Seven Dataplexor products for data quality, data contracts, agentic data engineering, metrics, conversational BI, streaming reliability and clinical protocols.",
  path: "/products",
});

const QUESTION: Record<string, string> = {
  plexusqual: "Can this table be relied on right now?",
  plexuspact: "Did the partner send what we agreed?",
  plexuscore: "Can an agent build this pipeline without risking production?",
  plexusiq: "Why do two reports give two numbers for the same thing?",
  semora: "Can our teams ask Databricks a question in plain language?",
  nimblis: "Is a stream failing without anyone noticing?",
  caro: "Does this trial protocol contradict itself?",
};

const PRINCIPLES = [
  {
    title: "Works with what you run",
    body: "Our products sit on top of the warehouses, streams and tools you already have. None of them asks you to move your data.",
  },
  {
    title: "A person decides",
    body: "Where a product proposes a change or a finding, a named person approves it. Automation is something you grant, step by step.",
  },
  {
    title: "A record you can show",
    body: "Verdicts, findings and changes are logged and signed, so what happened can be shown to an auditor or a regulator later.",
  },
];

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <PageHero
        path={"/products"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
        title="Software we build and support ourselves"
        lead="Each Dataplexor product began as a problem we kept meeting in client work. They are sold on their own, work with the stack you already run, and are supported by the people who built them."
        actions={
          <>
            <Button href="/company/contact">Request a demo</Button>
            <Button href="#all-products" variant="secondary">
              See all products
            </Button>
          </>
        }
      />

      <Section id="all-products">
        <div>
          <ProductGrid products={products} />
        </div>
      </Section>

      {/* Which product answers which question */}
      <Section tone="white">
        <SectionHead title="Which product answers which question" />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-t border-ink text-left">
            <thead>
              <tr className="border-b border-rule text-[13px] uppercase tracking-[0.09em] text-muted">
                <th scope="col" className="w-[42%] py-4 pr-6 font-medium">If you are asking</th>
                <th scope="col" className="py-4 font-medium">Look at</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug} className="border-b border-rule align-top">
                  <td className="display py-5 pr-6 text-[22px] leading-snug">
                    {QUESTION[p.slug] ?? p.headline}
                  </td>
                  <td className="py-5">
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-3 text-[18px] font-medium underline-offset-4 hover:text-brand hover:underline"
                    >
                      <ProductMark slug={p.slug} name={p.name} size="sm" />
                      {p.name}
                    </Link>
                    <span className="mt-1.5 block text-[15px] text-ink-soft">{p.tag}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="ink">
        <SectionHead
          dark
          title="Three things every product has in common"
        />
        <div className="mt-10">
          <CellGrid items={PRINCIPLES} columns={3} dark />
        </div>
      </Section>

      <CtaBanner
        title="See a product on data like yours"
        body="Tell us which product and what you would like to see. We will set up a walkthrough with someone who works on it."
        ctaLabel="Request a demo"
      />
    </>
  );
}
