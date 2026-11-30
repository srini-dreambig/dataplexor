import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getIndustries, getIndustry, getSolutions } from "@/lib/sitecontent";
import { CtaBanner, FaqSection, PageHero } from "@/components/sections";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Section, TextLink } from "@/components/ui";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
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

export default async function IndustryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();
  const [settings, industries, solutions] = await Promise.all([
    getSettings(),
    getIndustries(),
    getSolutions(),
  ]);
  const related = solutions.filter((s) => industry.solutions?.includes(s.slug));
  const others = industries.filter((i) => i.slug !== industry.slug);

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
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: industry.name },
        ]}
        title={industry.headline}
        lead={industry.intro}
        actions={
          <>
            <Button href="/company/contact">Contact us</Button>
            <Button href="#use-cases" variant="secondary">
              See use cases
            </Button>
          </>
        }
      />

      {/* Use cases: the one list of what we do in this sector */}
      <Section id="use-cases">
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
          <h2 className="display display-2 lg:col-span-6">{industry.statement}</h2>
          <p className="text-[18px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
            {industry.heroTagline}
          </p>
        </div>
        <div className="mt-12 border-t border-ink">
          {industry.useCases.map((uc) => (
            <article
              key={uc.title}
              className="grid gap-x-12 gap-y-3 border-b border-rule py-8 lg:grid-cols-12"
            >
              <h3 className="display display-3 lg:col-span-4">{uc.title}</h3>
              <div className="lg:col-span-8">
                <p className="text-[18px] leading-relaxed text-ink">{uc.body}</p>
                {uc.whyNow ? (
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
                    <span className="font-medium text-ink">Why now: </span>
                    {uc.whyNow}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Related solutions */}
      {related.length ? (
        <Section tone="white">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-5">
            <h2 className="display display-3">The practices behind this work</h2>
            <TextLink href="/services#engage">Three fixed-scope ways to begin</TextLink>
          </div>
          <ul className="grid lg:grid-cols-3 lg:gap-x-12">
            {related.map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link href={`/solutions/${s.slug}`} className="group flex h-full items-start justify-between gap-5 py-6">
                  <span>
                    <span className="block text-[19px] tracking-[-0.012em] text-ink group-hover:text-brand">
                      {s.name}
                    </span>
                    <span className="mt-1.5 block text-[15.5px] leading-relaxed text-ink-soft">
                      {s.intro}
                    </span>
                  </span>
                  <ArrowBox size="sm" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <FaqSection faqs={industry.faqs} />

      {/* Other industries */}
      <Section>
        <h2 className="display display-3 border-b border-rule pb-5">Other industries</h2>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-5 lg:gap-x-8">
          {others.map((i) => (
            <li key={i.slug} className="border-b border-rule">
              <Link
                href={`/industries/${i.slug}`}
                className="group flex h-full items-center justify-between gap-4 py-5 text-[17px] tracking-[-0.012em] text-ink hover:text-brand"
              >
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner title={`Talk to us about ${industry.name.replace(/ & /g, " & ")}`} />
    </>
  );
}
