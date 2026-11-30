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

  const glance = [
    { label: "Solutions", count: solutions.length, href: `/solutions/${solutions[0]?.slug ?? ""}` },
    { label: "Products", count: products.length, href: "/products" },
    { label: "Industries", count: industries.length, href: "/industries" },
    { label: "Insights", count: allPosts.length, href: "/insights" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="border-b border-rule bg-sand">
        <Container className="pb-0 pt-14 lg:pt-24">
          <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {home.hero.eyebrow ? <Label rule={false}>{home.hero.eyebrow}</Label> : null}
              <h1 className="display display-1 mt-7">{home.hero.title}</h1>
              <p className="mt-8 max-w-[44rem] text-[19px] leading-[1.6] text-ink-soft lg:text-[21px]">
                {home.hero.subtitle}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={home.hero.primaryCta.href}>{home.hero.primaryCta.label}</Button>
                {home.hero.secondaryCta?.label ? (
                  <Button href={home.hero.secondaryCta.href} variant="secondary">
                    {home.hero.secondaryCta.label}
                  </Button>
                ) : null}
              </div>
            </div>

            {/* At a glance */}
            <div className="lg:col-span-4 lg:pt-2">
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

          {/* In focus strip */}
          {settings.announcement ? (
            <Link
              href={settings.announcementHref || "/insights"}
              className="group mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-rule py-6 lg:mt-24"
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
          ) : (
            <div className="mt-16 lg:mt-24" />
          )}
        </Container>
      </section>

      {/* Solutions */}
      <Section>
        <SectionHead
          label="What we do"
          title="Five practices, one accountable team"
          lead="From the data foundation to the applications and agents built on top of it. Each practice is led by someone who still does the work."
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
          label="Products"
          title="Software we build and stand behind"
          lead="Each product began as a problem we kept meeting in client work. They are sold on their own and work with the stack you already run."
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
          label="Why Dataplexor"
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
            <Label rule={false}>Industries</Label>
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
            label="Insights"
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

      <CtaBanner secondary={{ label: "Ways to start", href: "/services#engage" }} />
    </>
  );
}
