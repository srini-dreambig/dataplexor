import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSolutions, getSolution, getProduct } from "@/lib/sitecontent";
import {
  CellGrid,
  CtaBanner,
  DeliveryTimeline,
  EngageOptions,
  FaqSection,
  PageHero,
  StatusTag,
  TechList,
} from "@/components/sections";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Label, Section, SectionHead } from "@/components/ui";
import { StoryNext } from "@/components/story";
import { ProductLockup } from "@/components/ProductLogo";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = await getSolution(slug);
  if (!solution) return {};
  return {
    title: `${solution.name} Solutions`,
    description: solution.intro,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: { title: `${solution.name} | Dataplexor`, description: solution.intro },
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const solution = await getSolution(slug);
  if (!solution) notFound();
  const [product, settings, solutions] = await Promise.all([
    solution.relatedProduct ? getProduct(solution.relatedProduct) : undefined,
    getSettings(),
    getSolutions(),
  ]);
  const others = solutions.filter((s) => s.slug !== solution.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbList(settings.siteUrl, [
          { name: "Home", path: "/" },
          { name: "Solutions", path: `/solutions/${solutions[0].slug}` },
          { name: solution.name, path: `/solutions/${solution.slug}` },
        ])}
      />
      <PageHero
        path={`/solutions/${solution.slug}`}
        crumbs={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: solution.name }]}
        label={solution.name}
        title={solution.headline}
        lead={solution.intro}
        actions={
          <>
            <Button href="/company/contact">Talk to our team</Button>
            <Button href="#capabilities" variant="secondary">
              What we deliver
            </Button>
          </>
        }
      />

      {/* Point of view */}
      <Section>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label rule={false}>Our view</Label>
            <h2 className="display display-2 mt-6">{solution.statement}</h2>
          </div>
          <p className="text-[18px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-12">
            {solution.heroTagline}
          </p>
        </div>
        <div className="mt-16">
          <CellGrid items={solution.pillars} columns={3} numbered />
        </div>
      </Section>

      {/* Capabilities */}
      <Section tone="white" id="capabilities">
        <SectionHead
          label="Capabilities"
          title={solution.capabilitiesTitle}
          lead={solution.capabilitiesIntro}
        />
        <div className="mt-14">
          <CellGrid
            items={solution.capabilities}
            columns={solution.capabilities.length % 3 === 0 ? 3 : 4}
          />
        </div>
        {solution.technologies?.length ? (
          <div className="mt-14 grid gap-x-12 gap-y-5 lg:grid-cols-12">
            <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted lg:col-span-3 lg:pt-2.5">
              Technologies we work with
            </p>
            <div className="lg:col-span-9">
              <TechList technologies={solution.technologies} />
            </div>
          </div>
        ) : null}
      </Section>

      <DeliveryTimeline title={`${solution.name}: how an engagement runs`} />

      {/* Related product */}
      {product ? (
        <Section tone="sand">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Label rule={false}>Related product</Label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <h2>
                  <ProductLockup slug={product.slug} name={product.name} size="lg" />
                </h2>
                {product.status ? <StatusTag>{product.status}</StatusTag> : null}
              </div>
              <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink-soft">
                {product.summary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-12">
              <Button href={`/products/${product.slug}`}>Explore {product.name}</Button>
            </div>
          </div>
        </Section>
      ) : null}

      <EngageOptions tone="paper" />

      <FaqSection faqs={solution.faqs} title={`Questions about ${solution.name}`} tone="white" />

      {/* Other solutions */}
      <Section tone="sand">
        <Label>Other solutions</Label>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12">
          {others.map((s) => (
            <li key={s.slug} className="border-b border-rule">
              <Link href={`/solutions/${s.slug}`} className="group flex items-center justify-between gap-5 py-5">
                <span className="text-[19px] tracking-[-0.012em] text-ink group-hover:text-brand">
                  {s.name}
                </span>
                <ArrowBox size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <StoryNext path={`/solutions/${solution.slug}`} />

      <CtaBanner
        title={`Talk to us about ${solution.name}`}
        body="Tell us where you are today and where you need to be. You will hear from someone who does this work."
      />
    </>
  );
}
