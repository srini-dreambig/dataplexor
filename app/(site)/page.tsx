import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getHomeContent, getPosts, getSettings } from "@/lib/content";
import { getIndustries, getProducts, getSolutions } from "@/lib/sitecontent";
import {
  Arrow,
  ArrowBox,
  Button,
  Container,
  Label,
  Section,
  SectionHead,
  TextLink,
} from "@/components/ui";
import { StoryNext } from "@/components/story";
import { Motif, MOTIF_ORDER } from "@/components/Motif";
import { photoFor } from "@/lib/photos";
import { PART_COUNT, STORY_STEPS } from "@/lib/story";
import { CellGrid, CtaBanner, InsightCard, LinkRows, ProductGrid } from "@/components/sections";

export const metadata: Metadata = {
  title: { absolute: "Dataplexor — Data & Analytics, AI and Agentic AI" },
  description:
    "Dataplexor builds the data platforms, AI systems and software products that enterprises run in production, and advises on how to get there.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [home, settings, allPosts, solutions, products, industries] = await Promise.all([
    getHomeContent(),
    getSettings(),
    getPosts(),
    getSolutions(),
    getProducts(),
    getIndustries(),
  ]);
  const posts = allPosts.slice(0, 3);
  const photo = photoFor("/");

  const glance = [
    { label: "Solutions", count: solutions.length, href: `/solutions/${solutions[0]?.slug ?? ""}` },
    { label: "Products", count: products.length, href: "/products" },
    { label: "Industries", count: industries.length, href: "/industries" },
    { label: "Insights", count: allPosts.length, href: "/insights" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate bg-ink text-white">
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="photo -z-20 object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,14,20,0.92)_0%,rgba(12,14,20,0.78)_45%,rgba(12,14,20,0.45)_100%)]"
          aria-hidden
        />
        <Container className="pb-14 pt-16 lg:pb-20 lg:pt-28">
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="figures text-[13px] uppercase tracking-[0.09em] text-white/65">
                Part 01 of {String(PART_COUNT).padStart(2, "0")}
                <span className="mx-2.5" aria-hidden>·</span>
                <span className="text-white">The gap</span>
              </p>
              <h1 className="display display-1 mt-7">{home.hero.title}</h1>
              <p className="mt-8 max-w-[44rem] text-[19px] leading-[1.6] text-white/80 lg:text-[21px]">
                {home.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={home.hero.primaryCta.href}>{home.hero.primaryCta.label}</Button>
                {home.hero.secondaryCta?.label ? (
                  <Button href={home.hero.secondaryCta.href} variant="inverse">
                    {home.hero.secondaryCta.label}
                  </Button>
                ) : null}
              </div>
            </div>

            {/* At a glance */}
            <div className="text-ink lg:col-span-4 lg:self-end">
              <div className="bg-paper">
                <p className="border-b border-rule px-6 py-4 text-[13px] font-medium uppercase tracking-[0.09em] text-ink">
                  At a glance
                </p>
                <ul>
                  {glance.map((row) => (
                    <li key={row.label} className="border-b border-rule last:border-b-0">
                      <Link
                        href={row.href}
                        className="group flex items-center justify-between gap-4 px-6 py-4"
                      >
                        <span className="flex items-baseline gap-5">
                          <span className="display figures w-12 text-[34px] leading-none text-brand">
                            {String(row.count).padStart(2, "0")}
                          </span>
                          <span className="text-[18px] tracking-[-0.01em] text-ink">
                            {row.label}
                          </span>
                        </span>
                        <ArrowBox size="sm" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* In focus strip */}
      {settings.announcement ? (
        <section className="border-b border-rule bg-sand">
          <Container>
            <Link
              href={settings.announcementHref || "/insights"}
              className="group flex flex-wrap items-center gap-x-8 gap-y-2 py-6"
            >
              <span className="flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.09em] text-ink">
                <span className="h-2 w-2 bg-brand" aria-hidden />
                In focus
              </span>
              <span className="flex-1 text-[17px] text-ink group-hover:text-brand">
                {settings.announcement}
              </span>
              <Arrow className="h-4 w-4 text-brand transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* The story */}
      <Section tone="white">
        <SectionHead
          label="The story"
          title="From data you can trust to decisions you can defend"
          lead="Most enterprises have plenty of data and few decisions they would defend in front of an auditor. Closing that gap takes five steps, in this order. The rest of this site follows them."
        />
        <ol className="mt-14 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-5">
          {STORY_STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col border-b border-r border-rule">
              <Motif name={MOTIF_ORDER[i]} className="aspect-[5/3] w-full sm:aspect-square" />
              <div className="flex flex-1 flex-col p-6">
                <p className="figures text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="display mt-4 text-[24px] leading-[1.15]">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-6">
                  {step.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 hover:text-brand hover:decoration-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Solutions */}
      <Section>
        <SectionHead
          label="Part 02 · The work"
          title="Five practices, one accountable team"
          lead="The five steps are carried out by five practices, from the data foundation to the applications and agents built on top of it. Each is led by someone who still does the work."
        />
        <div className="mt-14">
          <LinkRows
            items={solutions.map((s) => ({
              href: `/solutions/${s.slug}`,
              title: s.name,
              body: s.intro,
            }))}
          />
        </div>
      </Section>

      {/* Products */}
      <Section tone="sand">
        <SectionHead
          label="Part 03 · The tools"
          title="Software we build and stand behind"
          lead="Where the same problem kept turning up in client work, we built a product for it. Each is sold on its own and works with the stack you already run."
          action={<TextLink href="/products">All products</TextLink>}
        />
        <div className="mt-14 bg-paper">
          <ProductGrid products={products} />
        </div>
      </Section>

      {/* Why Dataplexor */}
      <Section tone="ink">
        <SectionHead
          dark
          label="Part 07 · The people"
          title={home.advantage.title}
          lead={home.advantage.intro}
        />
        <div className="mt-14">
          <CellGrid items={home.advantage.items} columns={4} dark numbered />
        </div>
        {home.stats.length ? (
          <dl className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {home.stats.map((stat) => (
              <div key={stat.label} className="border-t border-white/30 pt-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="display figures block text-[52px] leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-4 block text-[15px] leading-relaxed text-white/65">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Section>

      {/* Industries */}
      <Section>
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label rule={false}>Part 04 · The setting</Label>
            <h2 className="display display-2 mt-6">Sectors we know from the inside</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink-soft">
              The regulators, the data and the constraints differ in each. We work
              where our people have spent their careers.
            </p>
            <div className="mt-8">
              <TextLink href="/industries">All industries</TextLink>
            </div>
          </div>
          <ul className="grid content-start border-t border-rule sm:grid-cols-2 sm:gap-x-10 lg:col-span-7 lg:col-start-6">
            {industries.map((industry) => (
              <li key={industry.slug} className="border-b border-rule">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex items-center justify-between gap-5 py-5"
                >
                  <span className="text-[19px] leading-snug tracking-[-0.012em] text-ink group-hover:text-brand">
                    {industry.name}
                  </span>
                  <ArrowBox size="sm" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Insights */}
      {posts.length ? (
        <Section tone="white">
          <SectionHead
            label="Part 06 · The thinking"
            title="Research and field notes"
            action={<TextLink href="/insights">All insights</TextLink>}
          />
          <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {posts.map((post) => (
              <InsightCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      ) : null}

      <StoryNext path="/" />

      <CtaBanner secondary={{ label: "Ways to start", href: "/services#engage" }} />
    </>
  );
}
