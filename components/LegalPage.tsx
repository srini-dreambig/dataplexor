import { Container } from "@/components/ui";
import { PageHero } from "@/components/sections";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ name: "Home", href: "/" }, { name: "Legal" }, { name: title }]}
        title={title}
        lead={`Last updated ${updated}`}
      />
      <section className="bg-white">
        <Container className="py-16 lg:py-20">
          <div className="prose-dpx max-w-[46rem]">{children}</div>
        </Container>
      </section>
    </>
  );
}
