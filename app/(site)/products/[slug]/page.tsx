import type { Metadata } from "next";
import { photoFor } from "@/lib/photos";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getProduct } from "@/lib/sitecontent";
import { Button } from "@/components/ui";
import { CtaBanner, FaqSection, PageHero } from "@/components/sections";
import { JsonLd, breadcrumbList, pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import {
  OtherProducts,
  ProductCapabilities,
  ProductCompare,
  ProductFacts,
  ProductHow,
  ProductIdea,
  ProductProblems,
  ProductRoles,
  ProductScenario,
  ProductScope,
  ProductStart,
  ProductTrust,
} from "@/components/product";
import { ProductLockup } from "@/components/ProductLogo";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return pageMeta({ title: `${product.name}: ${product.tag}`, description: product.summary, path: `/products/${product.slug}`, image: photoFor(`/products/${product.slug}`).src });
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
    url: `${settings.siteUrl}/products/${product.slug}`,
    image: `${settings.siteUrl}${photoFor(`/products/${product.slug}`).src}`,
    provider: { "@id": `${settings.siteUrl.replace(/\/$/, "")}/#organization`, "@type": "Organization", name: "Dataplexor" },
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
      <PageHero
        path={`/products/${product.slug}`}
        crumbs={crumbs}
        label={<ProductLockup slug={product.slug} name={product.name} size="md" dark />}
        title={product.headline}
        lead={product.summary}
        actions={
          <>
            <Button href="/company/contact">Request a walkthrough</Button>
            <Button href="#how" variant="secondary">
              See how it works
            </Button>
          </>
        }
        aside={<ProductFacts product={product} />}
      />

      <ProductProblems product={product} />
      <ProductScenario product={product} />
      <ProductIdea product={product} />
      <ProductHow product={product} />
      <ProductCapabilities product={product} />
      <ProductRoles product={product} />
      <ProductCompare product={product} products={products} />
      <ProductTrust product={product} />
      <ProductScope product={product} />
      <ProductStart product={product} />

      <FaqSection faqs={product.faqs} tone="white" />

      <OtherProducts products={products} current={product.slug} />

      <CtaBanner
        title={`See ${product.name} on a scenario like yours`}
        body="Tell us the system and the problem. A person who works on the product walks you through it on a case that looks like yours."
        ctaLabel="Request a walkthrough"
      />
    </>
  );
}
