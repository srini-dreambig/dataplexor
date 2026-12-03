import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";
import { CATEGORIES, COOKIES } from "@/lib/cookies";
import { ConsentStatus, CookieSettingsButton } from "@/components/CookieConsent";

export const metadata: Metadata = pageMeta({
  title: "Cookie Policy",
  description:
    "Every cookie the Dataplexor website can set, what it does and how long it lasts, and how to change your cookie choices at any time.",
  path: "/legal/cookies",
});

const SECTIONS = [
  { id: "choices", title: "Your choices" },
  { id: "what", title: "What cookies are" },
  { id: "categories", title: "How we use them" },
  { id: "list", title: "Cookies we set" },
  { id: "gpc", title: "Global Privacy Control" },
  { id: "browser", title: "Browser controls" },
  { id: "contact", title: "Changes and contact" },
];

export default async function CookiesPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  const active = {
    analytics: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
    marketing: Boolean(process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID),
  };
  return (
    <LegalPage
      title="Cookie Policy"
      updated="December 3, 2026"
      lead="Which cookies this site uses, and how to change your mind."
      sections={SECTIONS}
    >
      <H2 id="choices">Your choices</H2>
      <div className="not-prose my-6 border border-rule bg-tint px-6 py-6">
        <ConsentStatus />
        <CookieSettingsButton className="mt-5 inline-flex h-11 items-center bg-brand px-5 text-[15px] font-medium text-white transition-colors hover:bg-brand-dark">
          Change cookie settings
        </CookieSettingsButton>
      </div>
      <p>
        Optional cookies are off until you allow them. Your choice is saved for 180 days, after which we
        ask again. You can change it at any time with the button above or the Cookie settings link at
        the foot of every page. When you withdraw consent, we delete the optional cookies this site can
        reach and reload the page so no optional script keeps running.
      </p>

      <H2 id="what">What cookies are</H2>
      <p>
        Cookies are small text files a website stores in your browser. They let the site remember
        things between pages and visits. We use the word to cover similar technologies such as pixels
        and local storage.
      </p>

      <H2 id="categories">How we use them</H2>
      <ul>
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <strong>{c.name}.</strong> {c.description}
            {c.id === "analytics"
              ? " We use Vercel Web Analytics and Speed Insights, which count page views and measure page speed without setting cookies. We still load them only if you allow analytics."
              : ""}
            {c.id !== "necessary" && !active[c.id] ? " No cookie-setting service in this category is switched on at the moment, so none of the cookies below are set." : ""}
          </li>
        ))}
      </ul>

      <H2 id="list">Cookies we set</H2>
      <div className="not-prose my-6 overflow-x-auto border border-rule">
        <table className="w-full min-w-[40rem] border-collapse text-left text-[14.5px] leading-relaxed">
          <thead className="bg-tint text-[13px] uppercase tracking-[0.07em] text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Cookie</th>
              <th scope="col" className="px-4 py-3 font-medium">Provider</th>
              <th scope="col" className="px-4 py-3 font-medium">Purpose</th>
              <th scope="col" className="px-4 py-3 font-medium">Category</th>
              <th scope="col" className="px-4 py-3 font-medium">Lasts</th>
            </tr>
          </thead>
          <tbody>
            {COOKIES.map((c) => (
              <tr key={c.name} className="border-t border-rule align-top">
                <td className="px-4 py-3 font-mono text-[13px] text-ink">{c.name}</td>
                <td className="px-4 py-3 text-ink">{c.provider}</td>
                <td className="px-4 py-3 text-ink-soft">
                  {c.purpose}
                  {c.conditional ? <span className="block text-[13px] text-muted">Set only if you allow it and {c.conditional} is switched on.</span> : null}
                </td>
                <td className="px-4 py-3 text-ink-soft">{CATEGORIES.find((k) => k.id === c.category)?.name}</td>
                <td className="px-4 py-3 text-ink-soft">{c.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Google and LinkedIn act as independent controllers for some data their cookies collect. Their
        own policies apply: <a href="https://policies.google.com/privacy" rel="noopener noreferrer">Google</a> and{" "}
        <a href="https://www.linkedin.com/legal/cookie-policy" rel="noopener noreferrer">LinkedIn</a>.
      </p>

      <H2 id="gpc">Global Privacy Control</H2>
      <p>
        If your browser sends a Global Privacy Control signal, we treat it as an opt-out of marketing
        cookies and targeted advertising. Marketing cookies stay off for that browser even if you
        choose Accept all. See <Link href="/legal/privacy-choices">Your Privacy Choices</Link> for more.
      </p>

      <H2 id="browser">Browser controls</H2>
      <p>
        You can also block or delete cookies in your browser settings. Blocking strictly necessary
        cookies means the site cannot remember your cookie choice, so it will ask again.
      </p>

      <H2 id="contact">Changes and contact</H2>
      <p>
        When we add a cookie, we add it to the table above first, and if it needs consent we ask you
        again. Questions go to <a href={`mailto:${email}?subject=Cookies`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
