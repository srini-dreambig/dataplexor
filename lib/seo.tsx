import type { Metadata } from "next";
import React from "react";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbList(
  siteUrl: string,
  items: { name: string; path: string }[]
) {
  const base = siteUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

const SITE = "Dataplexor";

/** Trim to a search-snippet length, preferring whole sentences. */
export function snippet(text: string, max = 158): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const sentences = t.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out = (out + s).trim() + " ";
  }
  out = out.trim();
  if (out.length >= 110) return out;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

/**
 * Per-page metadata: title, description, canonical URL and a sharing card
 * (Open Graph and X) that carries this page's own title, text and image.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  absoluteTitle,
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  article?: { publishedTime: string; authors: string[] };
}): Metadata {
  const desc = snippet(description);
  const full = absoluteTitle ? title : `${title} | ${SITE}`;
  const images = [image ? { url: image, alt: title } : { url: "/og.png", width: 1200, height: 630, alt: SITE }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      siteName: SITE,
      locale: "en_US",
      title: full,
      description: desc,
      url: path,
      images,
      ...(article ? { publishedTime: article.publishedTime, authors: article.authors } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description: desc, images: images.map((i) => i.url) },
  };
}
