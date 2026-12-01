import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProducts, getSolution, getSolutions } from "@/lib/sitecontent";
import { CtaBanner, FaqSection, PageHero, TechList } from "@/components/sections";
import { ScenarioBlock, ShiftBlock } from "@/components/story-blocks";
import { JsonLd, breadcrumbList } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { ArrowBox, Button, Section, SectionHead, TextLink } from "@/components/ui";
import { ProductMark } from "@/components/ProductLogo";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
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

export default async function SolutionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const solution = await getSolution(slug);
  if (!solution) notFound();
  const [settings, solutions, products] = await Promise.all([getSettings(), getSolutions(), getProducts()]);
  const others = solutions.filter((s) => s.slug !== solution.slug);
  const used = products.filter((p) => solution.products?.includes(p.slug));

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
            <Button href="/company/contact">Book a 30-minute review</Button>
            <Button href="#offers" variant="secondary">
              What we do
            </Button>
          </>
        }
      />

      {/* The shift */}
      <ShiftBlock heading={solution.shift.heading} body={solution.shift.body} evidence={solution.evidence} />

      {/* What good looks like */}
      <Section tone="ink">
        <SectionHead dark title="What good looks like" />
        <ul className="mt-10 grid border-l border-t border-white/18 md:grid-cols-3">
          {solution.outcomes.map((o) => (
            <li key={o.title} className="border-b border-r border-white/18 p-7">
              <h3 className="text-[19px] font-medium tracking-[-0.012em]">{o.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">{o.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* What we do */}
      <Section tone="white" id="offers" className="scroll-mt-24">
        <SectionHead title="What we do" />
        <div className="mt-10 space-y-10">
          {solution.offers.map((offer) => (
            <article key={offer.title} className="grid gap-x-12 gap-y-4 border-t border-ink pt-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="display display-3">{offer.title}</h3>
                <p className="mt-3 text-[16.5px] leading-relaxed text-ink-soft">{offer.body}</p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-[14px] font-medium text-muted">Questions this helps you answer</p>
                <ul className="mt-3">
                  {offer.questions.map((q) => (
                    <li key={q} className="flex gap-3.5 border-b border-rule py-3 text-[16.5px] leading-relaxed text-ink">
                      <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        {solution.technologies?.length ? (
          <div className="mt-10 max-w-4xl">
            <TechList technologies={solution.technologies} />
          </div>
        ) : null}
      </Section>

      {/* Products used in this work */}
      {used.length ? (
        <Section>
          <SectionHead title="Software we bring to this work" lead={solution.productNote} />
          <ul className="mt-10 grid border-l border-t border-rule md:grid-cols-3">
            {used.map((p) => (
              <li key={p.slug} className="border-b border-r border-rule">
                <Link href={`/products/${p.slug}`} className="group flex h-full flex-col p-7 hover:bg-tint">
                  <span className="flex items-center gap-3.5">
                    <ProductMark slug={p.slug} name={p.name} size="sm" />
                    <span className="display text-[24px] leading-none">{p.name}</span>
                  </span>
                  <span className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">{p.description}</span>
                  <span className="mt-auto pt-5 text-[15px] font-medium text-ink group-hover:text-brand">View product</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* An example */}
      <ScenarioBlock scenario={solution.scenario} />

      {/* How to start */}
      <Section>
        <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="display display-2">How to start</h2>
            <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-ink-soft">{solution.start}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <TextLink href="/services#engage">See the three ways to start</TextLink>
          </div>
        </div>
      </Section>

      <FaqSection faqs={solution.faqs} tone="white" />

      <Section>
        <h2 className="display display-3 border-b border-rule pb-5">Other practices</h2>
        <ul className="grid sm:grid-cols-2 sm:gap-x-12">
          {others.map((s) => (
            <li key={s.slug} className="border-b border-rule">
              <Link href={`/solutions/${s.slug}`} className="group flex items-center justify-between gap-5 py-5">
                <span>
                  <span className="block text-[18px] tracking-[-0.012em] text-ink group-hover:text-brand">{s.name}</span>
                  <span className="mt-1 block text-[15px] text-muted">{s.headline}</span>
                </span>
                <ArrowBox size="sm" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={`Talk to the people who lead ${solution.name.replace(" & ", " & ")}`}
        body="A practitioner reads every message and replies within one business day."
        ctaLabel="Book a 30-minute review"
      />
    </>
  );
}
