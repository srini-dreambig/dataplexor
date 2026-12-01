import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { CtaBanner, DeliveryTimeline, EngageOptions, FaqSection, PageHero } from "@/components/sections";
import { ShiftBlock } from "@/components/story-blocks";
import { Arrow, Button, Section, SectionHead, TextLink } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Services & Consulting",
  description:
    "Dataplexor advises, builds and runs data and AI systems with one senior team, and starts every relationship with a fixed-scope first engagement.",
  path: "/services",
});

const SERVICES = [
  {
    id: "consulting",
    tag: "Advise",
    name: "Consulting & Advisory",
    statement: "Advice from the people who will build it.",
    body: "Strategy, architecture and operating-model work for data, analytics and AI. Every recommendation comes with the engineering judgment to say what it will take, and a reference implementation where it helps.",
    questions: [
      "Which AI use cases will pay back, and which depend on data we do not have yet?",
      "Should we consolidate our warehouse and lakehouse, and in what order?",
      "Who should own each data product, and how do we govern AI without slowing teams down?",
      "What would it cost to move a pilot into production, and what could go wrong?",
    ],
    products: [] as { label: string; href: string }[],
  },
  {
    id: "engineering",
    tag: "Build",
    name: "Product & Platform Engineering",
    statement: "We build the systems your strategy depends on.",
    body: "Data platforms, metric layers, AI services and agent workflows, built in your environment with your engineers working alongside ours. We use our own products where they save time, and other tools where they fit better.",
    questions: [
      "How do we put quality checks in front of the pipelines that feed finance and AI?",
      "How do we define revenue, churn and margin once and use them everywhere?",
      "How do we let an agent build pipelines without risking production?",
      "How do we take this model from a notebook to a monitored service?",
    ],
    products: [
      { label: "PlexusQual", href: "/products/plexusqual" },
      { label: "PlexusIQ", href: "/products/plexusiq" },
      { label: "PlexusCore", href: "/products/plexuscore" },
    ],
  },
  {
    id: "managed",
    tag: "Run",
    name: "Managed Data & AI",
    statement: "Systems improve in operation, or they decay.",
    body: "We operate data platforms, models and agents under service levels we agree with you: freshness, quality, model performance and cost. A roadmap of improvements is reviewed with you every quarter.",
    questions: [
      "Who is on call when a stream stalls or a model drifts at night?",
      "How do we know our models and agents are still performing as they did at launch?",
      "How do we keep platform cost under control as usage grows?",
    ],
    products: [
      { label: "Nimblis", href: "/products/nimblis" },
      { label: "PlexusQual", href: "/products/plexusqual" },
    ],
  },
];

const FAQS = [
  {
    q: "Do you only use your own products?",
    a: "No. We use them where they save you time and money, and we say when another tool fits better. You are never required to license our software to work with us.",
  },
  {
    q: "Who will actually do the work?",
    a: "The people who scope the engagement deliver it. You meet them before you sign, and they stay with the work through handover.",
  },
  {
    q: "Where does the work happen, and who can see our data?",
    a: "In your cloud tenancy, under access you grant for the engagement and revoke at handover. Your data does not move into our systems.",
  },
  {
    q: "What do we own at the end?",
    a: "Everything we build for you: code, documentation, runbooks and the skills to run it. Our products stay under their own license terms.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        path="/services"
        crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
        title="The plan, the build and the run, owned by one team."
        lead="Most data and AI programs fail in the handoffs: between the plan and the build, and between the pilot and the system that runs every night. We stay accountable from the first workshop to production."
        actions={
          <>
            <Button href="#engage">See the ways to start</Button>
            <Button href="/company/contact" variant="secondary">
              Book a 30-minute review
            </Button>
          </>
        }
        aside={
          <nav aria-label="Services">
            <ul className="grid lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <li key={s.id} className={`border-rule ${i ? "border-t lg:border-l lg:border-t-0" : ""}`}>
                  <a href={`#${s.id}`} className="group flex items-center justify-between gap-4 px-1 py-5 lg:px-8">
                    <span>
                      <span className="block text-[14px] font-medium text-brand">{s.tag}</span>
                      <span className="mt-1 block text-[18px] tracking-[-0.01em] text-ink group-hover:text-brand">
                        {s.name}
                      </span>
                    </span>
                    <Arrow className="h-4 w-4 rotate-90 text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <ShiftBlock
        heading="Most AI pilots stall between the demo and production."
        body={[
          "A pilot proves that a model can work on a clean sample. Production asks harder questions: whether the data feeding it is checked, who approves what it does, what happens when it drifts, and who is on call.",
          "Those questions fall between the strategy team, the engineers and the operations team. We answer them as one team, so nothing is handed over until it runs.",
        ]}
        evidence={[
          {
            text: "More than 60% of business buyers buy some form of trial, but only about a third plan to convert with the same provider.",
            source: "Forrester, State of Business Buying 2026",
            url: "https://www.forrester.com/blogs/state-of-business-buying-2026",
          },
        ]}
      />

      {SERVICES.map((service, i) => (
        <Section key={service.id} id={service.id} tone={i % 2 ? "white" : "paper"} className="scroll-mt-24">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[14px] font-medium text-brand">{service.tag}</p>
              <h2 className="display display-2 mt-3">{service.name}</h2>
              <p className="display display-3 mt-4 text-ink-soft">{service.statement}</p>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{service.body}</p>
              {service.products.length ? (
                <p className="mt-5 text-[15.5px] text-ink">
                  <span className="font-medium">Software we may bring: </span>
                  {service.products.map((p, j) => (
                    <span key={p.href}>
                      <Link href={p.href} className="text-brand underline-offset-4 hover:underline">
                        {p.label}
                      </Link>
                      {j < service.products.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[14px] font-medium text-muted">Questions this helps you answer</p>
              <ul className="mt-3 border-t border-rule">
                {service.questions.map((q) => (
                  <li key={q} className="flex gap-3.5 border-b border-rule py-4 text-[17px] leading-relaxed text-ink">
                    <span className="mt-[0.62em] h-1.5 w-1.5 flex-none bg-brand" aria-hidden />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      ))}

      <EngageOptions />

      <DeliveryTimeline />

      <Section>
        <SectionHead
          title="The people you will work with"
          lead="Every engagement is led by a founder and staffed by practitioners. You meet them before you sign."
          action={<TextLink href="/company/leadership">Meet the leadership</TextLink>}
        />
      </Section>

      <FaqSection faqs={FAQS} tone="white" />

      <CtaBanner
        title="Tell us what you are trying to build"
        body="A practitioner reads every message and replies within one business day."
        ctaLabel="Book a 30-minute review"
        secondary={{ label: "See the ways to start", href: "#engage" }}
      />
    </>
  );
}
