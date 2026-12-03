import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getSettings } from "@/lib/content";
import {
  getCareers,
  getIndustries,
  getProducts,
  getSections,
  getSolutions,
} from "@/lib/sitecontent";
import { buildMenus } from "@/lib/menu";
import { CookieConsent } from "@/components/CookieConsent";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, products, solutions, industries, sections, careers] = await Promise.all([
    getSettings(),
    getProducts(),
    getSolutions(),
    getIndustries(),
    getSections(),
    getCareers(),
  ]);
  const menus = buildMenus({ products, solutions, industries, sections, careers });
  const base = settings.siteUrl.replace(/\/$/, "");
  // "#255 US Highway 22 E, STE #1, Green Brook, NJ 08812" -> structured parts
  const addr = settings.contact.address.match(/^(.*),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5}(?:-\d{4})?)$/);
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: settings.siteName,
    url: `${base}/`,
    logo: { "@type": "ImageObject", url: `${base}/icon-512.png`, width: 512, height: 512 },
    image: `${base}/og.png`,
    description: settings.description,
    ...(settings.contact.email ? { email: settings.contact.email } : {}),
    ...(settings.contact.phone ? { telephone: settings.contact.phone } : {}),
    ...(settings.contact.address
      ? {
          address: addr
            ? {
                "@type": "PostalAddress",
                streetAddress: addr[1],
                addressLocality: addr[2],
                addressRegion: addr[3],
                postalCode: addr[4],
                addressCountry: "US",
              }
            : { "@type": "PostalAddress", streetAddress: settings.contact.address },
        }
      : {}),
    ...(settings.contact.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            email: settings.contact.email,
            url: `${base}/company/contact`,
            availableLanguage: "English",
          },
        }
      : {}),
    sameAs: Object.values(settings.social).filter(Boolean),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: settings.siteName,
    alternateName: ["Dataplexor Inc.", "dataplexor.com"],
    url: `${base}/`,
    description: settings.description,
    inLanguage: "en-US",
    publisher: { "@id": `${base}/#organization` },
  };

  // The main sections, listed for search engines choosing sitelinks
  const navJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Main sections",
    itemListElement: [
      ["Products", "/products"],
      ["Services & Consulting", "/services"],
      ["Industries", "/industries"],
      ["Insights", "/insights"],
      ["About Us", "/company/about"],
      ["Careers", "/company/careers"],
      ["Contact Us", "/company/contact"],
    ].map(([name, path], i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name,
      url: `${base}${path}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(navJsonLd) }}
      />
      <div className="site flex min-h-full flex-1 flex-col">
        <Header menus={menus} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} products={products} />
        <CookieConsent />
      </div>
    </>
  );
}
