import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSettings } from "@/lib/content";
import { PageHero } from "@/components/sections";
import { Section, TextLink } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description:
    "Talk to Dataplexor about data platforms, AI and our products. A practitioner reads every message and replies within one business day.",
  path: "/company/contact",
});

const STEPS = [
  {
    title: "A reply within one business day",
    body: "A practitioner reads your message and comes back with questions.",
  },
  {
    title: "A 30-minute call",
    body: "You talk to the people who would do the work. We listen first.",
  },
  {
    title: "A written point of view",
    body: "Our honest read of your situation and a proposed first step, with scope and price.",
  },
];

export default async function ContactPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        path="/company/contact"
        compact
        crumbs={[{ name: "Home", href: "/" }, { name: "Company" }, { name: "Contact" }]}
        title="Tell us what you are trying to build"
        lead="Use the form or write to us directly. Either way a person reads it."
      />
      <Section>
        <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display display-3 border-b border-rule pb-5">Send a message</h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="display display-3 border-b border-rule pb-5">Contact details</h2>
            <dl>
              {settings.contact.email ? (
                <div className="border-b border-rule py-5">
                  <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">Email</dt>
                  <dd className="mt-2 text-[19px]">
                    <a
                      href={`mailto:${settings.contact.email}`}
                      className="text-brand underline-offset-4 hover:underline"
                    >
                      {settings.contact.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {settings.contact.phone ? (
                <div className="border-b border-rule py-5">
                  <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">Phone</dt>
                  <dd className="figures mt-2 text-[19px] text-ink">{settings.contact.phone}</dd>
                </div>
              ) : null}
              {settings.contact.address ? (
                <div className="border-b border-rule py-5">
                  <dt className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">Office</dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-ink">{settings.contact.address}</dd>
                </div>
              ) : null}
            </dl>

            <h2 className="display display-3 mt-12 border-b border-rule pb-5">What happens next</h2>
            <ol>
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-5 border-b border-rule py-5">
                  <span className="figures pt-0.5 text-[14px] text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[17px] font-medium text-ink">{step.title}</span>
                    <span className="mt-1.5 block text-[15.5px] leading-relaxed text-ink-soft">
                      {step.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <TextLink href="/company/careers">Looking for a role? See careers</TextLink>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
