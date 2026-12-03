import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description:
    "The terms that govern use of the Dataplexor website, its content and its research, and how they relate to our client and product agreements.",
  path: "/legal/terms",
});

const SECTIONS = [
  { id: "agreement", title: "Agreement and scope" },
  { id: "use", title: "Acceptable use" },
  { id: "ip", title: "Intellectual property and trademarks" },
  { id: "no-advice", title: "Research is not advice" },
  { id: "submissions", title: "What you send us" },
  { id: "links", title: "Other websites" },
  { id: "warranty", title: "Disclaimers" },
  { id: "liability", title: "Limitation of liability" },
  { id: "law", title: "Governing law" },
  { id: "changes", title: "Changes and contact" },
];

export default async function TermsPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage title="Terms of Use" updated="December 3, 2026" lead="The rules for using this website." sections={SECTIONS}>
      <H2 id="agreement">Agreement and scope</H2>
      <p>
        These terms govern your use of www.dataplexor.com, operated by Dataplexor, Inc. By using the
        site you accept them. Consulting services and software licenses are governed by separate written
        agreements, which take precedence over these terms for the services and software they cover.
      </p>

      <H2 id="use">Acceptable use</H2>
      <p>You may use the site for lawful purposes. You agree not to:</p>
      <ul>
        <li>try to gain unauthorized access to the site, its admin area or any connected system;</li>
        <li>interfere with the site&apos;s operation, including by load testing or denial-of-service traffic;</li>
        <li>copy the site&apos;s content at scale with automated tools, except search engine indexing that respects robots.txt;</li>
        <li>upload or transmit malicious code, or use the contact form to send spam;</li>
        <li>misrepresent who you are or your connection with Dataplexor.</li>
      </ul>
      <p>
        Good-faith security research that follows our <Link href="/legal/security">vulnerability disclosure policy</Link> is
        welcome and is not a breach of these terms.
      </p>

      <H2 id="ip">Intellectual property and trademarks</H2>
      <p>
        The site&apos;s text, design, graphics, diagrams and code are owned by or licensed to Dataplexor.
        Dataplexor, PlexusQual, PlexusPact, PlexusCore, PlexusIQ, Semora, Nimblis and Caro, and their
        logos, are trademarks of Dataplexor, Inc. You may view, print and share pages for your own
        business use with attribution. Use of our logos is covered by the guidelines on our{" "}
        <Link href="/company/press">Press and brand</Link> page. Photographs are used under license from
        their creators.
      </p>

      <H2 id="no-advice">Research is not advice</H2>
      <p>
        Insights, diagrams and other content are general information. They are not legal, regulatory,
        financial or investment advice, and you should take professional advice before acting on them,
        particularly on regulations such as the EU AI Act.
      </p>

      <H2 id="submissions">What you send us</H2>
      <p>
        Please do not send confidential information through the contact form. Sending a message does
        not create a client relationship or a confidentiality obligation; those come from a signed
        agreement. We handle your personal information as described in our{" "}
        <Link href="/legal/privacy">Privacy Policy</Link>.
      </p>

      <H2 id="links">Other websites</H2>
      <p>Links to other websites are for convenience. We do not control and are not responsible for their content or practices.</p>

      <H2 id="warranty">Disclaimers</H2>
      <p>
        The site is provided &quot;as is&quot; and &quot;as available&quot;. To the extent the law allows,
        we disclaim all warranties, express or implied, including fitness for a particular purpose and
        non-infringement, and we do not promise the site will be uninterrupted or error-free.
      </p>

      <H2 id="liability">Limitation of liability</H2>
      <p>
        To the extent the law allows, Dataplexor is not liable for indirect, incidental, special,
        consequential or punitive damages, or for lost profits or data, arising from your use of the
        site. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <H2 id="law">Governing law</H2>
      <p>
        These terms are governed by the laws of the State of New Jersey, without regard to its
        conflict-of-law rules. The state and federal courts located in New Jersey have exclusive
        jurisdiction, unless the law of your country gives you the right to bring a claim where you
        live.
      </p>

      <H2 id="changes">Changes and contact</H2>
      <p>
        We may update these terms by posting a new version here with a new date. Questions go to{" "}
        <a href={`mailto:${email}?subject=Website%20terms`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
