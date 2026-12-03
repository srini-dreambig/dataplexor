import productsSeed from "@/content/products-2026.json";
import solutionsSeed from "@/content/solutions-2026.json";
import industriesSeed from "@/content/industries-2026.json";
import aboutSeed from "@/content/about-2026b.json";

export type NavItem = {
  label: string;
  href?: string;
  items?: { label: string; href: string; description?: string }[];
};

export const NAV: NavItem[] = [
  {
    label: "Solutions",
    items: [
      {
        label: "Data & Analytics",
        href: "/solutions/data-analytics",
        description: "Platforms, governance and analytics you can trust",
      },
      {
        label: "Artificial Intelligence",
        href: "/solutions/ai",
        description: "Machine learning and generative AI in production",
      },
      {
        label: "Agentic AI",
        href: "/solutions/agentic-ai",
        description: "Autonomous agents with governed autonomy",
      },
      {
        label: "Application Building",
        href: "/solutions/app-building",
        description: "Cloud-native apps, platforms and modernization",
      },
      {
        label: "Product Building",
        href: "/solutions/product-building",
        description: "Zero-to-one and one-to-scale product engineering",
      },
    ],
  },
  {
    label: "Industries",
    items: [
      {
        label: "Retail & E-commerce",
        href: "/industries/retail",
        description: "Forecasting, personalization and agentic commerce",
      },
      {
        label: "Banking & Financial Services",
        href: "/industries/banking",
        description: "Governed AI and automation built for regulators",
      },
      {
        label: "Insurance",
        href: "/industries/insurance",
        description: "Underwriting intelligence and claims automation",
      },
      {
        label: "Healthcare & Life Sciences",
        href: "/industries/healthcare",
        description: "Interoperable data and clinically-aware AI",
      },
      {
        label: "Manufacturing & Supply Chain",
        href: "/industries/manufacturing",
        description: "Industrial data, predictive quality and uptime",
      },
      {
        label: "Telecom & Media",
        href: "/industries/telecom-media",
        description: "Customer value, network and service intelligence",
      },
      {
        label: "All industries",
        href: "/industries",
        description: "See how we work across sectors",
      },
    ],
  },
  {
    label: "Services",
    items: [
      {
        label: "Consulting & Advisory",
        href: "/services#consulting",
        description: "Strategy, architecture and operating models",
      },
      {
        label: "Product & Platform Engineering",
        href: "/services#engineering",
        description: "Build and modernize data and AI systems",
      },
      {
        label: "Managed Data & AI",
        href: "/services#managed",
        description: "Run, optimize and evolve what we build",
      },
      {
        label: "All services",
        href: "/services",
        description: "How we advise, build and run",
      },
    ],
  },
  { label: "Insights", href: "/insights" },
  {
    label: "Company",
    items: [
      { label: "About us", href: "/company/about", description: "Who we are and how we work" },
      { label: "Leadership", href: "/company/leadership", description: "The people accountable for the work" },
      { label: "Careers", href: "/company/careers", description: "Open roles and how we hire" },
      { label: "Trust Center", href: "/company/trust", description: "Security, privacy and responsible AI" },
      { label: "Press and brand", href: "/company/press", description: "Company facts, logos and media contact" },
      { label: "Contact", href: "/company/contact", description: "Start a conversation" },
    ],
  },
];

export type Cta = { label: string; href: string };

/**
 * A product's business story, told in order: what is at stake, a worked
 * scenario, the idea, how it works, what it does, who it is for, the facts a
 * security or procurement reviewer needs, and how to start.
 */
export type ProductStory = {
  problems: { heading: string; intro: string; items: { title: string; body: string }[] };
  whyNow?: string;
  scenario: Scenario;
  idea: { heading: string; body: string };
  pillars: { title: string; body: string }[];
  steps?: { heading: string; items: { title: string; body: string }[] };
  /** Real wording from the product. `cmd` is typed, `out` is shown, `dim` is supporting text. */
  specimen?: { title: string; caption: string; lines: { t: "cmd" | "out" | "dim"; text: string }[] };
  capabilityGroups: { heading: string; items: { title: string; body: string }[] }[];
  roles: { role: string; body: string }[];
  stack?: { heading: string; groups: { label: string; items: string }[] };
  trust?: { heading: string; items: { label: string; body: string }[] };
  start?: { heading: string; body: string; steps: string[] };
  /** A side-by-side with an overlapping product. */
  compare?: { heading: string; rows: { label: string; a: string; b: string }[] };
};

export type Product = {
  slug: string;
  name: string;
  tag: string;
  headline: string;
  summary: string;
  description: string;
  story?: ProductStory;
  faqs: Faq[];
  /** Plain statements of where the product fits and where it does not. */
  scope?: string[];
};

export const PRODUCTS: Product[] = productsSeed as unknown as Product[];

export type StoryMoment = { when: string; what: string };
export type Scenario = { label: string; heading: string; moments: StoryMoment[]; close?: string };
export type Evidence = { text: string; source: string; url: string };
export type Faq = { q: string; a: string };

/** A consulting practice, told as: the shift, what good looks like, what we do, an example, how to start. */
export type Solution = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  shift: { heading: string; body: string[] };
  evidence?: Evidence[];
  outcomes: { title: string; body: string }[];
  offers: { title: string; body: string; questions: string[] }[];
  products: string[];
  productNote: string;
  scenario: Scenario;
  start: string;
  technologies: string[];
  faqs: Faq[];
  relatedProduct?: string;
};

export const SOLUTIONS: Solution[] = solutionsSeed as unknown as Solution[];

/** An industry page, told in that sector's own vocabulary, standards and regulation. */
export type Industry = {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  shift: { heading: string; body: string[] };
  evidence?: Evidence[];
  segments: { name: string; body: string }[];
  useCases: { title: string; body: string; whyNow: string; standards: string }[];
  help: { kind: "product" | "solution"; slug: string; body: string }[];
  regulation: { name: string; jurisdiction: string; body: string }[];
  scenario: Scenario;
  faqs: Faq[];
  solutions: string[];
};

export const INDUSTRIES: Industry[] = industriesSeed as unknown as Industry[];

export const FOOTER_LINKS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Solutions",
    links: [
      { label: "Data & Analytics", href: "/solutions/data-analytics" },
      { label: "Artificial Intelligence", href: "/solutions/ai" },
      { label: "Agentic AI", href: "/solutions/agentic-ai" },
      { label: "Application Building", href: "/solutions/app-building" },
      { label: "Product Building", href: "/solutions/product-building" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Retail & E-commerce", href: "/industries/retail" },
      { label: "Banking & Financial Services", href: "/industries/banking" },
      { label: "Insurance", href: "/industries/insurance" },
      { label: "Healthcare & Life Sciences", href: "/industries/healthcare" },
      { label: "Manufacturing & Supply Chain", href: "/industries/manufacturing" },
      { label: "Telecom & Media", href: "/industries/telecom-media" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Consulting & Advisory", href: "/services#consulting" },
      { label: "Product & Platform Engineering", href: "/services#engineering" },
      { label: "Managed Data & AI", href: "/services#managed" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/company/about" },
      { label: "Leadership", href: "/company/leadership" },
      { label: "Careers", href: "/company/careers" },
      { label: "Trust Center", href: "/company/trust" },
      { label: "Press and brand", href: "/company/press" },
      { label: "Contact", href: "/company/contact" },
    ],
  },
];

export const ENTRY_OFFERS = [
  {
    name: "Data & AI Readiness Assessment",
    duration: "2 weeks · fixed fee",
    body: "A practitioner team maps your data estate, AI portfolio and operating model against where the value actually is.",
    deliverables: [
      "Estate and use-case inventory with honest feasibility scoring",
      "Value-ranked roadmap with costed next quarter",
      "Executive readout your board can act on",
    ],
    cta: "Book an assessment",
  },
  {
    name: "Proof-to-Production Pilot",
    duration: "6–10 weeks · milestone priced",
    body: "One high-value use case taken all the way to production — with the evaluation harness and runbook to operate it.",
    deliverables: [
      "Working system in your environment, not a demo",
      "Evaluation baseline and monitoring wired to release gates",
      "Skills transfer and a scale plan with real costs",
    ],
    cta: "Scope a pilot",
  },
  {
    name: "Architecture & AI Review",
    duration: "3 weeks · fixed fee",
    body: "An independent, evidence-based review of your platform or AI portfolio — for leaders who need the unvarnished picture.",
    deliverables: [
      "Findings benchmarked against your data, not averages",
      "Risk register and run-cost savings quantified",
      "Board-ready report with a sequenced fix plan",
    ],
    cta: "Request a review",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "They are the first team whose strategy actually compiled. The roadmap came with running code, and the running code came with our engineers trained to own it.",
    author: "Chief Technology Officer",
    org: "Global 500 retailer",
  },
  {
    quote:
      "Our regulator asked who built the agent audit trail — because it was better evidence than our manual process ever produced. That is a sentence I never expected to say.",
    author: "Chief Operating Officer",
    org: "European corporate bank",
  },
  {
    quote:
      "Half consultancy, half engineering team, fully accountable. Eighteen months later the platform they built is still getting faster and cheaper — and it is our people running it.",
    author: "Chief Data Officer",
    org: "Fortune 100 manufacturer",
  },
];

export const DELIVERY_PHASES = [
  {
    phase: "Weeks 0–2",
    title: "Discover & design",
    body: "Practitioners map your estate, workflows and constraints; the target design and first increment are agreed with the people who will live with them.",
  },
  {
    phase: "Weeks 2–6",
    title: "Build in your environment",
    body: "Cross-functional pod ships working software into your cloud from the first sprint — your engineers embedded, weekly demos, no surprise reveal.",
  },
  {
    phase: "Weeks 6–10",
    title: "Production & evidence",
    body: "The system goes live with evaluation, monitoring and runbooks; results are measured against the baseline we agreed, not asserted.",
  },
  {
    phase: "Week 10+",
    title: "Scale & transfer",
    body: "What works is industrialized across domains; skills transfer completes and — where you want it — our managed service takes the pager.",
  },
];

export type AboutContent = {
  facts?: { label: string; value: string }[];
  hero: { title: string; subtitle: string };
  mission: string;
  story: { paragraphs: string[] };
  stats: { value: string; label: string }[];
  timeline: { eyebrow: string; title: string; milestones: { year: string; event: string }[] };
  locations: { city: string; role: string; detail: string }[];
  values: { title: string; body: string }[];
  responsibleAi: { title: string; intro: string; commitments: string[] };
  dataHandling: { title: string; intro: string; commitments: string[] };
};

export const ABOUT: AboutContent = aboutSeed as unknown as AboutContent;

export type LeadershipContent = {
  hero: { title: string; subtitle: string };
  leaders: {
    name: string;
    role: string;
    bio: string;
    photo: string;
    linkedin: string;
  }[];
};

export const LEADERSHIP: LeadershipContent = {
  hero: {
    title: "The founding team",
    subtitle:
      "A team built by people with decades in the field. Everyone who leads at Dataplexor still works the craft they lead — on your engagement, not from a corner office.",
  },
  leaders: [
    { name: "Srinivas Rao", role: "Co-founder & Chief Executive Officer", bio: "Two decades in enterprise data and analytics. Srinivas founded Dataplexor to close the gap between data strategy and the systems that deliver it.", photo: "", linkedin: "" },
    { name: "Elena Vasquez", role: "Co-founder & Chief Technology Officer", bio: "Former principal engineer on planet-scale data infrastructure. Elena leads engineering and the architecture of the Plexus product family.", photo: "", linkedin: "" },
    { name: "Marcus Chen", role: "Co-founder & Chief AI Officer", bio: "Applied ML researcher turned builder. Marcus leads our AI and agentic practices, including evaluation methodology and AI safety standards.", photo: "", linkedin: "" },
    { name: "Priya Sharma", role: "Co-founder & Chief Consulting Officer", bio: "Priya leads advisory and delivery, bringing fifteen years of transformation experience across financial services and healthcare.", photo: "", linkedin: "" },
    { name: "David Okafor", role: "Co-founder & Chief Operating Officer", bio: "David runs global operations and managed services, with a background scaling technology services organizations across four continents.", photo: "", linkedin: "" },
    { name: "Anna Lindqvist", role: "Founding Partner, Research & Insights", bio: "Anna directs Dataplexor Research — the team behind our published insights, benchmarks and points of view.", photo: "", linkedin: "" },
  ],
};

export type CareersContent = {
  hero: { title: string; subtitle: string };
  benefits: { title: string; body: string }[];
  openings: {
    title: string;
    team: string;
    location: string;
    type: string;
    applyHref: string;
  }[];
  hiringProcess: { step: string; title: string; body: string }[];
};

export const CAREERS: CareersContent = {
  hero: {
    title: "Do the best work of your career on problems that matter",
    subtitle:
      "The most interesting problems in data and AI are not in a lab — they are in production, under real constraints, for people who depend on the answer. Join a team of practitioners with decades in the field, at a moment when everything is still being shaped, and do the best work of your career on problems that actually matter.",
  },
  benefits: [
    { title: "Work on the frontier", body: "Ship production AI and agentic systems most engineers only read about — with the guardrails to do it responsibly." },
    { title: "Practitioners lead", body: "Your managers still write code, run models and sit with clients. Career paths reward craft, not just headcount." },
    { title: "Flexible by design", body: "Remote-first with hubs in New Jersey, New York and London. Async-friendly, meeting-light." },
    { title: "Invest in you", body: "Annual learning budget, conference time, and 10% time for research and open source." },
    { title: "Own the upside", body: "Founding-stage equity for every early hire — join now and own a real piece of what we build." },
    { title: "Health, fully covered", body: "Comprehensive medical, dental and vision for you and your dependents, plus generous parental leave." },
  ],
  openings: [
    { title: "Senior Data Engineer", team: "Platform Engineering", location: "Green Brook, NJ / Remote", type: "Full-time", applyHref: "/company/contact" },
    { title: "Machine Learning Engineer", team: "AI Practice", location: "Remote (US/EU)", type: "Full-time", applyHref: "/company/contact" },
    { title: "Agentic Systems Engineer", team: "Agentic AI Practice", location: "Green Brook, NJ", type: "Full-time", applyHref: "/company/contact" },
    { title: "Principal Consultant, Data Strategy", team: "Consulting & Advisory", location: "New York / Remote", type: "Full-time", applyHref: "/company/contact" },
    { title: "Analytics Engineer", team: "PlexusIQ Product", location: "Remote (US)", type: "Full-time", applyHref: "/company/contact" },
    { title: "Engagement Manager", team: "Consulting & Advisory", location: "London", type: "Full-time", applyHref: "/company/contact" },
  ],
  hiringProcess: [
    { step: "01", title: "Intro conversation", body: "Thirty minutes with the hiring lead about your work, your goals and whether the role fits. No trick questions." },
    { step: "02", title: "Craft session", body: "A working session in your discipline — real problems from our practice, done together, not on a whiteboard from memory." },
    { step: "03", title: "Team round", body: "Meet the people you would work with, including someone outside your discipline. You interview us as much as we interview you." },
    { step: "04", title: "Offer & onboarding", body: "A clear offer with compensation transparency, and a first-quarter plan that puts you on real client work with a dedicated buddy." },
  ],
};
