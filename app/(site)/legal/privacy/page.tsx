import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "What personal information Dataplexor collects through its website and services, why, how long we keep it, who we share it with, and the rights you have.",
  path: "/legal/privacy",
});

const SECTIONS = [
  { id: "scope", title: "Who we are and what this covers" },
  { id: "collect", title: "Information we collect" },
  { id: "use", title: "How we use it" },
  { id: "bases", title: "Legal bases" },
  { id: "sharing", title: "Who we share it with" },
  { id: "client-data", title: "Client data in our engagements" },
  { id: "retention", title: "How long we keep it" },
  { id: "security", title: "How we protect it" },
  { id: "rights", title: "Your rights and choices" },
  { id: "us-states", title: "Notice for US state residents" },
  { id: "transfers", title: "International transfers" },
  { id: "children", title: "Children" },
  { id: "changes", title: "Changes and contact" },
];

export default async function PrivacyPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 3, 2026"
      lead="What we collect, why we collect it and the choices you have."
      sections={SECTIONS}
    >
      <H2 id="scope">Who we are and what this covers</H2>
      <p>
        Dataplexor, Inc. (&quot;Dataplexor&quot;, &quot;we&quot;, &quot;us&quot;) is a data, analytics
        and AI company headquartered at {contact.address || "the address on our Contact page"}. This
        policy covers personal information we collect through www.dataplexor.com, when you contact us,
        when you apply for a role, and when we deal with people at the businesses we work with. It does
        not cover data we process for clients under contract, which is described under{" "}
        <a href="#client-data">Client data in our engagements</a>.
      </p>

      <H2 id="collect">Information we collect</H2>
      <ul>
        <li>
          <strong>What you send us.</strong> When you use the contact form we collect your name, work
          email, company (optional), the topic you choose and your message. If you email us or apply for
          a role, we collect what you include, such as a resume.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider records standard request data, such as
          IP address, browser type, the page requested and the time, to deliver and secure the site.
        </li>
        <li>
          <strong>Cookies.</strong> Strictly necessary cookies are always used. Analytics and marketing
          cookies are used only if you allow them. The full list is in our{" "}
          <Link href="/legal/cookies">Cookie Policy</Link>.
        </li>
        <li>
          <strong>Business contacts.</strong> Names, roles and work contact details of people at
          clients, prospects, partners and suppliers, which we receive in the normal course of business.
        </li>
      </ul>
      <p>We do not ask for, and ask you not to send, sensitive information such as health or financial details through the contact form.</p>

      <H2 id="use">How we use it</H2>
      <ul>
        <li>To reply to your message and arrange the meeting or demo you asked for.</li>
        <li>To consider you for a role you applied for.</li>
        <li>To deliver, secure and improve the website, including detecting abuse.</li>
        <li>With your permission, to measure site use and our advertising.</li>
        <li>To run our business with clients and suppliers, and to meet legal obligations.</li>
      </ul>
      <p>We do not use your information for automated decisions that have legal or similarly significant effects on you.</p>

      <H2 id="bases">Legal bases</H2>
      <p>
        Where the EU or UK GDPR applies, we rely on: your consent (analytics and marketing cookies),
        steps you ask us to take before a contract and the performance of a contract (replying to an
        inquiry, recruiting, client work), our legitimate interests in running and securing our
        business (business contacts, security logs), and compliance with legal obligations. You can
        withdraw consent at any time without affecting earlier processing.
      </p>

      <H2 id="sharing">Who we share it with</H2>
      <p>
        <strong>We do not sell personal information.</strong> We share it only with:
      </p>
      <ul>
        <li>
          <strong>Service providers</strong> that process it for us under contract: website hosting
          (Vercel), our content and message database (Neon), and, only if you allow them, Vercel
          Web Analytics, Google Analytics and LinkedIn for measurement.
        </li>
        <li><strong>Professional advisers</strong> such as lawyers and accountants, under confidentiality.</li>
        <li><strong>A buyer or successor</strong> if our business is reorganized, merged or sold.</li>
        <li><strong>Authorities</strong> where the law requires it or to protect rights and safety.</li>
      </ul>

      <H2 id="client-data">Client data in our engagements</H2>
      <p>
        When we deliver services, we work in the client&apos;s own cloud environment under access the
        client grants for the engagement and revokes at handover. Client data does not move into our
        systems. For that data we act as a processor on the client&apos;s instructions, under the
        client agreement and any data processing agreement, and the client&apos;s privacy notice
        applies. How each software product handles customer data is set out in that product&apos;s
        license terms and documentation.
      </p>

      <H2 id="retention">How long we keep it</H2>
      <ul>
        <li>Contact form messages and related email: up to 24 months after our last exchange, unless they lead to a contract.</li>
        <li>Job applications: up to 12 months after the role is filled, or longer if you agree to be considered for future roles.</li>
        <li>Business records: as long as the law requires, typically seven years for contracts and invoices.</li>
        <li>Cookies: for the periods listed in the <Link href="/legal/cookies">Cookie Policy</Link>.</li>
      </ul>

      <H2 id="security">How we protect it</H2>
      <p>
        We encrypt traffic to the site with TLS, restrict administrative access to named people, keep
        administrator sessions short, and limit what we collect in the first place. See{" "}
        <Link href="/legal/security">Security</Link> for how to report a vulnerability.
      </p>

      <H2 id="rights">Your rights and choices</H2>
      <p>Depending on where you live, you may ask us to:</p>
      <ul>
        <li>confirm whether we hold your personal information and give you a copy;</li>
        <li>correct it, delete it, or give it to you in a portable format;</li>
        <li>restrict or object to how we use it, including for direct marketing;</li>
        <li>opt out of targeted advertising and of any sale or sharing of personal information.</li>
      </ul>
      <p>
        We honor these requests for everyone, wherever you live. Make a request on our{" "}
        <Link href="/legal/privacy-choices">Your Privacy Choices</Link> page or by email to{" "}
        <a href={`mailto:${email}?subject=Privacy%20request`}>{email}</a>. We reply within 30 days, may
        need to confirm your identity first, and will not treat you differently for using your rights.
        You can also complain to your local data protection authority.
      </p>

      <H2 id="us-states">Notice for US state residents</H2>
      <p>
        This section applies under the privacy laws of states including California, New Jersey,
        Colorado, Connecticut, Virginia and Texas. In the last 12 months we collected identifiers (name,
        email, IP address), professional information (company, role), internet activity (pages visited,
        and analytics data if you allowed it) and the content of your messages, from you and from your
        browser, for the purposes listed above. We do not sell personal information. If you allow
        marketing cookies, LinkedIn may use data from your visit for advertising, which some state laws
        treat as &quot;sharing&quot; or targeted advertising. You can opt out at any time on{" "}
        <Link href="/legal/privacy-choices">Your Privacy Choices</Link>, and we treat a Global Privacy
        Control signal from your browser as an opt-out. We do not knowingly collect sensitive personal
        information through the website. You may use an authorized agent, and you may appeal a decision
        on your request by replying to our response.
      </p>

      <H2 id="transfers">International transfers</H2>
      <p>
        We are based in the United States, and our service providers may process data in the United
        States and other countries. Where we transfer personal data from the EEA, UK or Switzerland, we
        rely on appropriate safeguards such as the European Commission&apos;s standard contractual
        clauses.
      </p>

      <H2 id="children">Children</H2>
      <p>This website is for business audiences. It is not directed at children under 16, and we do not knowingly collect their information.</p>

      <H2 id="changes">Changes and contact</H2>
      <p>
        We will post any change to this policy on this page and update the date above. For material
        changes we will give more prominent notice. Questions go to{" "}
        <a href={`mailto:${email}?subject=Privacy%20question`}>{email}</a> or by mail to Dataplexor, Inc.,{" "}
        {contact.address || "at the address on our Contact page"}.
      </p>
    </LegalPage>
  );
}
