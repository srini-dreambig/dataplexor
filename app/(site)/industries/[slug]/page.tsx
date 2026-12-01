import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getIndustries, getIndustry, getProducts, getSolutions } from "@/lib/sitecontent";
import { CtaBanner, FaqSection, PageHero } from "@/components/sections";
import { ScenarioBlock, ShiftBlock } from "@/components/story-blocks";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Section, SectionHead, TextLink } from "@/components/ui";
import { ProductMark } from "@/components/ProductLogo";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) return {};
  return {
    title: `${industry.name} — Data & AI`,
    description: industry.intro,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { title: `${industry.name} | Dataplexor`, description: industry.intro },
  };
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();
  const [settings, industries, solutions, products] = await Promise.all([
    getSettings(),
    getIndustries(),
    getSolutions(),
    getProducts(),
  ]);
  const others = industries.filter((i) => i.slug !== industry.slug);
  const practices = solutions.filter((s) => industry.solutions?.includes(s.slug));
  const productHelp = (industry.help ?? [])
    .filter((h) => h.kind === "product")
    .map((h) => ({ ...h, product: products.find((p) => p.slug === h.slug) }))
    .filter((h) => h.product);

  return (
    <>
      <JsonLd
        data={breadcrumbList(settings.siteUrl, [
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ])}
      />
      <PageHero
        path={`/industries/${industry.slug}`}
        crumbs={[{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }, { name: industry.name }]}
        title={industry.headline}
        lead={industry.intro}
        actions={
          <>
            <Button href="/company/contact">Book a 30-minute review</Button>
            <Button href="#use-cases" variant="secondary">
              See the work
            </Button>
          </>
        }
      />

      <ShiftBlock heading={industry.shift.heading} body={industry.shift.body} evidence={industry.evidence} />

      {/* Sub-segments */}
      {industry.segments?.length ? (
        <Section tone="white">
          <SectionHead title="Who we work with" />
          <ul className={`mt-10 grid border-l border-t border-rule ${industry.segments.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {industry.segments.map((s) => (
              <li key={s.name} className="border-b border-r border-rule p-7">
                <h3 className="text-[19px] font-medium tracking-[-0.012em]">{s.name}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Use cases */}
      <Section id="use-cases" className="scroll-mt-24">
        <SectionHead title="Where we are asked to help" />
        <div className="mt-10 border-t border-ink">
          {industry.useCases.map((uc) => (
            <article key={uc.title} className="grid gap-x-12 gap-y-3 border-b border-rule py-7 lg:grid-cols-12">
              <h3 className="display display-3 lg:col-span-4">{uc.title}</h3>
              <div className="lg:col-span-8">
                <p className="text-[18px] leading-relaxed text-ink">{uc.body}</p>
                {uc.whyNow ? (
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                    <span className="font-medium text-ink">Why now: </span>
                    {uc.whyNow}
                  </p>
                ) : null}
                {uc.standards ? (
                  <p className="mt-2 text-[14.5px] text-muted">
                    <span className="font-medium">Touches: </span>
                    {uc.standards}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Products for this sector */}
      {productHelp.length ? (
        <Section tone="white">
          <SectionHead title={`Software for ${industry.name.split(" & ")[0].toLowerCase()} teams`} />
          <ul className="mt-10 grid border-l border-t border-rule md:grid-cols-2">
            {productHelp.map((h) => (
              <li key={h.slug} className="border-b border-r border-rule">
                <Link href={`/products/${h.slug}`} className="group flex h-full flex-col p-7 hover:bg-tint">
                  <span className="flex items-center gap-3.5">
                    <ProductMark slug={h.slug} name={h.product!.name} size="sm" />
                    <span className="display text-[24px] leading-none">{h.product!.name}</span>
                    <span className="text-[14px] text-muted">{h.product!.tag}</span>
                  </span>
                  <span className="mt-4 text-[16px] leading-relaxed text-ink-soft">{h.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Regulation */}
      {industry.regulation?.length ? (
        <Section>
          <SectionHead title="Rules that shape the work" />
          <dl className="mt-10 border-t border-ink">
            {industry.regulation.map((r) => (
              <div key={r.name} className="grid gap-x-12 gap-y-1 border-b border-rule py-5 md:grid-cols-12">
                <dt className="md:col-span-4">
                  <span className="block text-[18px] font-medium">{r.name}</span>
                  <span className="mt-0.5 block text-[14.5px] text-muted">{r.jurisdiction}</span>
                </dt>
                <dd className="text-[16.5px] leading-relaxed text-ink md:col-span-8">{r.body}</dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      <ScenarioBlock scenario={industry.scenario} />

      {/* Practices */}
      {practices.length ? (
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-5">
            <h2 className="display display-3">The practices behind this work</h2>
            <TextLink href="/services#engage">Three fixed-scope ways to begin</TextLink>
          </div>
          <ul className="grid lg:grid-cols-3 lg:gap-x-12">
            {practices.map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link href={`/solutions/${s.slug}`} className="group flex h-full items-start justify-between gap-5 py-6">
                  <span>
                    <span className="block text-[18px] tracking-[-0.012em] text-ink group-hover:text-brand">{s.name}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-ink-soft">{s.headline}</span>
                  </span>
                  <ArrowBox size="sm" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <FaqSection faqs={industry.faqs} tone="white" />

      <Section>
        <h2 className="display display-3 border-b border-rule pb-5">Other industries</h2>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-5 lg:gap-x-8">
          {others.map((i) => (
            <li key={i.slug} className="border-b border-rule">
              <Link href={`/industries/${i.slug}`} className="block py-5 text-[17px] tracking-[-0.012em] text-ink hover:text-brand">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={`Talk to us about ${industry.name.replace(/ & /g, " & ")}`}
        body="Tell us the decision or the report that worries you. A practitioner who knows the sector replies within one business day."
        ctaLabel="Book a 30-minute review"
      />
    </>
  );
}
