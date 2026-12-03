import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Security and Vulnerability Disclosure",
  description:
    "How Dataplexor protects its website and client work, and how to report a security vulnerability to us safely.",
  path: "/legal/security",
});

const SECTIONS = [
  { id: "practices", title: "How we work securely" },
  { id: "report", title: "Report a vulnerability" },
  { id: "scope", title: "Scope" },
  { id: "rules", title: "Rules of engagement" },
  { id: "safe-harbor", title: "Safe harbor" },
  { id: "response", title: "What happens next" },
];

export default async function SecurityPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage
      title="Security and Vulnerability Disclosure"
      updated="December 3, 2026"
      lead="How we protect our systems and yours, and how to tell us when something is wrong."
      sections={SECTIONS}
    >
      <H2 id="practices">How we work securely</H2>
      <ul>
        <li>
          <strong>Your data stays in your environment.</strong> Engagements run in the client&apos;s own
          cloud tenancy, under access the client grants for the engagement and revokes at handover.
        </li>
        <li>
          <strong>Least privilege.</strong> We ask for the narrowest access the work needs, use named
          accounts rather than shared ones, and record who did what.
        </li>
        <li>
          <strong>Changes are rehearsed and approved.</strong> Automated or agent-made changes run on a
          copy first and wait for a named person to approve them.
        </li>
        <li>
          <strong>This website.</strong> All traffic uses TLS, the admin area is limited to named people
          with short sessions, and the site sends headers that stop it being framed by other sites.
        </li>
      </ul>

      <H2 id="report">Report a vulnerability</H2>
      <p>
        Email <a href={`mailto:${email}?subject=Security%20report`}>{email}</a> with the subject
        &quot;Security report&quot;, or use the contact form with the topic Security report. Include
        the affected URL or product, the steps to reproduce, the impact you observed and how to reach
        you. Please do not include real personal data you may have accessed. Our machine-readable
        contact details are at <a href="/.well-known/security.txt">/.well-known/security.txt</a>.
      </p>

      <H2 id="scope">Scope</H2>
      <ul>
        <li>www.dataplexor.com and its subdomains.</li>
        <li>Dataplexor software products: PlexusQual, PlexusPact, PlexusCore, PlexusIQ, Semora, Nimblis and Caro.</li>
      </ul>
      <p>Systems we run for a client belong to that client. Report issues in them to the client, and tell us if you think our work caused them.</p>

      <H2 id="rules">Rules of engagement</H2>
      <ul>
        <li>Test only against your own accounts and data, and stop as soon as you confirm an issue.</li>
        <li>Do not run denial-of-service tests, spam the contact form, or use social engineering or physical attacks.</li>
        <li>Do not access, change or delete data that is not yours, and do not keep any you see by accident.</li>
        <li>Give us reasonable time to fix the issue before you disclose it publicly. We suggest 90 days.</li>
      </ul>

      <H2 id="safe-harbor">Safe harbor</H2>
      <p>
        If you act in good faith and follow these rules, we will not pursue legal action against you
        for your research, and we will treat it as authorized. If a third party brings a claim, we will
        make clear that you acted with our authorization.
      </p>

      <H2 id="response">What happens next</H2>
      <ul>
        <li>We acknowledge your report within three business days.</li>
        <li>We confirm whether we can reproduce it and keep you informed while we fix it.</li>
        <li>With your permission, we credit you when we publish the fix.</li>
      </ul>
    </LegalPage>
  );
}
