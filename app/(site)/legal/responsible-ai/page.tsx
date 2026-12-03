import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Responsible AI Policy",
  description:
    "The rules Dataplexor follows when it builds, deploys and runs AI systems and agents: checked data, measured releases, named approvers and a record of every action.",
  path: "/legal/responsible-ai",
});

const SECTIONS = [
  { id: "why", title: "Why we have this policy" },
  { id: "principles", title: "Our rules" },
  { id: "lifecycle", title: "How the rules apply in practice" },
  { id: "decline", title: "Work we decline" },
  { id: "regulation", title: "Regulation" },
  { id: "concerns", title: "Raise a concern" },
];

export default async function ResponsibleAiPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage
      title="Responsible AI Policy"
      updated="December 3, 2026"
      lead="How we build AI systems and agents that a business can account for."
      sections={SECTIONS}
    >
      <H2 id="why">Why we have this policy</H2>
      <p>
        Our work puts AI into production for enterprises, including agents that change real systems.
        Those systems have to be safe to run and possible to explain afterwards. This policy sets the
        rules our people and our products follow, in client work and in our own software.
      </p>

      <H2 id="principles">Our rules</H2>
      <ul>
        <li>
          <strong>Checked data first.</strong> A model or agent reads data only after quality checks
          have passed. If the data fails, the system waits or stops.
        </li>
        <li>
          <strong>Measured before release.</strong> Every release is scored against an evaluation set
          written with the client&apos;s experts, and it ships only if it meets the agreed thresholds.
        </li>
        <li>
          <strong>A named person approves consequential actions.</strong> Actions that are hard to undo,
          or that affect customers, money or health, wait for a named approver. Autonomy is extended
          only where the record shows it is safe.
        </li>
        <li>
          <strong>Everything is recorded.</strong> Inputs, outputs, approvals and actions are logged so
          any result can be traced to the data and the person behind it.
        </li>
        <li>
          <strong>People can tell they are dealing with AI.</strong> Systems we build disclose AI
          involvement to the people who use them or are affected by them.
        </li>
        <li>
          <strong>Fairness is tested.</strong> Where a system affects people, we test for unequal
          outcomes across relevant groups and report what we find.
        </li>
        <li>
          <strong>Client data stays the client&apos;s.</strong> We do not use client data to train
          models for anyone else, and work stays inside the client&apos;s environment.
        </li>
      </ul>

      <H2 id="lifecycle">How the rules apply in practice</H2>
      <ul>
        <li><strong>Assess:</strong> we classify each use case by risk, including under the EU AI Act where it applies, and agree who approves what.</li>
        <li><strong>Build:</strong> we write the evaluation set before the system and rehearse changes on copies of data.</li>
        <li><strong>Run:</strong> we monitor quality, drift, cost and overrides, and alert a named owner when thresholds are crossed.</li>
        <li><strong>Scale:</strong> we widen autonomy only with evidence from the decision log, and pull it back when scores degrade.</li>
      </ul>

      <H2 id="decline">Work we decline</H2>
      <ul>
        <li>Systems designed to deceive or manipulate people, or to exploit vulnerable groups.</li>
        <li>Covert surveillance of individuals, or social scoring.</li>
        <li>Systems that make final decisions about employment, credit, insurance or care with no human review.</li>
        <li>Any use the law prohibits, including practices banned under the EU AI Act.</li>
      </ul>

      <H2 id="regulation">Regulation</H2>
      <p>
        We follow the laws that apply to each engagement and help clients prepare for them. Our{" "}
        <Link href="/insights/eu-ai-act-high-risk-deadline-playbook">EU AI Act playbook</Link> describes
        how we approach high-risk systems. This policy is not legal advice to clients.
      </p>

      <H2 id="concerns">Raise a concern</H2>
      <p>
        If you think a system we built or a product we sell is causing harm, tell us at{" "}
        <a href={`mailto:${email}?subject=Responsible%20AI%20concern`}>{email}</a>. A senior person
        reviews every concern and replies.
      </p>
    </LegalPage>
  );
}
