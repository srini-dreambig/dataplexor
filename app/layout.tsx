import type { Metadata } from "next";
import { Google_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/content";

const googleSans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(settings.siteUrl),
    title: {
      default: `${settings.siteName} | Production AI on data you can prove`,
      template: `%s | ${settings.siteName}`,
    },
    description: settings.description,
    applicationName: settings.siteName,
    authors: [{ name: settings.siteName, url: settings.siteUrl }],
    creator: settings.siteName,
    publisher: settings.siteName,
    formatDetection: { telephone: false },
    keywords: [
      "data analytics",
      "artificial intelligence",
      "agentic AI",
      "AI consulting",
      "data platform",
      "data engineering",
      "AI products",
      "Dataplexor",
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: settings.siteName,
      title: `${settings.siteName} | Production AI on data you can prove`,
      description: settings.description,
      url: settings.siteUrl,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.siteName} | Production AI on data you can prove`,
      description: settings.description,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
