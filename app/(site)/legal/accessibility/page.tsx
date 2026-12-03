import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { H2, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta({
  title: "Accessibility Statement",
  description:
    "Dataplexor's commitment to an accessible website: the standard we design to, what we have done, known limitations and how to tell us about a barrier.",
  path: "/legal/accessibility",
});

const SECTIONS = [
  { id: "commitment", title: "Our commitment" },
  { id: "measures", title: "What we have done" },
  { id: "limits", title: "Known limitations" },
  { id: "feedback", title: "Report a barrier" },
];

export default async function AccessibilityPage() {
  const { contact } = await getSettings();
  const email = contact.email || "info@dataplexor.com";
  return (
    <LegalPage
      title="Accessibility Statement"
      updated="December 3, 2026"
      lead="Everyone should be able to read, navigate and contact us through this site."
      sections={SECTIONS}
    >
      <H2 id="commitment">Our commitment</H2>
      <p>
        We design and build www.dataplexor.com to meet the Web Content Accessibility Guidelines (WCAG)
        2.2 at level AA. We treat accessibility problems as defects and fix them in the normal course
        of work, not in a separate project.
      </p>

      <H2 id="measures">What we have done</H2>
      <ul>
        <li>Every page can be used with a keyboard alone, with a visible focus indicator on links, buttons and form fields.</li>
        <li>Pages use real headings, landmarks and lists, so screen readers can move through them.</li>
        <li>Text and controls meet AA contrast ratios against their backgrounds, including text over photographs.</li>
        <li>Images that carry meaning have text alternatives. Decorative images are hidden from assistive technology.</li>
        <li>Flow diagrams in articles have titles and captions, and the article text describes the same process.</li>
        <li>Motion is limited, and animation is switched off when your system asks for reduced motion.</li>
        <li>Layouts reflow to a 320 pixel wide screen without sideways scrolling of the page, and text can be enlarged to 200 percent.</li>
        <li>The cookie settings dialog traps focus while open, closes with Escape and returns focus where you were.</li>
      </ul>

      <H2 id="limits">Known limitations</H2>
      <ul>
        <li>Wide flow diagrams scroll sideways inside their own frame on small screens so the labels stay readable.</li>
        <li>Some downloadable documents from partners or third parties may not meet the same standard. Ask us for an accessible version.</li>
      </ul>

      <H2 id="feedback">Report a barrier</H2>
      <p>
        If you cannot use any part of the site, email{" "}
        <a href={`mailto:${email}?subject=Accessibility`}>{email}</a> with the page address and what
        happened. We reply within five business days and will give you the information in another
        format if you need it while we fix the problem.
      </p>
    </LegalPage>
  );
}
