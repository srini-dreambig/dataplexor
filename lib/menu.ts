import { NAV } from "@/lib/site";
import type { CareersContent, Industry, Product, Solution } from "@/lib/site";
import type { SectionsContent } from "@/lib/sitecontent";

export type MenuLink = {
  label: string;
  href: string;
  description?: string;
  /** Product slug, when the row should carry that product's mark. */
  mark?: string;
};

/** The featured item in the right-hand column of a mega menu. */
export type MenuFocus = {
  kicker: string;
  title: string;
  meta?: string;
  href: string;
  cta: string;
  plate: { big: string; small?: string };
  /** Product slug, to show its mark on the plate. */
  mark?: string;
  /** Abstract render shown behind the plate. */
  image?: string;
};

export type Menu = {
  label: string;
  href?: string;
  /** Path prefixes that mark this menu as the current section. */
  match?: string[];
  items?: MenuLink[];
  connect?: { text: string; cta: { label: string; href: string } };
  focus?: MenuFocus;
};

function productFocus(product: Product | undefined): MenuFocus | undefined {
  if (!product) return undefined;
  return {
    kicker: product.tag,
    title: product.headline,
    href: `/products/${product.slug}`,
    cta: `Explore ${product.name}`,
    plate: { big: product.name, small: "Featured product" },
    mark: product.slug,
  };
}

function solutionFocus(solution: Solution | undefined): MenuFocus | undefined {
  if (!solution) return undefined;
  return {
    kicker: "Featured solution",
    title: solution.headline,
    href: `/solutions/${solution.slug}`,
    cta: `Explore ${solution.name}`,
    plate: { big: solution.name, small: "Solution" },
  };
}

function industryFocus(industry: Industry | undefined): MenuFocus | undefined {
  if (!industry) return undefined;
  return {
    kicker: "Featured industry",
    title: industry.statement,
    href: `/industries/${industry.slug}`,
    cta: `Explore ${industry.name.split(" & ")[0].toLowerCase()}`,
    plate: { big: industry.name, small: "Industry" },
  };
}

function offerFocus(offer: SectionsContent["entryOffers"][number] | undefined): MenuFocus | undefined {
  if (!offer) return undefined;
  const [length, ...terms] = offer.duration.split("·").map((part) => part.trim());
  return {
    kicker: terms.join(" · ") || "A way to start",
    title: offer.name,
    href: "/services#engage",
    cta: "See the ways to start",
    plate: { big: length, small: "A way to start" },
  };
}

function aboutFocus(): MenuFocus {
  return {
    kicker: "About us",
    title: "A data and AI firm run by the people who do the work.",
    href: "/company/about",
    cta: "Read about us",
    plate: { big: "Dataplexor", small: "Company" },
  };
}

function careersFocus(careers: CareersContent | undefined): MenuFocus | undefined {
  if (!careers) return undefined;
  const count = careers.openings.length;
  return {
    kicker: "Careers",
    title: count
      ? "We are hiring practitioners who want to stay close to the work."
      : "How we work, and what you can expect from us.",
    href: "/company/careers",
    cta: count ? "View open roles" : "Working here",
    plate: count
      ? { big: String(count).padStart(2, "0"), small: count === 1 ? "Open role" : "Open roles" }
      : { big: "Careers", small: "Company" },
  };
}

const CONNECT: Record<string, Menu["connect"]> = {
  Solutions: {
    text: "Not sure which of these fits? Tell us what you are trying to decide, build or fix and we will point you to the right people.",
    cta: { label: "Talk to our team", href: "/company/contact" },
  },
  Industries: {
    text: "Every sector has its own regulators, data and constraints. See how we work across the ones we know best.",
    cta: { label: "All industries", href: "/industries" },
  },
  Products: {
    text: "Would you like to see a product working on data that looks like yours? Ask for a walkthrough.",
    cta: { label: "Request a demo", href: "/company/contact" },
  },
  Services: {
    text: "Most engagements begin with a short, fixed-fee piece of work. See the three ways clients usually start.",
    cta: { label: "Ways to start", href: "/services#engage" },
  },
  Company: {
    text: "We hire practitioners who want to stay close to the work.",
    cta: { label: "View open roles", href: "/company/careers" },
  },
};

/** One abstract render per menu, behind its "In focus" plate. */
const PLATE_IMAGE: Record<string, string> = {
  Solutions: "/photos/render-navy-fan.jpg",
  Industries: "/photos/render-black-ribs.jpg",
  Products: "/photos/render-blue-spheres.jpg",
  Services: "/photos/render-green-disc.jpg",
  Company: "/photos/render-orange-form.jpg",
};

const MATCH: Record<string, string[]> = {
  Solutions: ["/solutions"],
  Industries: ["/industries"],
  Products: ["/products"],
  Services: ["/services"],
  Insights: ["/insights"],
  Company: ["/company"],
};

export type MenuSources = {
  products: Product[];
  solutions: Solution[];
  industries: Industry[];
  sections: SectionsContent;
  careers: CareersContent;
};

/**
 * Assemble the header menus: static sections from lib/site.ts, the product
 * list from the live catalogue, and an "In focus" item drawn from each
 * menu's own section, so no two menus feature the same thing.
 */
export function buildMenus({ products, solutions, industries, sections, careers }: MenuSources): Menu[] {
  const productsMenu: Menu = {
    label: "Products",
    items: [
      ...products.map((p) => ({
        label: p.name,
        href: `/products/${p.slug}`,
        description: p.tag,
        mark: p.slug,
      })),
      {
        label: "All products",
        href: "/products",
        description: "All seven products at a glance",
      },
    ],
  };

  const menus: Menu[] = [];
  for (const item of NAV) {
    menus.push({ label: item.label, href: item.href, items: item.items });
    if (item.label === "Industries") menus.push(productsMenu);
  }

  const focusFor: Record<string, MenuFocus | undefined> = {
    Solutions: solutionFocus(solutions.find((s) => s.slug === "agentic-ai") ?? solutions[0]),
    Industries: industryFocus(industries.find((i) => i.slug === "banking") ?? industries[0]),
    Products: productFocus(products[0]),
    Services: offerFocus(sections.entryOffers?.[0]),
    Company: aboutFocus(),
  };

  return menus.map((menu) => {
    const next: Menu = { ...menu, match: MATCH[menu.label], connect: CONNECT[menu.label] };
    if (!menu.items) return next;
    const focus = focusFor[menu.label];
    next.focus = focus ? { ...focus, image: PLATE_IMAGE[menu.label] } : undefined;
    return next;
  });
}
