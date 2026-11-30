import type { Metadata } from "next";
import Link from "next/link";
import { CellGrid, CtaBanner, PageHero } from "@/components/sections";
import { ArrowBox, Button, Section, SectionHead } from "@/components/ui";
import { getCareers } from "@/lib/sitecontent";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers at Dataplexor: open roles in data engineering, AI, agentic systems and consulting, and how we hire.",
  alternates: { canonical: "/company/careers" },
};

export default async function CareersPage() {
  const { hero, benefits, openings, hiringProcess } = await getCareers();
  return (
    <>
      <PageHero
        path={"/company/careers"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "Careers" }]}
        label="Careers"
        title={hero.title}
        lead={hero.subtitle}
        actions={
          <Button href="#openings">
            {openings.length ? `See ${openings.length} open roles` : "Open roles"}
          </Button>
        }
      />

      {/* Openings */}
      <Section id="openings">
        <SectionHead
          label="Open roles"
          title="Where we are hiring"
          lead="Do not see your role? Write to us anyway. We read every note."
        />
        {openings.length ? (
          <ul className="mt-12 border-t border-ink">
            {openings.map((job) => (
              <li key={`${job.title}-${job.location}`} className="border-b border-rule">
                <Link
                  href={job.applyHref || "/company/contact"}
                  className="group grid items-center gap-x-8 gap-y-2 py-6 transition-colors hover:bg-sand/70 md:grid-cols-12"
                >
                  <span className="display display-3 md:col-span-5 md:pl-2 group-hover:text-brand">
                    {job.title}
                  </span>
                  <span className="text-[16px] text-ink md:col-span-3">{job.team}</span>
                  <span className="text-[16px] text-ink-soft md:col-span-2">{job.location}</span>
                  <span className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end md:pr-2">
                    <span className="text-[13px] uppercase tracking-[0.09em] text-muted">
                      {job.type}
                    </span>
                    <ArrowBox size="sm" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 border-t border-ink pt-8 text-[18px] text-ink-soft">
            There are no open roles at the moment.
          </p>
        )}
      </Section>

      {/* Benefits */}
      <Section tone="white">
        <SectionHead label="Working here" title="What you can expect from us" />
        <div className="mt-14">
          <CellGrid items={benefits} columns={3} />
        </div>
      </Section>

      {/* Hiring process */}
      <Section tone="ink">
        <SectionHead dark label="How we hire" title="Four conversations, no surprises" />
        <div className="mt-14">
          <CellGrid
            dark
            columns={4}
            items={hiringProcess.map((s) => ({ kicker: s.step, title: s.title, body: s.body }))}
          />
        </div>
      </Section>

      <StoryNext path={"/company/careers"} />

      <CtaBanner
        title="Introduce yourself"
        body="Tell us what you have built and what you would like to work on next."
        ctaLabel="Write to us"
      />
    </>
  );
}
