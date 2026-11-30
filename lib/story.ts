import type { Industry, Product, Solution } from "@/lib/site";

/**
 * The site reads as one argument, from the gap between data and decisions
 * to the people who close it. Each section is a part of that argument, and
 * every page hands the reader on to the next one.
 */
export type StoryPart = { n: number; name: string };

const PARTS: { prefix: string; part: StoryPart }[] = [
  { prefix: "/solutions", part: { n: 2, name: "The work" } },
  { prefix: "/products", part: { n: 3, name: "The tools" } },
  { prefix: "/industries", part: { n: 4, name: "The setting" } },
  { prefix: "/services", part: { n: 5, name: "The engagement" } },
  { prefix: "/insights", part: { n: 6, name: "The thinking" } },
  { prefix: "/company", part: { n: 7, name: "The people" } },
];

export const PART_COUNT = 7;

export function partFor(path: string): StoryPart {
  return PARTS.find((p) => path.startsWith(p.prefix))?.part ?? { n: 1, name: "The gap" };
}

/** The five steps of the argument, shown on the home page. */
export const STORY_STEPS: {
  title: string;
  body: string;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Trust the data",
    body: "Nothing built on data is better than the data. So the first job is knowing, before anything reads a table or a file, whether it can be relied on.",
    links: [
      { label: "Data & Analytics", href: "/solutions/data-analytics" },
      { label: "PlexusQual", href: "/products/plexusqual" },
      { label: "PlexusPact", href: "/products/plexuspact" },
      { label: "Nimblis", href: "/products/nimblis" },
    ],
  },
  {
    title: "Build on it",
    body: "With a foundation people believe, models, metrics and pipelines can be built quickly, and every number means the same thing wherever it appears.",
    links: [
      { label: "Artificial Intelligence", href: "/solutions/ai" },
      { label: "PlexusCore", href: "/products/plexuscore" },
      { label: "PlexusIQ", href: "/products/plexusiq" },
      { label: "Semora", href: "/products/semora" },
    ],
  },
  {
    title: "Let it act, within limits",
    body: "Agents can take on real work once their permissions, approvals and stopping points are designed as carefully as the agents themselves.",
    links: [{ label: "Agentic AI", href: "/solutions/agentic-ai" }],
  },
  {
    title: "Keep the proof",
    body: "Every verdict, finding and change is recorded and signed by the system or the person responsible, so it can be shown to an auditor later.",
    links: [
      { label: "Caro", href: "/products/caro" },
      { label: "Banking", href: "/industries/banking" },
    ],
  },
  {
    title: "Leave your team in charge",
    body: "The work is finished when your people can run it without us. That shapes how we scope, build and hand over every engagement.",
    links: [
      { label: "Services", href: "/services" },
      { label: "About us", href: "/company/about" },
    ],
  },
];

export type StoryPage = { href: string; title: string; blurb: string };

/** Every page in reading order. */
export function storySequence(
  solutions: Solution[],
  products: Product[],
  industries: Industry[]
): StoryPage[] {
  return [
    { href: "/", title: "Dataplexor", blurb: "" },
    ...solutions.map((s) => ({
      href: `/solutions/${s.slug}`,
      title: s.name,
      blurb: s.statement,
    })),
    {
      href: "/products",
      title: "Products",
      blurb: "The problems we kept meeting in client work became software. This is the catalogue.",
    },
    ...products.map((p) => ({
      href: `/products/${p.slug}`,
      title: p.name,
      blurb: p.headline,
    })),
    {
      href: "/industries",
      title: "Industries",
      blurb: "The same work looks different under each sector's regulators, data and constraints.",
    },
    ...industries.map((i) => ({
      href: `/industries/${i.slug}`,
      title: i.name,
      blurb: i.statement,
    })),
    {
      href: "/services",
      title: "Services",
      blurb: "How an engagement is scoped, built and handed over, and the three small ways to begin.",
    },
    {
      href: "/insights",
      title: "Insights",
      blurb: "What we are learning along the way, written by the people doing the work.",
    },
    {
      href: "/company/about",
      title: "About us",
      blurb: "Why the firm exists, what we hold ourselves to, and how we handle your data.",
    },
    {
      href: "/company/leadership",
      title: "Leadership",
      blurb: "The people who scope an engagement are the people who deliver it. Meet them.",
    },
    {
      href: "/company/careers",
      title: "Careers",
      blurb: "The story continues with whoever joins next. See the roles that are open.",
    },
    {
      href: "/company/contact",
      title: "Contact",
      blurb: "The last page is yours. Tell us what you are trying to build.",
    },
  ];
}
