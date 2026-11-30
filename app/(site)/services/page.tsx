import type { Metadata } from "next";
import { CellGrid, CtaBanner, DeliveryTimeline, EngageOptions, PageHero } from "@/components/sections";
import { Arrow, Button, Label, Section } from "@/components/ui";
import { StoryNext } from "@/components/story";

export const metadata: Metadata = {
  title: "Services & Consulting",
  description:
    "Dataplexor services: data & AI consulting and advisory, product and platform engineering, and managed data & AI operations.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  {
    id: "consulting",
    tag: "Advise",
    name: "Consulting & Advisory",
    statement: "Advice that survives contact with production.",
    intro:
      "Strategy, architecture and operating-model consulting for data, analytics and AI — delivered by people who build what they recommend. Every engagement ships with working reference implementations, not just slideware.",
    offerings: [
      {
        title: "Data & AI strategy",
        body: "Value-ranked roadmaps that connect data and AI investment to business outcomes, with feasibility scored by engineers.",
      },
      {
        title: "Architecture & tooling advisory",
        body: "Target-state architectures, platform selection and rationalization grounded in your workloads and economics.",
      },
      {
        title: "Operating model & governance",
        body: "Data-product operating models, governance frameworks and AI policy design that people actually follow.",
      },
      {
        title: "Due diligence & assessments",
        body: "Independent assessment of data estates, AI portfolios and engineering organizations for executives and investors.",
      },
    ],
  },
  {
    id: "engineering",
    tag: "Build",
    name: "Product & Platform Engineering",
    statement: "We build the systems your strategy depends on.",
    intro:
      "Full-lifecycle engineering of data platforms, analytics products, AI systems and agentic applications — from first commit to production launch, with your teams embedded throughout.",
    offerings: [
      {
        title: "Data platform engineering",
        body: "Warehouse-native models, pipelines and quality monitors, built and reviewed with our PlexusCore agentic data-engineering platform.",
      },
      {
        title: "Analytics & BI products",
        body: "Semantic layers, dashboards and embedded analytics designed around decisions, powered by PlexusIQ.",
      },
      {
        title: "AI & GenAI engineering",
        body: "RAG systems, fine-tuned models and ML services with evaluation harnesses wired into deployment.",
      },
      {
        title: "Agentic systems",
        body: "Autonomous agents with policy guardrails, complete decision logs and observability.",
      },
    ],
  },
  {
    id: "managed",
    tag: "Run",
    name: "Managed Data & AI",
    statement: "Systems improve in operation, or they decay.",
    intro:
      "We operate, optimize and evolve data and AI platforms as a managed service — with SLAs on freshness, quality, model performance and cost, and a roadmap that keeps compounding value.",
    offerings: [
      {
        title: "Platform operations",
        body: "24/7 monitoring, incident response and cost optimization for data platforms with published SLAs.",
      },
      {
        title: "ModelOps & agent operations",
        body: "Continuous evaluation, retraining and graduated-autonomy management for models and agent fleets.",
      },
      {
        title: "Data quality management",
        body: "Quality monitoring, contract enforcement and stewardship workflows run as a service.",
      },
      {
        title: "Continuous improvement",
        body: "A standing product roadmap: every quarter your platform gets faster, cheaper and more capable.",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        path={"/services"}
        crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
        label="Services & consulting"
        title="One team from strategy to run"
        lead="Most data and AI programmes fail in the handoffs: between the plan and the build, and between the pilot and the system that has to run every night. We advise, build and operate with one senior team that stays accountable throughout."
        actions={
          <>
            <Button href="/company/contact">Start a conversation</Button>
            <Button href="#engage" variant="secondary">
              Ways to start
            </Button>
          </>
        }
        aside={
          <nav aria-label="Services" className="border-t border-ink">
            <p className="border-b border-rule px-6 py-4 text-[13px] font-medium uppercase tracking-[0.09em] text-ink">
              On this page
            </p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id} className="border-b border-rule last:border-b-0">
                  <a href={`#${s.id}`} className="group flex items-center justify-between gap-4 px-6 py-4">
                    <span className="flex items-baseline gap-4">
                      <span className="w-14 text-[13px] font-medium uppercase tracking-[0.09em] text-brand">
                        {s.tag}
                      </span>
                      <span className="text-[17px] text-ink group-hover:text-brand">{s.name}</span>
                    </span>
                    <Arrow className="h-3.5 w-3.5 rotate-90 text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      {SERVICES.map((service, i) => (
        <Section key={service.id} id={service.id} tone={i % 2 === 1 ? "white" : "paper"}>
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Label rule={false}>
                {String(i + 1).padStart(2, "0")} · {service.tag}
              </Label>
              <h2 className="display display-2 mt-6">{service.name}</h2>
              <p className="display display-3 mt-5 text-brand">{service.statement}</p>
            </div>
            <p className="text-[18px] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8 lg:pt-12">
              {service.intro}
            </p>
          </div>
          <div className="mt-14">
            <CellGrid items={service.offerings} columns={4} />
          </div>
        </Section>
      ))}

      <DeliveryTimeline />

      <EngageOptions />

      <StoryNext path={"/services"} />

      <CtaBanner />
    </>
  );
}
