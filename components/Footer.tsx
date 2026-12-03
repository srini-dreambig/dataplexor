import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { FOOTER_LINKS, type Product } from "@/lib/site";
import type { Settings } from "@/lib/content";

const SOCIAL_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  x: "X",
  github: "GitHub",
  youtube: "YouTube",
};

export function Footer({
  settings,
  products,
}: {
  settings: Settings;
  products: Product[];
}) {
  const columns = [
    ...FOOTER_LINKS.slice(0, 2),
    {
      heading: "Products",
      links: [
        ...products.map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
        { label: "All products", href: "/products" },
      ],
    },
    ...FOOTER_LINKS.slice(2),
  ];
  const social = Object.entries(settings.social).filter(([, url]) => url);

  return (
    <footer className="bg-ink text-white">
      <Container>
        {/* closing statement */}
        <div className="grid gap-10 border-b border-white/15 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <Link href="/" aria-label="Dataplexor home" className="inline-block text-white">
              <Logo
                idPrefix="ft"
                textClassName="text-[24px]"
                markClassName="h-9 w-9"
              />
            </Link>
            {settings.tagline ? (
              <p className="display display-3 mt-8 max-w-xl text-white/90">
                {settings.tagline}
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-white/55">
              Contact
            </p>
            <address className="mt-4 space-y-1.5 text-[16px] not-italic leading-relaxed text-white/80">
              {settings.contact.email ? (
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="block text-white underline-offset-4 hover:underline"
                >
                  {settings.contact.email}
                </a>
              ) : null}
              {settings.contact.phone ? <p>{settings.contact.phone}</p> : null}
              {settings.contact.address ? <p>{settings.contact.address}</p> : null}
            </address>
          </div>
        </div>

        {/* sitemap */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-3 lg:grid-cols-5"
        >
          {columns.map((group) => (
            <div key={group.heading}>
              <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-white/55">
                {group.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-white/85 underline-offset-4 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* legal */}
        <div className="flex flex-col gap-5 border-t border-white/15 py-7 text-[14px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {social.map(([key, url]) => (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  {SOCIAL_LABELS[key] ?? key}
                </a>
              </li>
            ))}
            {[
              ["Privacy", "/legal/privacy"],
              ["Terms", "/legal/terms"],
              ["Cookies", "/legal/cookies"],
              ["Your Privacy Choices", "/legal/privacy-choices"],
              ["Accessibility", "/legal/accessibility"],
              ["Legal", "/legal"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="underline-offset-4 hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="underline-offset-4 hover:text-white hover:underline">
                Cookie settings
              </CookieSettingsButton>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
