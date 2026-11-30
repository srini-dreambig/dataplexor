import type { Metadata } from "next";
import { CtaBanner, PageHero } from "@/components/sections";
import { Label, Section, TextLink } from "@/components/ui";
import { getLeadership } from "@/lib/sitecontent";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the leadership team behind Dataplexor.",
  alternates: { canonical: "/company/leadership" },
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function LeadershipPage() {
  const { hero, leaders } = await getLeadership();
  return (
    <>
      <PageHero
        path={"/company/leadership"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "Leadership" }]}
        label="Leadership"
        title={hero.title}
        lead={hero.subtitle}
      />
      <Section>
        <Label>{leaders.length} people</Label>
        <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {leaders.map((leader) => (
            <li key={leader.name} className="flex flex-col border-b border-rule py-10">
              {leader.photo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={leader.photo}
                  alt={leader.name}
                  className="aspect-[4/5] w-full object-cover grayscale"
                />
              ) : (
                <div className="ruled flex aspect-[4/3] w-full items-end bg-tint p-5" aria-hidden>
                  <span className="display text-[64px] leading-none text-ink/80">
                    {initials(leader.name)}
                  </span>
                </div>
              )}
              <h2 className="display display-3 mt-7">{leader.name}</h2>
              <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                {leader.role}
              </p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">{leader.bio}</p>
              {leader.linkedin ? (
                <div className="mt-auto pt-5">
                  <TextLink href={leader.linkedin}>LinkedIn</TextLink>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>
      <StoryNext path={"/company/leadership"} />

      <CtaBanner
        title="Work with the people on this page"
        body="The people who scope an engagement are the people who deliver it."
        secondary={{ label: "Open roles", href: "/company/careers" }}
      />
    </>
  );
}
