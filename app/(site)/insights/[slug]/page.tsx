import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts, getSettings } from "@/lib/content";
import { Markdown } from "@/lib/markdown";
import { StoryNext } from "@/components/story";
import { Container, Section } from "@/components/ui";
import { JsonLd, breadcrumbList } from "@/lib/seo";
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
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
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
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: settings.siteName },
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
              By <span className="text-ink">{post.author}</span> · {date}
            </p>
          </div>
        </Container>
        {post.cover ? (
          <Container className="pb-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.cover} alt="" className="aspect-[21/9] w-full object-cover" />
          </Container>
        ) : null}
      </section>

      <Section tone="white">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            {post.takeaways?.length ? (
              <div className="lg:sticky lg:top-32">
                <h2 className="display display-3 border-b border-rule pb-5">Key takeaways</h2>
                <ul>
                  {post.takeaways.map((t) => (
                    <li
                      key={t}
                      className="flex gap-4 border-b border-rule py-4 text-[15.5px] leading-relaxed text-ink"
                    >
                      <span className="mt-[0.6em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
          <article className="lg:col-span-7 lg:col-start-6">
            <p className="display display-3 text-ink">{post.excerpt}</p>
            <div className="prose-dpx mt-10">
              <Markdown text={post.body} />
            </div>
            <div className="mt-10 border-t border-ink pt-6">
              <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">
                Written by
              </p>
              <p className="mt-3 text-[19px] text-ink">{post.author}</p>
              {post.authorRole ? (
                <p className="mt-1 text-[15.5px] text-ink-soft">{post.authorRole}</p>
              ) : null}
            </div>
          </article>
        </div>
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

      <StoryNext path="/insights" />

      <CtaBanner
        title="Want to talk through this article?"
        body="We are glad to walk through it and what it means for your organisation."
      />
    </>
  );
}
