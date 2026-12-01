import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button, Container } from "@/components/ui";
import { getSettings } from "@/lib/content";
import {
  getCareers,
  getIndustries,
  getProducts,
  getSections,
  getSolutions,
} from "@/lib/sitecontent";
import { buildMenus } from "@/lib/menu";

const PLACES = [
  { label: "Solutions", href: "/solutions/data-analytics" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/company/contact" },
];

export default async function NotFound() {
  const [settings, products, solutions, industries, sections, careers] = await Promise.all([
    getSettings(),
    getProducts(),
    getSolutions(),
    getIndustries(),
    getSections(),
    getCareers(),
  ]);
  const menus = buildMenus({ products, solutions, industries, sections, careers });

  return (
    <div className="site flex min-h-full flex-1 flex-col">
      <Header menus={menus} />
      <main className="flex-1 bg-white">
        <Container className="py-20 lg:py-28">
          <p className="text-[15px] text-muted">Error 404</p>
          <h1 className="display display-1 mt-4 max-w-3xl">We could not find that page.</h1>
          <p className="mt-7 max-w-xl text-[19px] leading-relaxed text-ink-soft">
            It may have moved, or the address may be mistyped. These are good places to start again.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
            {PLACES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-brand underline-offset-4 hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/">Back to home</Button>
          </div>
        </Container>
      </main>
      <Footer settings={settings} products={products} />
    </div>
  );
}
