import type { Product } from "@/lib/site";
import { getProducts } from "@/lib/sitecontent";
import { Button, Label, Section, SectionHead } from "@/components/ui";
import {
  CellGrid,
  CtaBanner,
  FaqSection,
  PageHero,
  type Crumb,
} from "@/components/sections";
import { OtherProducts, ProductFacts } from "@/components/product";
import { ProductLockup } from "@/components/ProductLogo";
import { StoryNext } from "@/components/story";

/** Long-form product page, rendered when a product carries a `page`. */
export async function ProductRichPage({
  product,
  crumbs,
}: {
  product: Product;
  crumbs: Crumb[];
}) {
  const page = product.page!;
  const products = await getProducts();

  return (
    <>
      <PageHero
        path={`/products/${product.slug}`}
        crumbs={crumbs}
        label={<ProductLockup slug={product.slug} name={product.name} size="md" dark />}
        title={page.hero.title}
        lead={page.hero.subtitle}
        actions={
          <>
            <Button href={page.hero.primaryCta.href}>{page.hero.primaryCta.label}</Button>
            <Button href={page.hero.secondaryCta.href} variant="secondary">
              {page.hero.secondaryCta.label}
            </Button>
          </>
        }
        aside={
          <>
            <ProductFacts product={product} />
            {page.hero.microcopy ? (
              <p className="border-t border-rule py-4 text-[15px] leading-relaxed text-ink-soft">
                {page.hero.microcopy}
              </p>
            ) : null}
          </>
        }
      />

      {/* Problem */}
      <Section>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label rule={false}>The problem</Label>
            <h2 className="display display-2 mt-6">{page.problem.heading}</h2>
          </div>
          <div className="space-y-5 text-[18px] leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7 lg:pt-12">
            {page.problem.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="ink" id="how-it-works">
        <SectionHead dark label="How it works" title={page.how.heading} lead={page.how.intro} />
        <div className="mt-14">
          <CellGrid
            dark
            columns={3}
            items={page.how.steps.map((s) => ({ kicker: s.step, title: s.title, body: s.body }))}
          />
        </div>
        {page.how.closing ? (
          <p className="display display-3 mt-12 max-w-3xl text-white/90">{page.how.closing}</p>
        ) : null}
      </Section>

      {/* Capabilities */}
      <Section tone="white">
        <SectionHead label="Capabilities" title={page.capabilities.heading} />
        <div className="mt-14">
          <CellGrid items={product.capabilities} columns={product.capabilities.length % 3 === 0 ? 3 : 4} />
        </div>
      </Section>

      {/* Differentiators */}
      <Section>
        <Label>What sets it apart</Label>
        <div>
          {page.differentiators.map((d) => (
            <div
              key={d.heading}
              className="grid gap-x-12 gap-y-5 border-b border-rule py-12 lg:grid-cols-12 lg:py-16"
            >
              <div className="lg:col-span-5">
                <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                  {d.eyebrow}
                </p>
                <h3 className="display display-2 mt-5">{d.heading}</h3>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-[17px] leading-relaxed text-ink-soft">{d.body}</p>
                {d.callout ? (
                  <p className="mt-7 border-l-2 border-brand pl-5 text-[17px] font-medium text-ink">
                    {d.callout}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Integrations */}
      <Section tone="sand">
        <SectionHead
          label="Integrations"
          title={page.integrations.heading}
          lead={page.integrations.intro}
        />
        <dl className="mt-12 border-t border-ink">
          {page.integrations.groups.map((g) => (
            <div key={g.label} className="grid gap-x-12 gap-y-1 border-b border-rule py-5 md:grid-cols-12">
              <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:col-span-4 md:pt-1">
                {g.label}
              </dt>
              <dd className="text-[18px] text-ink md:col-span-8">{g.items}</dd>
            </div>
          ))}
        </dl>
        {page.integrations.footnote ? (
          <p className="mt-6 text-[15px] text-ink-soft">{page.integrations.footnote}</p>
        ) : null}
      </Section>

      {/* Security */}
      <Section tone="white">
        <SectionHead label="Security" title={page.security.heading} lead={page.security.intro} />
        <dl className="mt-12 border-t border-ink">
          {page.security.items.map((item) => (
            <div key={item.label} className="grid gap-x-12 gap-y-1 border-b border-rule py-5 md:grid-cols-12">
              <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted md:col-span-4 md:pt-1">
                {item.label}
              </dt>
              <dd className="text-[18px] text-ink md:col-span-8">{item.body}</dd>
            </div>
          ))}
        </dl>
        {page.security.closing ? (
          <p className="mt-8 max-w-3xl text-[17px] leading-relaxed text-ink-soft">
            {page.security.closing}
          </p>
        ) : null}
      </Section>

      {/* Audiences */}
      <Section>
        <SectionHead label="Who it is for" title={page.audiences.heading} />
        <div className="mt-14">
          <CellGrid
            columns={page.audiences.items.length % 3 === 0 ? 3 : 4}
            items={page.audiences.items.map((a) => ({ title: a.role, body: a.body }))}
          />
        </div>
      </Section>

      {/* Pilot */}
      <Section tone="sand">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label rule={false}>Pilot</Label>
            <h2 className="display display-2 mt-6">{page.pilot.heading}</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p className="text-[18px] leading-relaxed text-ink-soft">{page.pilot.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={page.pilot.primaryCta.href}>{page.pilot.primaryCta.label}</Button>
              <Button href={page.pilot.secondaryCta.href} variant="secondary">
                {page.pilot.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <FaqSection faqs={product.faqs} title={`Questions about ${product.name}`} tone="white" />

      <OtherProducts products={products} current={product.slug} />

      <StoryNext path={`/products/${product.slug}`} />

      <CtaBanner
        title={page.finalCta.heading}
        body={page.finalCta.subhead}
        ctaLabel={page.finalCta.primaryCta.label}
        ctaHref={page.finalCta.primaryCta.href}
        secondary={page.finalCta.secondaryCta}
      />
    </>
  );
}
