import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CtaBanner, PageHero } from "@/components/sections";
import { Section, TextLink } from "@/components/ui";
import { getLeadership } from "@/lib/sitecontent";

export const metadata: Metadata = pageMeta({
  title: "Leadership",
  description:
    "Meet the people who lead Dataplexor and the engagements we run for clients.",
  path: "/company/leadership",
});

export default async function LeadershipPage() {
  const { hero, leaders } = await getLeadership();
  return (
    <>
      <PageHero
        path={"/company/leadership"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "Leadership" }]}
        title={hero.title}
        lead={hero.subtitle}
      />
      <Section>
        <ul className="grid border-t border-rule sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {leaders.map((leader) => (
            <li key={leader.name} className="flex flex-col border-b border-rule py-8">
              {leader.photo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={leader.photo}
                  alt={leader.name}
                  className="mb-7 aspect-[4/5] w-full object-cover grayscale"
                />
              ) : null}
              <h2 className="display display-3">{leader.name}</h2>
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

      <CtaBanner
        title="Work with the people on this page"
        body="The people who scope an engagement are the people who deliver it."
        secondary={{ label: "Open roles", href: "/company/careers" }}
      />
    </>
  );
}
