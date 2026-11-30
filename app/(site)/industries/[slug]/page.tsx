import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getIndustries, getIndustry, getSolutions } from "@/lib/sitecontent";
import { CellGrid, CtaBanner, FaqSection, PageHero } from "@/components/sections";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Label, Section, SectionHead } from "@/components/ui";
import { StoryNext } from "@/components/story";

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
        label={industry.name}
        title={industry.headline}
        lead={industry.intro}
        actions={
          <>
            <Button href="/company/contact">Talk to our team</Button>
            <Button href="#use-cases" variant="secondary">
              See use cases
            </Button>
          </>
        }
      />

      {/* Point of view + focus areas */}
      <Section>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label rule={false}>Our view</Label>
            <h2 className="display display-2 mt-6">{industry.statement}</h2>
          </div>
          <p className="text-[18px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-12">
            {industry.heroTagline}
          </p>
        </div>
        <div className="mt-16">
          <CellGrid
            items={industry.challenges}
            columns={industry.challenges.length % 3 === 0 ? 3 : 4}
            numbered
          />
        </div>
      </Section>

      {/* Use cases */}
      <Section tone="white" id="use-cases">
        <SectionHead
          label="Use cases"
          title="Where we are asked to help"
          lead="The work clients in this sector bring to us most often, and why it has become pressing."
        />
        <div className="mt-12 border-t border-ink">
          {industry.useCases.map((uc, i) => (
            <article
              key={uc.title}
              className="grid gap-x-12 gap-y-4 border-b border-rule py-9 lg:grid-cols-12"
            >
              <p className="figures text-[14px] text-muted lg:col-span-1 lg:pt-2">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display display-3 lg:col-span-4">{uc.title}</h3>
              <div className="lg:col-span-7">
                <p className="text-[17px] leading-relaxed text-ink">{uc.body}</p>
                {uc.whyNow ? (
                  <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
                    <span className="mr-3 text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                      Why now
                    </span>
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
        <Section tone="sand">
          <Label>Solutions we bring to {industry.name}</Label>
          <ul className="grid lg:grid-cols-3 lg:gap-x-12">
            {related.map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link href={`/solutions/${s.slug}`} className="group flex h-full items-start justify-between gap-5 py-7">
                  <span>
                    <span className="display display-3 block group-hover:text-brand">{s.name}</span>
                    <span className="mt-3 block text-[15.5px] leading-relaxed text-ink-soft">
                      {s.statement}
                    </span>
                  </span>
                  <ArrowBox size="sm" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <FaqSection faqs={industry.faqs} title={`Questions from ${industry.name}`} />

      {/* Other industries */}
      <Section tone="sand">
        <Label>Other industries</Label>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
          {others.map((i) => (
            <li key={i.slug} className="border-b border-rule">
              <Link href={`/industries/${i.slug}`} className="group flex items-center justify-between gap-5 py-5">
                <span className="text-[19px] tracking-[-0.012em] text-ink group-hover:text-brand">
                  {i.name}
                </span>
                <ArrowBox size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <StoryNext path={`/industries/${industry.slug}`} />

      <CtaBanner
        title={`Talk to us about ${industry.name}`}
        body="You will hear from someone who has worked in the sector, not a sales queue."
      />
    </>
  );
}
