import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";
import { CookieSettingsButton, OptOutButton } from "@/components/CookieConsent";

export const metadata: Metadata = pageMeta({
  title: "Your Privacy Choices",
  description:
    "Opt out of targeted advertising, change cookie settings, or ask Dataplexor to access, correct or delete your personal information.",
  path: "/legal/privacy-choices",
});

const SECTIONS = [
  { id: "opt-out", title: "Opt out of targeted advertising" },
  { id: "cookies", title: "Cookie settings" },
  { id: "requests", title: "Access, correct or delete" },
  { id: "marketing-email", title: "Marketing email" },
  { id: "verify", title: "How we handle requests" },
];

const action =
  "inline-flex h-11 items-center px-5 text-[15px] font-medium transition-colors disabled:cursor-default disabled:opacity-70";

export default async function PrivacyChoicesPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage
      title="Your Privacy Choices"
      lead="Control how your information is used. Every choice here works for everyone, wherever you live."
      sections={SECTIONS}
    >
      <H2 id="opt-out">Opt out of targeted advertising</H2>
      <p>
        We do not sell personal information. If you allowed marketing cookies, LinkedIn may use data
        from your visit to measure and target ads, which some US state laws call &quot;sharing&quot; or
        targeted advertising. This button turns that off for this browser at once.
      </p>
      <div className="not-prose my-6">
        <OptOutButton className={`${action} bg-brand text-white hover:bg-brand-dark`} />
      </div>
      <p>
        A Global Privacy Control signal from your browser has the same effect automatically. Because
        the choice is stored in a cookie, repeat it on each browser and device you use, or after you
        clear cookies.
      </p>

      <H2 id="cookies">Cookie settings</H2>
      <p>Turn analytics and marketing cookies on or off. The full list is in our <Link href="/legal/cookies">Cookie Policy</Link>.</p>
      <div className="not-prose my-6">
        <CookieSettingsButton className={`${action} border border-ink bg-white text-ink hover:bg-tint`}>
          Open cookie settings
        </CookieSettingsButton>
      </div>

      <H2 id="requests">Access, correct or delete</H2>
      <p>
        You can ask for a copy of the personal information we hold about you, or ask us to correct or
        delete it, restrict how we use it, or send it to you in a portable format.
      </p>
      <div className="not-prose my-6 flex flex-wrap gap-2.5">
        <Link href="/company/contact?topic=Privacy%20request" className={`${action} bg-ink text-white hover:bg-brand`}>
          Make a request online
        </Link>
        <a href={`mailto:${email}?subject=Privacy%20request`} className={`${action} border border-ink bg-white text-ink hover:bg-tint`}>
          Email {email}
        </a>
      </div>
      <p>Tell us what you are asking for and the email address you used with us. An authorized agent may make a request on your behalf with your written permission.</p>

      <H2 id="marketing-email">Marketing email</H2>
      <p>If we send you marketing email, every message has an unsubscribe link. You can also reply asking us to stop, and we will.</p>

      <H2 id="verify">How we handle requests</H2>
      <ul>
        <li>We confirm receipt promptly and answer within 30 days. If we need longer, we tell you why.</li>
        <li>We may ask you to confirm your identity, usually by replying from the email address we hold.</li>
        <li>We do not charge for requests or treat you differently for making them.</li>
        <li>If we decline a request, we explain why. You can appeal by replying, and then complain to your regulator or state attorney general.</li>
      </ul>
      <p>See the <Link href="/legal/privacy">Privacy Policy</Link> for what we collect and why.</p>
    </LegalPage>
  );
}
