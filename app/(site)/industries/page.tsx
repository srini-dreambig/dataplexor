import type { Metadata } from "next";
import { getIndustries } from "@/lib/sitecontent";
import { Button, Label, Section } from "@/components/ui";
import { CtaBanner, EngageOptions, LinkRows, PageHero } from "@/components/sections";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How Dataplexor applies data, analytics and AI in retail, banking, insurance, healthcare, manufacturing, and telecom and media.",
  alternates: { canonical: "/industries" },
};

export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <>
      <PageHero
        path={"/industries"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Industries" }]}
        label="Industries"
        title="Sectors we know from the inside"
        lead="The regulators, the data and the constraints are different in every sector. We work in the ones where our people have spent their careers, and we say so when a problem sits outside them."
        actions={<Button href="/company/contact">Talk to our team</Button>}
      />
      <Section>
        <Label rule={false}>{industries.length} sectors</Label>
        <div className="mt-8">
          <LinkRows
            items={industries.map((i) => ({
              href: `/industries/${i.slug}`,
              title: i.name,
              body: i.intro,
            }))}
          />
        </div>
      </Section>
      <EngageOptions />
      <StoryNext path={"/industries"} />

      <CtaBanner
        title="Working in a sector you do not see here?"
        body="Much of what we build carries across industries. Tell us about the problem and we will say plainly whether we are the right team."
      />
    </>
  );
}
