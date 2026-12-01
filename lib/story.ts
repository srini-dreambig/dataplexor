/**
 * The company narrative. The home page tells it in full; every other page
 * restates it in a narrower context. Order: the shift, what good looks like,
 * how we get you there, proof a buyer can check, and objections answered.
 */

export const SHIFT = {
  heading: "AI now acts on your data. That changes what a wrong number costs.",
  before: {
    label: "When people read the data",
    body: "A wrong number became a wrong chart. Someone noticed in a meeting, the teams reconciled, and the report was corrected next week.",
  },
  after: {
    label: "When agents and jobs act on it",
    body: "A wrong number becomes a wrong action: a price, a payment, an order or a clinical decision. It happens at machine speed, with no meeting in between.",
  },
  close:
    "The organizations that move ahead make trust a property of the system. Data is checked before anything reads it. Every metric means one thing. Every automated action has a person accountable for it.",
};

/** What good looks like: three pillars, each with the products that deliver it. */
export const PILLARS: {
  title: string;
  body: string;
  products: string[];
  practice?: { label: string; href: string };
}[] = [
  {
    title: "Check the data before anything reads it",
    body: "Tables, partner files and streams are checked at the point of use. A job or an agent learns whether data can be relied on before it acts, and the answer is kept as a record.",
    products: ["plexusqual", "plexuspact", "nimblis"],
    practice: { label: "Data & Analytics", href: "/solutions/data-analytics" },
  },
  {
    title: "Give every number one meaning",
    body: "Revenue, churn and margin are defined once. Dashboards, forecasts and plain-language questions all use the same definition, so two teams never bring two answers to one meeting.",
    products: ["plexusiq", "semora"],
    practice: { label: "Artificial Intelligence", href: "/solutions/ai" },
  },
  {
    title: "Let automation act, with a person accountable",
    body: "Agents propose and rehearse their changes. A named person approves them, and every step is recorded. Autonomy grows as the record shows it is safe.",
    products: ["plexuscore", "caro"],
    practice: { label: "Agentic AI", href: "/solutions/agentic-ai" },
  },
];

/** How we get you there: consulting and software on one path. */
export const PATH: {
  step: string;
  title: string;
  body: string;
  service: { label: string; href: string };
  products: string[];
}[] = [
  {
    step: "Assess",
    title: "Find where trust breaks",
    body: "We map the data, the decisions it feeds and the places where a wrong value would cost the most. You get a ranked plan with a priced first quarter.",
    service: { label: "Consulting & Advisory", href: "/services#consulting" },
    products: [],
  },
  {
    step: "Build",
    title: "Put the controls in the path of the data",
    body: "We build the platform, the metric definitions and the checks inside your environment, with your engineers working alongside ours.",
    service: { label: "Product & Platform Engineering", href: "/services#engineering" },
    products: ["plexusqual", "plexuspact", "plexusiq", "plexuscore"],
  },
  {
    step: "Run",
    title: "Watch it in production",
    body: "Streams, tables and agents are monitored against objectives you agree. Incidents arrive with a likely cause and a runbook.",
    service: { label: "Managed Data & AI", href: "/services#managed" },
    products: ["nimblis", "plexusqual"],
  },
  {
    step: "Scale",
    title: "Extend autonomy with evidence",
    body: "As the record shows which checks and agents can be trusted, more work moves to automation. Your team owns it, and we step back.",
    service: { label: "Agentic AI", href: "/solutions/agentic-ai" },
    products: ["plexuscore", "semora"],
  },
];

/** Proof a buyer can check without talking to us. */
export const PROOF: { title: string; body: string; href: string; link: string }[] = [
  {
    title: "Read the product's own words",
    body: "Each product page shows real output: the command a pipeline runs, the finding a reviewer signs, the message an approver reads.",
    href: "/products/plexusqual#how",
    link: "See PlexusQual's output",
  },
  {
    title: "Evaluate before you sign",
    body: "PlexusQual runs inside your network for ninety days with no signature, no license key and nothing sent back to us.",
    href: "/products/plexusqual#start",
    link: "Read the evaluation terms",
  },
  {
    title: "Know the price logic up front",
    body: "PlexusQual is priced by the tables you watch. The first 25 are free. Seats, connectors, data volume and agent calls are never charged.",
    href: "/products/plexusqual#facts",
    link: "See how it is priced",
  },
  {
    title: "Start small, on fixed terms",
    body: "Three fixed-scope first engagements, each with a duration, a price model, success criteria and deliverables you keep.",
    href: "/services#engage",
    link: "See the ways to start",
  },
];

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "What does Dataplexor do?",
    a: "We help enterprises run AI and analytics on data they can trust. We sell seven software products for checking data, defining metrics and governing automation, and we provide consulting to design, build and run the systems around them.",
  },
  {
    q: "Do we have to buy software to work with you, or consulting to use the software?",
    a: "Neither. Each product is sold on its own and runs on the platforms you already have. Consulting engagements use our products only where they save you time, and you can ask us to use other tools.",
  },
  {
    q: "Where does our data go?",
    a: "It stays in your environment. PlexusQual and PlexusCore are self-hosted, and Nimblis runs a read-only agent that only makes outbound connections. Consulting work happens in your cloud tenancy, under access you grant and revoke.",
  },
  {
    q: "How are the products priced?",
    a: "Each product has its own pricing unit, chosen so cost follows the value you get. PlexusQual, for example, is priced by tables watched, and the first 25 are free. We give a written quote after a walkthrough on your scenario.",
  },
  {
    q: "You are a young company. Why should we trust you?",
    a: "Judge what you can check. Run a product on your own data, read its output, review its security controls, and hold us to the success criteria of a fixed-scope first engagement. The people who scope the work are the people who do it.",
  },
];
