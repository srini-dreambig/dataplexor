import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts, getSettings } from "@/lib/content";
import { Markdown } from "@/lib/markdown";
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
          <div className="mt-12 max-w-[60rem] lg:mt-16">
            <PostMeta post={post} />
            <h1 className="display display-1 mt-7 !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">
              {post.title}
            </h1>
            <p className="mt-8 text-[16px] text-ink-soft">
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

      <Section tone="white">
        <article className="mx-auto max-w-[42rem]">
          <p className="text-[21px] leading-[1.55] text-ink">{post.excerpt}</p>
          {post.takeaways?.length ? (
            <aside className="mt-10 border-l-2 border-brand bg-tint px-7 py-6">
              <h2 className="text-[16px] font-medium text-ink">Key takeaways</h2>
              <ul className="mt-3">
                {post.takeaways.map((t) => (
                  <li key={t} className="flex gap-4 py-2 text-[16px] leading-relaxed text-ink">
                    <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
          <div className="prose-dpx mt-10">
            <Markdown text={post.body} />
          </div>
          {post.authorRole ? (
            <div className="mt-12 border-t border-ink pt-6">
              <p className="text-[19px] text-ink">{post.author}</p>
              <p className="mt-1 text-[15.5px] text-ink-soft">{post.authorRole}</p>
            </div>
          ) : null}
        </article>
      </Section>

      {related.length > 0 ? (
        <Section>
          <h2 className="display display-3 border-b border-rule pb-5">Keep reading</h2>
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
