import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { LinkRows, PageHero } from "@/components/sections";
import { Section, SectionHead } from "@/components/ui";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { POLICIES } from "@/lib/legal";

export const metadata: Metadata = pageMeta({
  title: "Legal",
  description:
    "Dataplexor's policies in one place: privacy, cookies, terms of use, privacy choices, accessibility, responsible AI and security disclosure.",
  path: "/legal",
});


export default async function LegalIndexPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <>
      <PageHero
        path="/legal"
        crumbs={[{ name: "Home", href: "/" }, { name: "Legal" }]}
        title="Policies and legal information"
        lead="How we handle information, how we build AI responsibly and the terms for using this site, written to be read."
      />
      <Section tone="white">
        <LinkRows items={POLICIES} />
      </Section>
      <Section>
        <SectionHead
          title="Questions about a policy"
          lead={`Email ${email} and a person will reply. For privacy requests, use Your Privacy Choices so we can act on them quickly.`}
          action={
            <CookieSettingsButton className="inline-flex h-11 items-center border border-ink bg-white px-5 text-[15px] font-medium text-ink transition-colors hover:bg-tint">
              Cookie settings
            </CookieSettingsButton>
          }
        />
        <p className="mt-8 text-[16px] leading-relaxed text-ink-soft">
          Dataplexor, Inc. {contact.address ? `· ${contact.address}` : ""}
        </p>
      </Section>
    </>
  );
}
