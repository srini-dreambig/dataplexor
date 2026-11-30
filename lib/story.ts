/**
 * The site reads as one argument, from the gap between data and decisions
 * to the people who close it. The home page sets it out in five steps.
 */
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
