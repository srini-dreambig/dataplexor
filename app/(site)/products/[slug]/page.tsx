import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getProduct } from "@/lib/sitecontent";
import { Button, Label, Section, SectionHead } from "@/components/ui";
import {
  CellGrid,
  CheckList,
  CtaBanner,
  FaqSection,
  PageHero,
} from "@/components/sections";
import { ProductRichPage } from "@/components/ProductRichPage";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import {
  OtherProducts,
  ProductAudiences,
  ProductChanges,
  ProductFacts,
  ProductProblemAndIdea,
  ProductSteps,
} from "@/components/product";
import { ProductLockup } from "@/components/ProductLogo";
import { StoryNext } from "@/components/story";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.tag}`,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: `${product.name} | Dataplexor`, description: product.summary },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    description: product.summary,
    provider: { "@type": "Organization", name: "Dataplexor" },
  };
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: product.name },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbList(settings.siteUrl, [
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      {product.page ? (
        <ProductRichPage product={product} crumbs={crumbs} />
      ) : (
        <>
          <PageHero
            path={`/products/${product.slug}`}
            crumbs={crumbs}
            label={<ProductLockup slug={product.slug} name={product.name} size="md" dark />}
            title={product.headline}
            lead={product.summary}
            actions={
              <>
                <Button href="/company/contact">Request a demo</Button>
                <Button href="/products" variant="secondary">
                  All products
                </Button>
              </>
            }
            aside={<ProductFacts product={product} />}
          />

          {product.story ? (
            <ProductProblemAndIdea product={product} />
          ) : (
            <Section>
              <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Label rule={false}>Overview</Label>
                </div>
                <p className="display display-3 lg:col-span-8">{product.description}</p>
              </div>
            </Section>
          )}

          <ProductSteps product={product} />

          {product.capabilities.length ? (
            <Section tone="white">
              <SectionHead label="Capabilities" title={`What ${product.name} does`} />
              <div className="mt-14">
                <CellGrid
                  items={product.capabilities}
                  columns={product.capabilities.length % 3 === 0 ? 3 : 4}
                />
              </div>
            </Section>
          ) : null}

          <ProductChanges product={product} />

          {product.stats?.length ? (
            <Section tone="ink">
              <Label dark>In figures</Label>
              <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-3">
                {product.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="display figures block text-[60px] leading-none">
                        {stat.value}
                      </span>
                      <span className="mt-4 block max-w-xs text-[16px] leading-relaxed text-white/70">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
          ) : null}

          {product.scope?.length ? (
            <Section>
              <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <Label rule={false}>Scope</Label>
                  <h2 className="display display-2 mt-6">What to expect today</h2>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <CheckList items={product.scope} />
                </div>
              </div>
            </Section>
          ) : null}

          <ProductAudiences product={product} />

          <FaqSection faqs={product.faqs} title={`Questions about ${product.name}`} tone="white" />

          <OtherProducts products={products} current={product.slug} />

          <StoryNext path={`/products/${product.slug}`} />

          <CtaBanner
            title={`See ${product.name} working`}
            body="Ask for a walkthrough on scenarios that look like yours, with someone who works on the product."
            ctaLabel="Request a demo"
          />
        </>
      )}
    </>
  );
}
