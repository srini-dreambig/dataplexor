import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CellGrid, CheckList, CtaBanner, PageHero } from "@/components/sections";
import { Button, Section, SectionHead } from "@/components/ui";
import { getAbout } from "@/lib/sitecontent";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description:
    "Dataplexor is a data, analytics and AI company. We build the software and systems enterprises run in production, and stay accountable for how they perform.",
  path: "/company/about",
});

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <>
      <PageHero
        path={"/company/about"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "About us" }]}
        title={about.hero.title}
        lead={about.hero.subtitle}
        aside={
          about.facts?.length ? (
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {about.facts.map((f, i) => (
                <div key={f.label} className={`border-rule py-5 lg:px-6 ${i % 2 ? "border-l pl-5" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i ? "lg:border-l" : "lg:pl-0"}`}>
                  <dt className="text-[14px] font-medium text-muted">{f.label}</dt>
                  <dd className="mt-1 text-[18px] text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null
        }
        actions={
          <>
            <Button href="/company/leadership">Meet the leadership</Button>
            <Button href="/company/careers" variant="secondary">
              Careers
            </Button>
          </>
        }
      />

      {/* Origin story */}
      <Section>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 className="display display-2 lg:col-span-5">Why we started Dataplexor</h2>
          <div className="space-y-5 text-[18px] leading-relaxed text-ink lg:col-span-6 lg:col-start-7 lg:pt-2">
            {about.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* What we believe */}
      <section className="bg-brand text-white">
        <div className="mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <p className="text-[15px] font-medium text-white/75">What we believe</p>
          <p className="display display-2 mt-4 max-w-4xl">{about.mission}</p>
        </div>
      </section>

      {/* Values */}
      <Section tone="ink">
        <SectionHead dark title="What we hold ourselves to" />
        <div className="mt-10">
          <CellGrid items={about.values} columns={4} dark />
        </div>
      </Section>

      {/* Timeline */}
      {about.timeline?.milestones?.length ? (
        <Section tone="white">
          <SectionHead title={about.timeline.title} />
          <ol className="mt-12 border-t border-ink">
            {about.timeline.milestones.map((m) => (
              <li key={m.year} className="grid gap-x-12 gap-y-2 border-b border-rule py-7 md:grid-cols-12">
                <p className="display figures text-[30px] leading-none text-brand md:col-span-3">
                  {m.year}
                </p>
                <p className="text-[17px] leading-relaxed text-ink md:col-span-8">{m.event}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {/* Commitments */}
      <Section>
        <div className="grid gap-x-16 gap-y-16 lg:grid-cols-2">
          {[about.responsibleAi, about.dataHandling].map((block) => (
            <div key={block.title}>
              <h2 className="display display-2">{block.title}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{block.intro}</p>
              <div className="mt-8">
                <CheckList items={block.commitments} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Locations */}
      {about.locations?.length ? (
        <Section tone="sand">
          <h2 className="display display-3 border-b border-rule pb-5">Where we are</h2>
          <ul className="grid lg:grid-cols-3 lg:gap-x-12">
            {about.locations.map((loc) => (
              <li key={loc.city} className="border-b border-rule py-8">
                <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                  {loc.role}
                </p>
                <h3 className="display display-3 mt-4">{loc.city}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{loc.detail}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBanner secondary={{ label: "Open roles", href: "/company/careers" }} />
    </>
  );
}
