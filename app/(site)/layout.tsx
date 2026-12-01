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
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: settings.siteUrl,
    logo: `${settings.siteUrl}/logo.svg`,
    description: settings.description,
    email: settings.contact.email,
    telephone: settings.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.contact.address,
    },
    sameAs: Object.values(settings.social).filter(Boolean),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.siteName,
    url: settings.siteUrl,
    description: settings.description,
    publisher: { "@type": "Organization", name: settings.siteName },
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
      <div className="site flex min-h-full flex-1 flex-col">
        <Header menus={menus} />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} products={products} />
      </div>
    </>
  );
}
