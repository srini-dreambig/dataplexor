import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  Arrow,
  ArrowBox,
  Button,
  Container,
  Label,
  Section,
  SectionHead,
  formatDate,
} from "@/components/ui";
import type { Post } from "@/lib/content";
import { readingTime } from "@/lib/content";
import type { Product } from "@/lib/site";
import { getSections } from "@/lib/sitecontent";
import { photoFor, type Photo } from "@/lib/photos";
import { PART_COUNT, partFor } from "@/lib/story";
import { ProductMark } from "@/components/ProductLogo";
import { Motif } from "@/components/Motif";

/* ------------------------------------------------------------------ */
/* Page hero                                                          */
/* ------------------------------------------------------------------ */

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] ${
          dark ? "text-white/65" : "text-muted"
        }`}
      >
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-2.5">
            {i > 0 ? <span aria-hidden>/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className={`underline-offset-4 hover:underline ${
                  dark ? "hover:text-white" : "hover:text-ink"
                }`}
              >
                {item.name}
              </Link>
            ) : (
              <span className={dark ? "text-white" : "text-ink"} aria-current="page">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Full-bleed hero background: the page's image under a legibility scrim. */
export function HeroBackdrop({ photo }: { photo: Photo }) {
  return (
    <>
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover ${photo.render ? "" : "photo"}`}
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(12,14,20,0.9)_0%,rgba(12,14,20,0.74)_45%,rgba(12,14,20,0.5)_100%)]"
        aria-hidden
      />
    </>
  );
}

/**
 * Inner-page hero. Given the page's `path`, that page's image fills the
 * whole hero as its background, with the copy set in white over a scrim, and
 * the hero names the part of the story the page belongs to. `aside` is laid
 * out in a white strip directly beneath, so nothing sits on the image.
 * Without a `path` (legal pages) the hero is plain white.
 */
export function PageHero({
  path,
  crumbs,
  label,
  title,
  lead,
  actions,
  aside,
  compact = false,
}: {
  path?: string;
  crumbs?: Crumb[];
  label?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  compact?: boolean;
}) {
  const photo = path ? photoFor(path) : undefined;
  const part = path ? partFor(path) : undefined;
  const dark = Boolean(photo);
  return (
    <>
      <section className={dark ? "relative isolate bg-ink text-white" : "bg-white"}>
        {photo ? <HeroBackdrop photo={photo} /> : null}
        <Container
          className={
            compact
              ? "pb-16 pt-10 lg:pb-20"
              : dark
                ? "pb-20 pt-10 lg:min-h-[600px] lg:pb-28"
                : "pb-16 pt-10 lg:pb-20"
          }
        >
          {crumbs || part ? (
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              {crumbs ? <Breadcrumbs items={crumbs} dark={dark} /> : <span />}
              {part ? (
                <p
                  className={`figures text-[13px] uppercase tracking-[0.09em] ${
                    dark ? "text-white/65" : "text-muted"
                  }`}
                >
                  Part {String(part.n).padStart(2, "0")} of {String(PART_COUNT).padStart(2, "0")}
                  <span className="mx-2.5" aria-hidden>·</span>
                  <span className={dark ? "text-white" : "text-ink"}>{part.name}</span>
                </p>
              ) : null}
            </div>
          ) : null}
          <div className={`max-w-[52rem] ${crumbs ? "mt-14 lg:mt-20" : ""}`}>
            {label ? (
              typeof label === "string" ? (
                <Label rule={false} dark={dark}>
                  {label}
                </Label>
              ) : (
                label
              )
            ) : null}
            <h1 className={`display ${compact ? "display-2" : "display-1"} ${label ? "mt-7" : ""}`}>
              {title}
            </h1>
            {lead ? (
              <p
                className={`mt-7 max-w-[44rem] text-[19px] leading-[1.6] ${
                  dark ? "text-white/85" : "text-ink-soft"
                }`}
              >
                {lead}
              </p>
            ) : null}
            {actions ? <div className="mt-10 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
        </Container>
      </section>
      {aside ? (
        <section className="border-b border-rule bg-white">
          <Container>{aside}</Container>
        </section>
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Lists and grids                                                    */
/* ------------------------------------------------------------------ */

/**
 * Hairline grid of text cells. Cells share their rules, so the grid reads
 * as one ruled table rather than a row of floating cards.
 */
export function CellGrid({
  items,
  columns = 3,
  dark = false,
  numbered = false,
}: {
  items: { title: string; body: string; kicker?: string }[];
  columns?: 2 | 3 | 4;
  dark?: boolean;
  numbered?: boolean;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];
  const rule = dark ? "border-white/18" : "border-rule";
  return (
    <ul className={`grid border-l border-t ${rule} ${cols}`}>
      {items.map((item, i) => (
        <li key={item.title} className={`border-b border-r p-7 lg:p-8 ${rule}`}>
          {numbered || item.kicker ? (
            <p
              className={`figures text-[13px] font-medium uppercase tracking-[0.09em] ${
                dark ? "text-white/55" : "text-brand"
              }`}
            >
              {item.kicker ?? String(i + 1).padStart(2, "0")}
            </p>
          ) : null}
          <h3
            className={`text-[19px] font-medium leading-snug tracking-[-0.012em] ${
              numbered || item.kicker ? "mt-5" : ""
            }`}
          >
            {item.title}
          </h3>
          <p
            className={`mt-3 text-[15.5px] leading-relaxed ${
              dark ? "text-white/70" : "text-ink-soft"
            }`}
          >
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Full-width linked rows: index, serif title, description, arrow tile. */
export function LinkRows({
  items,
}: {
  items: { href: string; title: string; body?: string; meta?: string }[];
}) {
  return (
    <ul className="border-t border-rule">
      {items.map((item, i) => (
        <li key={item.href} className="border-b border-rule">
          <Link
            href={item.href}
            className="group grid items-center gap-x-8 gap-y-2 py-7 transition-colors hover:bg-tint md:grid-cols-12 lg:py-8"
          >
            <span className="figures text-[14px] text-muted md:col-span-1 md:pl-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="display display-3 md:col-span-4 group-hover:text-brand">
              {item.title}
            </span>
            <span className="text-[16px] leading-relaxed text-ink-soft md:col-span-5">
              {item.body}
            </span>
            <span className="flex items-center gap-5 md:col-span-2 md:justify-end md:pr-2">
              {item.meta ? (
                <span className="text-[13px] uppercase tracking-[0.09em] text-muted">
                  {item.meta}
                </span>
              ) : null}
              <ArrowBox />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Plain bulleted list with square markers. */
export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`border-t ${dark ? "border-white/18" : "border-rule"}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-4 border-b py-4 text-[16px] leading-relaxed ${
            dark ? "border-white/18 text-white/85" : "border-rule text-ink"
          }`}
        >
          <span
            className={`mt-[0.6em] h-1.5 w-1.5 flex-none ${dark ? "bg-white" : "bg-brand"}`}
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Products                                                           */
/* ------------------------------------------------------------------ */

export function StatusTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex h-6 items-center border px-2 text-[12px] font-medium uppercase tracking-[0.07em] ${
        dark ? "border-white/40 text-white" : "border-ink/25 text-ink-soft"
      }`}
    >
      {children}
    </span>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.slug} className="border-b border-r border-rule">
          <Link
            href={`/products/${product.slug}`}
            className="group flex h-full flex-col p-7 transition-colors hover:bg-tint lg:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                {product.tag}
              </p>
              {product.status ? <StatusTag>{product.status}</StatusTag> : null}
            </div>
            <div className="mt-9 flex items-center gap-4">
              <ProductMark slug={product.slug} name={product.name} />
              <h3 className="display text-[32px] leading-none">{product.name}</h3>
            </div>
            <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{product.summary}</p>
            <div className="mt-auto flex items-center justify-between pt-9">
              <span className="text-[15px] font-medium text-ink group-hover:text-brand">
                View product
              </span>
              <ArrowBox />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Insights                                                           */
/* ------------------------------------------------------------------ */

export function PostMeta({ post, dark = false }: { post: Post; dark?: boolean }) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] uppercase tracking-[0.09em] ${
        dark ? "text-white/60" : "text-muted"
      }`}
    >
      <span className={dark ? "text-white" : "text-brand"}>{post.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.date} className="figures">
        {formatDate(post.date, "short")}
      </time>
      <span aria-hidden>·</span>
      <span>{readingTime(post.body)} min read</span>
    </p>
  );
}

/** Compact article entry, used in lists and "keep reading" rows. */
export function InsightCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="group flex h-full flex-col border-t border-ink pt-6"
    >
      <PostMeta post={post} />
      <h3 className="display mt-5 text-[26px] leading-[1.18] group-hover:text-brand">
        {post.title}
      </h3>
      <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">{post.excerpt}</p>
      <span className="mt-auto flex items-center gap-2.5 pt-7 text-[15px] font-medium text-ink group-hover:text-brand">
        Read the article
        <Arrow className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                */
/* ------------------------------------------------------------------ */

export function FaqSection({
  faqs,
  title = "Questions we are asked",
  tone = "paper",
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  tone?: "paper" | "white" | "sand";
}) {
  if (!faqs?.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <Section tone={tone}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label rule={false}>FAQ</Label>
          <h2 className="display display-2 mt-6">{title}</h2>
        </div>
        <div className="border-t border-ink lg:col-span-7 lg:col-start-6">
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-b border-rule">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-[19px] font-medium leading-snug tracking-[-0.012em] hover:text-brand">
                {faq.q}
                <span
                  className="relative mt-1 h-5 w-5 flex-none text-brand"
                  aria-hidden
                >
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-5 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-5 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-150 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-[16px] leading-relaxed text-ink-soft">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Engagement                                                         */
/* ------------------------------------------------------------------ */

/** The three fixed-scope ways clients usually begin working with us. */
export async function EngageOptions({ tone = "white" }: { tone?: "white" | "paper" | "sand" }) {
  const { entryOffers } = await getSections();
  if (!entryOffers?.length) return null;
  return (
    <Section tone={tone} id="engage">
      <SectionHead
        label="Ways to start"
        title="Three fixed-scope ways to begin"
        lead="Each is small enough to approve without a procurement marathon, and each ends with something you keep whether or not we work together again."
      />
      <ul className="mt-14 grid border-l border-t border-rule lg:grid-cols-3">
        {entryOffers.map((offer) => (
          <li key={offer.name} className="flex flex-col border-b border-r border-rule p-7 lg:p-9">
            <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
              {offer.duration}
            </p>
            <h3 className="display display-3 mt-6">{offer.name}</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{offer.body}</p>
            <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.09em] text-muted">
              You receive
            </p>
            <ul className="mt-3 border-t border-rule">
              {offer.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex gap-3.5 border-b border-rule py-3 text-[15px] leading-relaxed text-ink"
                >
                  <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Button href="/company/contact" variant="secondary" size="sm">
                {offer.cta}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** How an engagement runs, phase by phase. */
export async function DeliveryTimeline({
  title = "How an engagement runs",
}: {
  title?: string;
}) {
  const { deliveryPhases } = await getSections();
  if (!deliveryPhases?.length) return null;
  return (
    <Section tone="ink">
      <SectionHead
        dark
        label="Delivery"
        title={title}
        lead="Working software in your environment from the first sprint, measured against a baseline agreed at the start."
      />
      <ol className="mt-14 grid border-l border-t border-white/18 sm:grid-cols-2 lg:grid-cols-4">
        {deliveryPhases.map((phase) => (
          <li key={phase.title} className="border-b border-r border-white/18 p-7 lg:p-8">
            <p className="figures text-[13px] font-medium uppercase tracking-[0.09em] text-white/55">
              {phase.phase}
            </p>
            <h3 className="display display-3 mt-6">{phase.title}</h3>
            <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">{phase.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Technologies as a ruled, wrapping list. */
export function TechList({ technologies }: { technologies: string[] }) {
  if (!technologies?.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map((t) => (
        <li
          key={t}
          className="border border-rule bg-white px-3.5 py-2 text-[15px] text-ink"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                             */
/* ------------------------------------------------------------------ */

export function CtaBanner({
  title = "Tell us what you are trying to build",
  body = "A practitioner reads every message and replies within one business day.",
  ctaLabel = "Contact us",
  ctaHref = "/company/contact",
  secondary,
}: {
  title?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <Motif
        name="handover"
        tone="brand"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto opacity-70 xl:block"
      />
      <Container className="relative grid gap-x-12 gap-y-10 py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-6">
          <Label dark rule={false}>
            Get in touch
          </Label>
          <h2 className="display display-2 mt-6">{title}</h2>
        </div>
        <div className="lg:col-span-4 lg:col-start-7 lg:pt-10 xl:col-span-3">
          <p className="text-[18px] leading-relaxed text-white/85">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={ctaHref} variant="inverse">
              {ctaLabel}
            </Button>
            {secondary ? (
              <Button href={secondary.href} variant="outline-inverse">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
