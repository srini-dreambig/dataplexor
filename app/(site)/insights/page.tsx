import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { Arrow, Section } from "@/components/ui";
import { CtaBanner, InsightCard, PageHero, PostMeta } from "@/components/sections";
import { photoFor } from "@/lib/photos";

export const metadata: Metadata = pageMeta({
  title: "Insights",
  description:
    "Research and field notes from Dataplexor on data platforms, analytics, AI and agentic systems, written by the people doing the work.",
  path: "/insights",
});

export default async function InsightsPage() {
  const posts = await getPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        path={"/insights"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Insights" }]}
        title="Research and field notes"
        lead="What we are learning from building and running data and AI systems, written by the people doing the work."
      />

      {lead ? (
        <Section>
          <h2 className="display display-3 border-b border-rule pb-5">Latest</h2>
          <Link
            href={`/insights/${lead.slug}`}
            className="group mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-12"
          >
            <div className="overflow-hidden lg:col-span-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lead.cover || photoFor(`/insights/${lead.slug}`).src}
                alt={photoFor(`/insights/${lead.slug}`).alt}
                className="photo aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] lg:aspect-[21/8]"
              />
            </div>
            <div className="lg:col-span-7">
              <PostMeta post={lead} />
              <h2 className="display display-2 group-hover:text-brand">{lead.title}</h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-10">
              <p className="text-[17px] leading-relaxed text-ink-soft">{lead.excerpt}</p>
              <span className="mt-7 inline-flex items-center gap-2.5 text-[15px] font-medium text-brand">
                Read the article
                <Arrow className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </Section>
      ) : (
        <Section>
          <p className="text-[18px] text-ink-soft">Nothing published yet.</p>
        </Section>
      )}

      {rest.length ? (
        <Section tone="white">
          <h2 className="display display-3 border-b border-rule pb-5">All articles</h2>
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <InsightCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      ) : null}

      <CtaBanner
        title="Want to talk through any of this?"
        body="We are glad to walk through the research and what it means for your organization."
      />
    </>
  );
}
