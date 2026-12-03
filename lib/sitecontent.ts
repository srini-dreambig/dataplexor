import { readDoc } from "@/lib/storage";
import sectionsSeed from "@/content/sections-2026.json";
import {
  SOLUTIONS,
  INDUSTRIES,
  PRODUCTS,
  ABOUT,
  LEADERSHIP,
  CAREERS,
  type Solution,
  type Industry,
  type Product,
  type AboutContent,
  type LeadershipContent,
  type CareersContent,
} from "@/lib/site";

/**
 * Editable page content. Each document is stored in the content backend
 * (Neon in production, content/*.json locally), seeded from the coded
 * defaults in lib/site.ts, and manageable from /admin without code.
 */

export type SectionsContent = {
  testimonials: { quote: string; author: string; org: string }[];
  entryOffers: {
    name: string;
    duration: string;
    body: string;
    deliverables: string[];
    success?: string;
    cta: string;
  }[];
  deliveryPhases: { phase: string; title: string; body: string }[];
};

const DEFAULT_SECTIONS: SectionsContent = {
  testimonials: [],
  entryOffers: sectionsSeed.entryOffers,
  deliveryPhases: sectionsSeed.deliveryPhases,
};

export async function getSolutions(): Promise<Solution[]> {
  return readDoc<Solution[]>("solutions-2026", SOLUTIONS);
}

export async function getSolution(slug: string): Promise<Solution | undefined> {
  return (await getSolutions()).find((s) => s.slug === slug);
}

export async function getIndustries(): Promise<Industry[]> {
  return readDoc<Industry[]>("industries-2026", INDUSTRIES);
}

export async function getIndustry(slug: string): Promise<Industry | undefined> {
  return (await getIndustries()).find((i) => i.slug === slug);
}

export async function getProducts(): Promise<Product[]> {
  return readDoc<Product[]>("products-2026", PRODUCTS);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getSections(): Promise<SectionsContent> {
  return readDoc<SectionsContent>("sections-2026", DEFAULT_SECTIONS);
}

export async function getAbout(): Promise<AboutContent> {
  return readDoc<AboutContent>("about-2026b", ABOUT);
}

export async function getLeadership(): Promise<LeadershipContent> {
  return readDoc<LeadershipContent>("leadership-2026", LEADERSHIP);
}

export async function getCareers(): Promise<CareersContent> {
  return readDoc<CareersContent>("careers-2026", CAREERS);
}

/** Documents editable through the generic admin content API. */
export const EDITABLE_DOCS = {
  "solutions-2026": { kind: "array" as const, label: "Solutions" },
  "industries-2026": { kind: "array" as const, label: "Industries" },
  "products-2026": { kind: "array" as const, label: "Products" },
  "sections-2026": { kind: "object" as const, label: "Shared sections" },
  "about-2026b": { kind: "object" as const, label: "About page" },
  "leadership-2026": { kind: "object" as const, label: "Leadership & team" },
  "careers-2026": { kind: "object" as const, label: "Careers & job postings" },
};
