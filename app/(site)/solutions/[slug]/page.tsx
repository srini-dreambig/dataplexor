import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSolutions, getSolution, getProduct } from "@/lib/sitecontent";
import { CellGrid, CtaBanner, FaqSection, PageHero, TechList } from "@/components/sections";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Section, SectionHead, TextLink } from "@/components/ui";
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
        title={solution.headline}
        lead={solution.intro}
        actions={
          <>
            <Button href="/company/contact">Contact us</Button>
            <Button href="#deliver" variant="secondary">
              What we deliver
            </Button>
          </>
        }
      />

      {/* The problem, and the three things we hold to */}
      <Section>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 className="display display-2 lg:col-span-5">{solution.statement}</h2>
          <dl className="border-t border-ink lg:col-span-6 lg:col-start-7">
            {solution.pillars.map((pillar) => (
              <div key={pillar.title} className="border-b border-rule py-6">
                <dt className="text-[19px] font-medium tracking-[-0.012em]">{pillar.title}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-ink-soft">{pillar.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* What we deliver */}
      <Section tone="white" id="deliver">
        <SectionHead title={solution.capabilitiesTitle} lead={solution.capabilitiesIntro} />
        <div className="mt-10">
          <CellGrid
            items={solution.capabilities}
            columns={solution.capabilities.length % 3 === 0 ? 3 : 4}
          />
        </div>
        {solution.technologies?.length ? (
          <div className="mt-8 max-w-4xl">
            <TechList technologies={solution.technologies} />
          </div>
        ) : null}
      </Section>

      {/* A product we use in this work */}
      {product ? (
        <Section>
          <div className="grid items-end gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[15px] text-muted">A product we use in this work</p>
              <h2 className="mt-4">
                <ProductLockup slug={product.slug} name={product.name} size="lg" />
              </h2>
              <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink-soft">
                {product.summary}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button href={`/products/${product.slug}`}>Explore {product.name}</Button>
            </div>
          </div>
        </Section>
      ) : null}

      {/* How to start */}
      <Section>
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="display display-2">How an engagement runs</h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink-soft">
              Most work with us begins with a short, fixed-fee piece of work, and moves to a
              first production release with your engineers alongside ours. The Services page sets
              out the timeline and the three ways to begin.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <TextLink href="/services#engage">See how we work and the ways to start</TextLink>
          </div>
        </div>
      </Section>

      <FaqSection faqs={solution.faqs} tone="white" />

      {/* Other solutions */}
      <Section>
        <h2 className="display display-3 border-b border-rule pb-5">Other solutions</h2>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12">
          {others.map((s) => (
            <li key={s.slug} className="border-b border-rule">
              <Link href={`/solutions/${s.slug}`} className="group flex items-center justify-between gap-5 py-5">
                <span>
                  <span className="block text-[19px] tracking-[-0.012em] text-ink group-hover:text-brand">
                    {s.name}
                  </span>
                  <span className="mt-1 block text-[15px] text-muted">{s.statement}</span>
                </span>
                <ArrowBox size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner title={`Talk to us about ${solution.name.replace(" & ", " & ")}`} />
    </>
  );
}
