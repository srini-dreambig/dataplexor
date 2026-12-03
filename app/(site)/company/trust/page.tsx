import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CellGrid, CtaBanner, LinkRows, PageHero } from "@/components/sections";
import { Button, Section, SectionHead } from "@/components/ui";
import { POLICIES } from "@/lib/legal";

export const metadata: Metadata = pageMeta({
  title: "Trust Center",
  description:
    "How Dataplexor protects client data, governs AI and agents, and handles security, privacy and accessibility, with links to every policy.",
  path: "/company/trust",
});

const COMMITMENTS = [
  {
    kicker: "Data",
    title: "Your data stays in your environment",
    body: "We work inside your cloud tenancy, under access you grant for the engagement and revoke at handover. Your data does not move into our systems.",
  },
  {
    kicker: "Access",
    title: "The narrowest access the work needs",
    body: "Named accounts, not shared ones. Every change records who made it, and access ends when the work does.",
  },
  {
    kicker: "Change",
    title: "Rehearsed before it runs",
    body: "Pipeline and agent changes run on a copy of the data first and wait for a named person to approve them.",
  },
  {
    kicker: "AI",
    title: "Measured, approved and recorded",
    body: "Releases are scored against an evaluation set your experts wrote. Consequential actions need an approver, and every action is logged.",
  },
  {
    kicker: "Ownership",
    title: "You own what we build",
    body: "Code, documentation and runbooks are yours at handover, so your team can run the system without us.",
  },
  {
    kicker: "Disclosure",
    title: "Problems are reported, not hidden",
    body: "Security researchers can report issues under a published safe-harbor policy, and we tell affected clients what happened.",
  },
];

const PROCUREMENT = [
  {
    title: "Security questionnaires",
    body: "We complete your security and vendor-risk questionnaire as part of procurement, answered by the engineers who will do the work.",
  },
  {
    title: "Data processing agreement",
    body: "Where we process personal data for you, we sign a data processing agreement, including standard contractual clauses where needed.",
  },
  {
    title: "Your policies apply",
    body: "Our people follow your security, acceptable-use and change policies while they work in your environment.",
  },
];

export default function TrustPage() {
  return (
    <>
      <PageHero
        path="/company/trust"
        crumbs={[{ name: "Home", href: "/" }, { name: "Company", href: "/company/about" }, { name: "Trust Center" }]}
        title="Trust is something we have to show you."
        lead="Our work touches the data and systems a business runs on. This is how we protect them, and where to find every policy we hold ourselves to."
        actions={
          <>
            <Button href="#policies">Read our policies</Button>
            <Button href="/legal/security" variant="secondary">
              Report a vulnerability
            </Button>
          </>
        }
      />

      <Section tone="white">
        <SectionHead
          title="Six commitments in every engagement"
          lead="These are written into how we scope, staff and run the work, and you can check each one."
        />
        <div className="mt-12">
          <CellGrid items={COMMITMENTS} columns={3} />
        </div>
      </Section>

      <Section>
        <SectionHead
          title="During procurement"
          lead="Bring your security and legal reviewers in early. We would rather answer hard questions before work starts."
        />
        <div className="mt-12">
          <CellGrid items={PROCUREMENT} columns={3} />
        </div>
      </Section>

      <Section tone="white" id="policies" className="scroll-mt-24">
        <SectionHead title="Policies" lead="Each one is written to be read, and dated so you can see when it changed." />
        <div className="mt-12">
          <LinkRows items={POLICIES} />
        </div>
      </Section>

      <CtaBanner
        title="Need something for your security review?"
        body="Tell us what your team needs and an engineer who will work on the engagement will reply within one business day."
        ctaLabel="Contact us"
      />
    </>
  );
}
