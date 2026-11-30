import type { Metadata } from "next";
import { getProducts } from "@/lib/sitecontent";
import { Button, Label, Section, SectionHead } from "@/components/ui";
import { CellGrid, CtaBanner, PageHero, ProductGrid, StatusTag } from "@/components/sections";
import Link from "next/link";
import { ProductMark } from "@/components/ProductLogo";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Software from Dataplexor for data quality, data contracts, data engineering, decision intelligence, streaming reliability and clinical protocol consistency.",
  alternates: { canonical: "/products" },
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
  {
    title: "Honest about scope",
    body: "Each product page says what the product does today and, where it matters, what it does not do.",
  },
];

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <PageHero
        path={"/products"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Products" }]}
        label="Products"
        title="Software we build and stand behind"
        lead="Each Dataplexor product began as a problem we kept meeting in client work. They are sold on their own, work with the stack you already run, and are supported by the people who built them."
        actions={
          <>
            <Button href="/company/contact">Request a demo</Button>
            <Button href="#catalogue" variant="secondary">
              See the catalogue
            </Button>
          </>
        }
      />

      <Section id="catalogue">
        <Label>Catalogue</Label>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </Section>

      {/* Comparison table */}
      <Section tone="white">
        <SectionHead
          label="At a glance"
          title="Which product answers which question"
        />
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-t border-ink text-left">
            <thead>
              <tr className="border-b border-rule text-[13px] uppercase tracking-[0.09em] text-muted">
                <th scope="col" className="w-[22%] py-4 pr-6 font-medium">Product</th>
                <th scope="col" className="w-[24%] py-4 pr-6 font-medium">Area</th>
                <th scope="col" className="py-4 pr-6 font-medium">What it does</th>
                <th scope="col" className="w-[14%] py-4 font-medium">Stage</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug} className="border-b border-rule align-top">
                  <th scope="row" className="py-5 pr-6 font-normal">
                    <Link
                      href={`/products/${p.slug}`}
                      className="display inline-flex items-center gap-3.5 text-[24px] leading-tight underline-offset-4 hover:text-brand hover:underline"
                    >
                      <ProductMark slug={p.slug} name={p.name} size="sm" />
                      {p.name}
                    </Link>
                  </th>
                  <td className="py-5 pr-6 text-[16px] text-ink">{p.tag}</td>
                  <td className="py-5 pr-6 text-[16px] leading-relaxed text-ink-soft">
                    {p.headline}
                  </td>
                  <td className="py-5">
                    {p.status ? <StatusTag>{p.status}</StatusTag> : <span className="text-muted">—</span>}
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
          label="How we build"
          title="Four things every product has in common"
        />
        <div className="mt-14">
          <CellGrid items={PRINCIPLES} columns={4} dark numbered />
        </div>
      </Section>

      <StoryNext path={"/products"} />

      <CtaBanner
        title="See a product on data like yours"
        body="Tell us which product and what you would like to see. We will set up a walkthrough with someone who works on it."
        ctaLabel="Request a demo"
      />
    </>
  );
}
