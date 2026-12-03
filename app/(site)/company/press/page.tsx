import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { getProducts } from "@/lib/sitecontent";
import { CtaBanner, PageHero } from "@/components/sections";
import { Section, SectionHead } from "@/components/ui";
import { ProductLockup } from "@/components/ProductLogo";

export const metadata: Metadata = pageMeta({
  title: "Press and Brand",
  description:
    "Dataplexor company description, logos and product marks to download, brand usage rules and the media contact.",
  path: "/company/press",
});

const RULES = [
  "Use the files on this page as they are. Do not redraw, stretch, recolor or add effects to them.",
  "Leave clear space around a logo at least the height of the mark's inner circle.",
  "Use the blue logo on white or light backgrounds, and the white logo on dark backgrounds or photographs.",
  "Write the company name as Dataplexor, and product names as PlexusQual, PlexusPact, PlexusCore, PlexusIQ, Semora, Nimblis and Caro.",
  "Do not use our logos in a way that suggests we endorse a product, service or organization without our written permission.",
];

const dl =
  "inline-flex h-10 items-center gap-2 border border-ink bg-white px-4 text-[14.5px] font-medium text-ink transition-colors hover:bg-ink hover:text-white";

export default async function PressPage() {
  const [settings, products] = await Promise.all([getSettings(), getProducts()]);
  const email = settings.contact.email || "info@dataplexor.com";
  const boilerplate = `Dataplexor is a data, analytics and AI company headquartered in Green Brook, New Jersey. It builds the data foundations, software and governed AI that enterprises run in production, so every number, answer and automated action can be traced and trusted. Its products are PlexusQual, PlexusPact, PlexusCore, PlexusIQ, Semora, Nimblis and Caro. Learn more at www.dataplexor.com.`;

  return (
    <>
      <PageHero
        path="/company/press"
        crumbs={[{ name: "Home", href: "/" }, { name: "Company", href: "/company/about" }, { name: "Press and brand" }]}
        title="Press and brand"
        lead="A description of the company you can quote, our logos and product marks, and a direct line for journalists and analysts."
      />

      <Section tone="white">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display display-2">About Dataplexor</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">Use this description when you write about us.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <blockquote className="border-l-2 border-brand pl-6 font-serif text-[21px] leading-[1.5] text-ink">{boilerplate}</blockquote>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Company logo" lead="SVG files scale to any size without losing quality." />
        <ul className="mt-12 grid border-l border-t border-rule md:grid-cols-3">
          {[
            { file: "logo.svg", label: "Blue, for light backgrounds", dark: false },
            { file: "logo-white.svg", label: "White, for dark backgrounds", dark: true },
            { file: "mark.svg", label: "Mark only, for small spaces", dark: false, mark: true },
          ].map((v) => (
            <li key={v.file} className="flex flex-col border-b border-r border-rule">
              <div className={`flex h-48 items-center justify-center ${v.dark ? "bg-ink text-white" : "bg-white text-brand"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/dataplexor/${v.file}`} alt={`Dataplexor ${v.label.toLowerCase()}`} className={v.mark ? "h-16 w-16" : "h-10 w-auto"} />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-rule px-6 py-5">
                <span className="text-[15px] text-ink">{v.label}</span>
                <a href={`/brand/dataplexor/${v.file}`} download className={dl}>
                  SVG
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <SectionHead title="Product marks" lead="Each product has its own mark. Use it next to the product name, never on its own in running text." />
        <ul className="mt-12 grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.slug} className="flex flex-col border-b border-r border-rule">
              <div className="flex h-36 items-center justify-center bg-white px-6">
                <ProductLockup slug={p.slug} name={p.name} size="sm" />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-rule px-6 py-4">
                <span className="text-[14.5px] text-ink-soft">{p.tag}</span>
                <a href={`/brand/${p.slug}/mark.svg`} download={`${p.slug}-mark.svg`} className={dl}>
                  SVG
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h2 className="display display-2 lg:col-span-4">Using our brand</h2>
          <ul className="border-t border-rule lg:col-span-7 lg:col-start-6">
            {RULES.map((r) => (
              <li key={r} className="flex gap-3.5 border-b border-rule py-4 text-[17px] leading-relaxed text-ink">
                <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBanner
        title="Media and analyst inquiries"
        body={`Email ${email} with "Press" in the subject, or use the contact form. We reply within one business day.`}
        ctaLabel="Send a press inquiry"
        ctaHref="/company/contact?topic=Press%20%26%20media"
      />
    </>
  );
}
