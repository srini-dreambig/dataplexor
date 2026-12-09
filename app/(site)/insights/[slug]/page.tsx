import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts, getSettings } from "@/lib/content";
import { Markdown, headings } from "@/lib/markdown";
import { Container, Section } from "@/components/ui";
import { JsonLd, breadcrumbList, pageMeta } from "@/lib/seo";
import { photoFor } from "@/lib/photos";
import { Breadcrumbs, CtaBanner, InsightCard, PostMeta } from "@/components/sections";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/insights/${post.slug}`, image: post.cover || photoFor(`/insights/${post.slug}`).src, article: { publishedTime: post.date, authors: [post.author] } });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const settings = await getSettings();
  const toc = headings(post.body);
  const related = (await getPosts())
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const date = new Date(post.date + "T00:00:00").toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${settings.siteUrl}${post.cover || photoFor(`/insights/${post.slug}`).src}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author, url: settings.siteUrl },
    publisher: { "@id": `${settings.siteUrl.replace(/\/$/, "")}/#organization`, "@type": "Organization", name: settings.siteName },
    mainEntityOfPage: `${settings.siteUrl}/insights/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JsonLd
        data={breadcrumbList(settings.siteUrl, [
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: post.title, path: `/insights/${post.slug}` },
        ])}
      />
      <section className="bg-white">
        <Container className="pb-14 pt-10 lg:pb-20">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Insights", href: "/insights" },
              { name: post.category },
            ]}
          />
          <div className="mt-12 max-w-[62rem] lg:mt-16">
            <PostMeta post={post} />
            <h1 className="display display-1 mt-7 !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">
              {post.title}
            </h1>
            <p className="mt-6 max-w-[48rem] text-[clamp(1.2rem,1.05rem+0.5vw,1.45rem)] leading-[1.45] text-ink-soft">
              {post.subtitle || post.excerpt}
            </p>
            <p className="mt-7 text-[15.5px] text-muted">
              By <span className="text-ink">{post.author}</span>
            </p>
          </div>
        </Container>
        <Container className="pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.cover || photoFor(`/insights/${post.slug}`).src}
            alt={post.cover ? "" : photoFor(`/insights/${post.slug}`).alt}
            className="photo aspect-[16/9] w-full object-cover lg:aspect-[21/9]"
          />
        </Container>
      </section>

      {post.takeaways?.length ? (
        <section className="bg-white">
          <Container className="pt-12 lg:pt-16">
            <div className="border-t-2 border-brand bg-tint px-6 py-8 sm:px-9">
              <h2 className="text-[13px] font-medium uppercase tracking-[0.1em] text-brand">In brief</h2>
              <ul className={`mt-5 grid gap-x-10 gap-y-5 ${post.takeaways.length > 2 ? "md:grid-cols-2" : ""}`}>
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-4 text-[17px] leading-relaxed text-ink">
                    <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-white">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            {toc.length > 2 ? (
              <nav aria-label="In this article" className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-28">
                  <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">In this article</p>
                  <ol className="mt-4 border-t border-rule">
                    {toc.map((h, i) => (
                      <li key={h.id} className="border-b border-rule">
                        <a href={`#${h.id}`} className="flex gap-3 py-2.5 text-[14.5px] leading-snug text-ink-soft hover:text-brand">
                          <span className="figures w-5 flex-none text-muted">{String(i + 1).padStart(2, "0")}</span>
                          {h.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </nav>
            ) : null}
            <article className={`min-w-0 ${toc.length > 2 ? "lg:col-span-8 lg:col-start-5" : "mx-auto max-w-[46rem] lg:col-span-12"}`}>
              <div className="prose-dpx max-w-[46rem] [&>h2:first-child]:mt-0">
                <Markdown text={post.body} />
              </div>

              <div className="mt-14 grid gap-8 border-t border-ink pt-8 sm:grid-cols-[12rem_1fr]">
                <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">Written by</p>
                <div>
                  <p className="text-[19px] text-ink">{post.author}</p>
                  <p className="mt-1 text-[15.5px] text-ink-soft">{post.authorRole || "Research and analysis from the Dataplexor team"}</p>
                </div>
                {post.method ? (
                  <>
                    <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">About this research</p>
                    <p className="text-[15.5px] leading-relaxed text-ink-soft">{post.method}</p>
                  </>
                ) : null}
                {post.sources?.length ? (
                  <>
                    <h2 id="sources" className="scroll-mt-28 text-[13px] font-medium uppercase tracking-[0.09em] text-muted">Sources</h2>
                    <ol className="space-y-3">
                      {post.sources.map((src, i) => (
                        <li key={src.url} id={`source-${i + 1}`} className="grid scroll-mt-28 grid-cols-[2rem_1fr] text-[15px] leading-relaxed text-ink-soft target:bg-brand-soft">
                          <span className="figures text-brand">[{i + 1}]</span>
                          <span>
                            {src.publisher},{" "}
                            <a href={src.url} rel="noopener noreferrer" target="_blank" className="text-ink underline decoration-rule underline-offset-2 hover:text-brand">
                              {src.title}
                            </a>
                            {src.date ? `, ${src.date}` : ""}.
                          </span>
                        </li>
                      ))}
                    </ol>
                  </>
                ) : null}
              </div>
            </article>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <Section>
          <h2 className="display display-3 border-b border-rule pb-5">Related insights</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <InsightCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}

      <CtaBanner
        title="Want to talk through this article?"
        body="We are glad to walk through it and what it means for your organization."
      />
    </>
  );
}
