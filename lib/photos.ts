/** Hero photography. Files live in public/photos; sources are listed in CREDITS.md there. */
export type Photo = { src: string; alt: string; width: number; height: number };

export const PHOTOS: Record<string, Photo> = {
  "home": {
    "src": "/photos/home.jpg",
    "alt": "A project team in discussion around a table",
    "width": 1800,
    "height": 1200
  },
  "solutions-data-analytics": {
    "src": "/photos/solutions-data-analytics.jpg",
    "alt": "A corridor between rows of server racks",
    "width": 1800,
    "height": 630
  },
  "solutions-ai": {
    "src": "/photos/solutions-ai.jpg",
    "alt": "A person writing equations on a whiteboard",
    "width": 1800,
    "height": 1201
  },
  "solutions-agentic-ai": {
    "src": "/photos/solutions-agentic-ai.jpg",
    "alt": "A man considering his move in a chess game against a robot arm",
    "width": 1800,
    "height": 1202
  },
  "solutions-app-building": {
    "src": "/photos/solutions-app-building.jpg",
    "alt": "Two engineers reviewing code on a laptop",
    "width": 1800,
    "height": 1202
  },
  "solutions-product-building": {
    "src": "/photos/solutions-product-building.jpg",
    "alt": "A team planning around a table covered in charts, seen from above",
    "width": 1800,
    "height": 1350
  },
  "industries": {
    "src": "/photos/industries.jpg",
    "alt": "Warehouse staff moving goods, seen from above",
    "width": 1800,
    "height": 1200
  },
  "industries-retail": {
    "src": "/photos/industries-retail.jpg",
    "alt": "Fresh produce on display in a supermarket",
    "width": 1800,
    "height": 1200
  },
  "industries-banking": {
    "src": "/photos/industries-banking.jpg",
    "alt": "A dense city financial district seen from the air",
    "width": 1800,
    "height": 1193
  },
  "industries-insurance": {
    "src": "/photos/industries-insurance.jpg",
    "alt": "Two people shaking hands across a desk",
    "width": 1800,
    "height": 1200
  },
  "industries-healthcare": {
    "src": "/photos/industries-healthcare.jpg",
    "alt": "A scientist looking through a microscope",
    "width": 1800,
    "height": 1200
  },
  "industries-manufacturing": {
    "src": "/photos/industries-manufacturing.jpg",
    "alt": "An engineer in a hard hat working on machinery",
    "width": 1800,
    "height": 1200
  },
  "industries-telecom-media": {
    "src": "/photos/industries-telecom-media.jpg",
    "alt": "A technician patching network cables into a switch",
    "width": 1800,
    "height": 1200
  },
  "products": {
    "src": "/photos/products.jpg",
    "alt": "An engineer working at a desk with several monitors",
    "width": 1800,
    "height": 1201
  },
  "products-plexusqual": {
    "src": "/photos/products-plexusqual.jpg",
    "alt": "A magnifying glass resting on printed charts",
    "width": 1800,
    "height": 1200
  },
  "products-plexuspact": {
    "src": "/photos/products-plexuspact.jpg",
    "alt": "A long aisle between warehouse racks of boxed goods",
    "width": 1800,
    "height": 1200
  },
  "products-plexuscore": {
    "src": "/photos/products-plexuscore.jpg",
    "alt": "A developer's desk with two monitors of code, seen from above",
    "width": 1800,
    "height": 1201
  },
  "products-plexusiq": {
    "src": "/photos/products-plexusiq.jpg",
    "alt": "Colleagues pointing at printed charts during a review",
    "width": 1800,
    "height": 1012
  },
  "products-nimblis": {
    "src": "/photos/products-nimblis.jpg",
    "alt": "Rows of network ports lit in blue",
    "width": 1800,
    "height": 1202
  },
  "products-caro": {
    "src": "/photos/products-caro.jpg",
    "alt": "A researcher holding sample vials in a laboratory",
    "width": 1800,
    "height": 1200
  },
  "services": {
    "src": "/photos/services.jpg",
    "alt": "Colleagues shaking hands across a meeting table",
    "width": 1800,
    "height": 1200
  },
  "insights": {
    "src": "/photos/insights.jpg",
    "alt": "A hand marking up printed charts with a pen",
    "width": 1800,
    "height": 1192
  },
  "about": {
    "src": "/photos/about.jpg",
    "alt": "A team gathered around a laptop",
    "width": 1800,
    "height": 1200
  },
  "leadership": {
    "src": "/photos/leadership.jpg",
    "alt": "A team meeting in a glass-walled conference room",
    "width": 1800,
    "height": 1202
  },
  "careers": {
    "src": "/photos/careers.jpg",
    "alt": "An open-plan office with desks and daylight",
    "width": 1800,
    "height": 1198
  },
  "contact": {
    "src": "/photos/contact.jpg",
    "alt": "A bright atrium lounge with people seated at tables",
    "width": 1800,
    "height": 1200
  }
};

/** Photo for a site path such as `/products/caro`; falls back to the section, then home. */
export function photoFor(path: string): Photo {
  const key = path.replace(/^\/+|\/+$/g, "").replace(/^company\//, "").replace(/\//g, "-") || "home";
  return PHOTOS[key] ?? PHOTOS[key.split("-")[0]] ?? PHOTOS.home;
}
