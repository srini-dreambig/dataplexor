import { NAV } from "@/lib/site";
import type { Post } from "@/lib/content";
import type { Product } from "@/lib/site";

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

function postFocus(post: Post | undefined): MenuFocus | undefined {
  if (!post) return undefined;
  const d = new Date(post.date + "T00:00:00");
  return {
    kicker: post.category,
    title: post.title,
    meta: d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    href: `/insights/${post.slug}`,
    cta: "Read the article",
    plate: {
      big: `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}`,
      small: `Insights ${d.getFullYear()}`,
    },
  };
}

function productFocus(product: Product | undefined): MenuFocus | undefined {
  if (!product) return undefined;
  return {
    kicker: product.tag,
    title: product.headline,
    href: `/products/${product.slug}`,
    cta: `Explore ${product.name}`,
    plate: { big: product.name, small: "Product" },
    mark: product.slug,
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
    text: "We hire practitioners who want to stay close to the work. See the roles that are open now.",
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

/**
 * Assemble the header menus: static sections from lib/site.ts, the product
 * list from the live catalogue, and a different recent article "in focus"
 * for each menu.
 */
export function buildMenus(products: Product[], posts: Post[]): Menu[] {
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
        description: "The full catalogue at a glance",
      },
    ],
  };

  const sections: Menu[] = [];
  for (const item of NAV) {
    sections.push({ label: item.label, href: item.href, items: item.items });
    if (item.label === "Industries") sections.push(productsMenu);
  }

  let postIndex = 0;
  return sections.map((menu) => {
    const next: Menu = { ...menu, match: MATCH[menu.label], connect: CONNECT[menu.label] };
    if (!menu.items) return next;
    const focus =
      menu.label === "Products"
        ? productFocus(products[0])
        : postFocus(posts[postIndex++ % Math.max(posts.length, 1)]);
    next.focus = focus ? { ...focus, image: PLATE_IMAGE[menu.label] } : undefined;
    return next;
  });
}
