import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getHomeContent, getPosts, getSettings } from "@/lib/content";
import { getIndustries, getProducts, getSolutions } from "@/lib/sitecontent";
import { Arrow, Button, Container, Section, SectionHead, TextLink } from "@/components/ui";
import { photoFor } from "@/lib/photos";
import { HOME_FAQS, PATH, PILLARS, PROOF, SHIFT } from "@/lib/story";
import { HeroBackdrop, CtaBanner, FaqSection, InsightCard } from "@/components/sections";
import { ProductMark } from "@/components/ProductLogo";
import type { Product } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Dataplexor | Production AI on data you can prove",
  description:
    "Dataplexor builds the data foundations, software and governed AI that enterprises run in production, so every number, answer and action can be traced.",
  path: "/",
  absoluteTitle: true,
});

function ProductChip({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex items-center gap-3 border-t border-rule py-3"
    >
      <ProductMark slug={product.slug} name={product.name} size="sm" />
      <span className="min-w-0">
        <span className="block text-[16px] font-medium text-ink group-hover:text-brand">
          {product.name}
        </span>
        <span className="block text-[14px] text-muted">{product.tag}</span>
      </span>
    </Link>
  );
}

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
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const pick = (slugs: string[]) =>
    slugs.map((s) => bySlug.get(s)).filter((p): p is Product => Boolean(p));

  return (
    <>
      {/* 1. The promise */}
      <section className="relative isolate bg-ink text-white">
        <HeroBackdrop photo={photo} />
        <Container className="flex flex-col justify-center py-20 lg:min-h-[640px] lg:py-28">
          <div className="max-w-[50rem]">
            <h1 className="display display-1">{home.hero.title}</h1>
            <p className="mt-8 max-w-[42rem] text-[19px] leading-[1.6] text-white/85 lg:text-[21px]">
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
        </Container>
      </section>

      {settings.announcement ? (
        <section className="border-b border-rule bg-white">
          <Container>
            <Link
              href={settings.announcementHref || "/insights"}
              className="group flex flex-wrap items-center gap-x-6 gap-y-1 py-5"
            >
              <span className="text-[14px] font-medium text-brand">In focus</span>
              <span className="flex-1 text-[16px] text-ink group-hover:text-brand">
                {settings.announcement}
              </span>
              <Arrow className="h-4 w-4 text-brand transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* 2. The shift */}
      <Section>
        <h2 className="display display-2 max-w-4xl">{SHIFT.heading}</h2>
        <div className="mt-10 grid border-t border-ink md:grid-cols-2">
          {[SHIFT.before, SHIFT.after].map((side, i) => (
            <div
              key={side.label}
              className={`py-8 md:py-10 ${i ? "border-t border-rule md:border-l md:border-t-0 md:pl-10" : "md:pr-10"}`}
            >
              <p className={`text-[15px] font-medium ${i ? "text-brand" : "text-muted"}`}>
                {side.label}
              </p>
              <p className={`mt-3 text-[20px] leading-[1.5] ${i ? "text-ink" : "text-ink-soft"}`}>
                {side.body}
              </p>
            </div>
          ))}
        </div>
        <p className="display display-3 mt-10 max-w-4xl border-t border-rule pt-10">{SHIFT.close}</p>
      </Section>

      {/* 3. What good looks like */}
      <Section tone="white">
        <SectionHead
          title="What good looks like"
          lead="Three properties of a data and AI estate that can be trusted with automation. Each is delivered by software you can run and work we can do with you."
        />
        <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <article key={pillar.title} className="flex flex-col border-t-2 border-ink pt-6">
              <p className="figures text-[14px] font-medium text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display display-3 mt-3">{pillar.title}</h3>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">{pillar.body}</p>
              <div className="mt-6">
                {pick(pillar.products).map((p) => (
                  <ProductChip key={p.slug} product={p} />
                ))}
              </div>
              {pillar.practice ? (
                <div className="mt-auto border-t border-rule pt-4">
                  <TextLink href={pillar.practice.href}>{pillar.practice.label} practice</TextLink>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      {/* 4. How we get you there */}
      <Section tone="ink">
        <SectionHead
          dark
          title="How we get you there"
          lead="Consulting removes the one-off obstacles: strategy, architecture, migration. Software removes the ones that come back every day. Both sit on one path."
        />
        <ol className="mt-10 grid border-l border-t border-white/18 md:grid-cols-2 xl:grid-cols-4">
          {PATH.map((stage) => (
            <li key={stage.step} className="flex flex-col border-b border-r border-white/18 p-7">
              <p className="text-[14px] font-medium text-[var(--color-brand-light)]">{stage.step}</p>
              <h3 className="display mt-3 text-[24px] leading-[1.2]">{stage.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/75">{stage.body}</p>
              <div className="mt-auto space-y-2 pt-6 text-[14.5px]">
                <Link href={stage.service.href} className="block text-white underline-offset-4 hover:underline">
                  {stage.service.label}
                </Link>
                {pick(stage.products).length ? (
                  <p className="text-white/60">
                    With{" "}
                    {pick(stage.products).map((p, i, all) => (
                      <span key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="text-white/85 underline-offset-4 hover:underline">
                          {p.name}
                        </Link>
                        {i < all.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Proof you can check */}
      <Section>
        <SectionHead
          title="Check our work before you talk to us"
          lead="We are a young firm, so we do not ask you to take our word for anything. Everything below can be read, run or priced before a first call."
        />
        <ul className="mt-10 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((item) => (
            <li key={item.title} className="flex flex-col border-b border-r border-rule p-7">
              <h3 className="text-[19px] font-medium tracking-[-0.012em]">{item.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{item.body}</p>
              <div className="mt-auto pt-6">
                <TextLink href={item.href}>{item.link}</TextLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Where we work */}
      <Section tone="white">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="display display-3 border-b border-rule pb-5">Industries</h2>
            <ul>
              {industries.map((i) => (
                <li key={i.slug} className="border-b border-rule">
                  <Link href={`/industries/${i.slug}`} className="group block py-4">
                    <span className="block text-[18px] font-medium tracking-[-0.01em] text-ink group-hover:text-brand">
                      {i.name}
                    </span>
                    <span className="mt-1 block text-[15px] text-ink-soft">{i.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display display-3 border-b border-rule pb-5">Practices</h2>
            <ul>
              {solutions.map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link href={`/solutions/${s.slug}`} className="group block py-4">
                    <span className="block text-[18px] font-medium tracking-[-0.01em] text-ink group-hover:text-brand">
                      {s.name}
                    </span>
                    <span className="mt-1 block text-[15px] text-ink-soft">{s.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 7. Point of view */}
      {posts.length ? (
        <Section>
          <SectionHead
            title="What we are seeing"
            action={<TextLink href="/insights">All insights</TextLink>}
          />
          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {posts.map((post) => (
              <InsightCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      ) : null}

      {/* 8. Objections */}
      <FaqSection faqs={HOME_FAQS} tone="white" />

      {/* 9. The ask */}
      <CtaBanner
        title="Show us where a wrong number would hurt most"
        body="Book a 30-minute review with a practitioner. You leave with a view of where trust breaks in your data and the first thing to fix."
        ctaLabel="Book a 30-minute review"
        secondary={{ label: "See the ways to start", href: "/services#engage" }}
      />
    </>
  );
}
