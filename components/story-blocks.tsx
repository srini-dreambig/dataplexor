import { Container, Section } from "@/components/ui";
import type { Evidence, Scenario } from "@/lib/site";

/** The change and what is at stake, with optional sourced evidence. */
export function ShiftBlock({
  heading,
  body,
  evidence,
}: {
  heading: string;
  body: string[];
  evidence?: Evidence[];
}) {
  return (
    <Section>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <h2 className="display display-2 lg:col-span-6">{heading}</h2>
        <div className="space-y-5 text-[18px] leading-relaxed text-ink lg:col-span-5 lg:col-start-8 lg:pt-2">
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      {evidence?.length ? (
        <ul className="mt-10 grid border-t border-ink md:grid-cols-2">
          {evidence.map((e, i) => (
            <li
              key={e.text}
              className={`py-6 ${i ? "border-t border-rule md:border-l md:border-t-0 md:pl-8" : "md:pr-8"}`}
            >
              <p className="display text-[22px] leading-[1.3]">{e.text}</p>
              <p className="mt-3 text-[14.5px] text-muted">
                Source:{" "}
                <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
                  {e.source}
                </a>
              </p>
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}

/** A worked example, moment by moment. */
export function ScenarioBlock({ scenario }: { scenario: Scenario }) {
  return (
    <section className="border-t border-rule bg-tint">
      <Container className="py-14 lg:py-20">
        <h2 className="display display-2 max-w-4xl">{scenario.heading}</h2>
        <p className="mt-4 text-[15px] text-ink-soft">{scenario.label}</p>
        <ol className="mt-10 border-t border-ink">
          {scenario.moments.map((m) => (
            <li key={m.when} className="grid gap-x-12 gap-y-2 border-b border-rule py-6 md:grid-cols-12">
              <p className="display text-[22px] leading-tight text-brand md:col-span-4 lg:col-span-3">{m.when}</p>
              <p className="text-[18px] leading-relaxed text-ink md:col-span-8">{m.what}</p>
            </li>
          ))}
        </ol>
        {scenario.close ? <p className="display display-3 mt-10 max-w-3xl">{scenario.close}</p> : null}
      </Container>
    </section>
  );
}
