import Link from "next/link";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/sections";

/**
 * Long-form policy page: compact hero, a sticky contents list on wide
 * screens, and the policy text in the shared prose style.
 */
export function LegalPage({
  title,
  updated,
  lead,
  sections,
  children,
  crumb = { name: "Legal", href: "/legal" },
}: {
  title: string;
  updated?: string;
  lead?: string;
  sections?: { id: string; title: string }[];
  children: React.ReactNode;
  crumb?: { name: string; href: string };
}) {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ name: "Home", href: "/" }, crumb, { name: title }]}
        title={title}
        lead={[lead, updated ? `Last updated ${updated}.` : ""].filter(Boolean).join(" ")}
      />
      <section className="border-t border-rule bg-white">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            {sections?.length ? (
              <nav aria-label="On this page" className="lg:col-span-3">
                <div className="lg:sticky lg:top-28">
                  <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-muted">On this page</p>
                  <ol className="mt-4 border-t border-rule">
                    {sections.map((s, i) => (
                      <li key={s.id} className="border-b border-rule">
                        <Link
                          href={`#${s.id}`}
                          className="flex gap-3 py-2.5 text-[14.5px] leading-snug text-ink-soft hover:text-brand"
                        >
                          <span className="figures w-5 flex-none text-muted">{String(i + 1).padStart(2, "0")}</span>
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              </nav>
            ) : null}
            <div className={`prose-dpx min-w-0 max-w-[46rem] ${sections?.length ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-9"}`}>
              {children}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/** Policy section heading with an anchor id that matches the contents list. */
export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28">
      {children}
    </h2>
  );
}
