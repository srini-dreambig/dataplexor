import type { Metadata } from "next";
import { CellGrid, CheckList, CtaBanner, PageHero } from "@/components/sections";
import { Button, Label, Section, SectionHead } from "@/components/ui";
import { getAbout } from "@/lib/sitecontent";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Dataplexor is a data & analytics, AI and agentic AI company. Learn about our mission, values and the way we work.",
  alternates: { canonical: "/company/about" },
};

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <>
      <PageHero
        path={"/company/about"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "About us" }]}
        label="About us"
        title={about.hero.title}
        lead={about.hero.subtitle}
        actions={
          <>
            <Button href="/company/leadership">Meet the leadership</Button>
            <Button href="/company/careers" variant="secondary">
              Careers
            </Button>
          </>
        }
      />

      {/* Mission + story */}
      <Section>
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label rule={false}>Our mission</Label>
            <p className="display display-2 mt-6">{about.mission}</p>
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-12">
            {about.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {about.stats?.length ? (
          <dl className="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="border-t border-ink pt-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="display figures block text-[52px] leading-none">{stat.value}</span>
                  <span className="mt-4 block text-[15px] leading-relaxed text-ink-soft">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Section>

      {/* Values */}
      <Section tone="ink">
        <SectionHead dark label="Values" title="What we hold ourselves to" />
        <div className="mt-14">
          <CellGrid items={about.values} columns={4} dark numbered />
        </div>
      </Section>

      {/* Timeline */}
      {about.timeline?.milestones?.length ? (
        <Section tone="white">
          <SectionHead label={about.timeline.eyebrow} title={about.timeline.title} />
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
              <Label rule={false}>Commitments</Label>
              <h2 className="display display-2 mt-6">{block.title}</h2>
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
          <Label>Where we are</Label>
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

      <StoryNext path={"/company/about"} />

      <CtaBanner secondary={{ label: "Open roles", href: "/company/careers" }} />
    </>
  );
}
