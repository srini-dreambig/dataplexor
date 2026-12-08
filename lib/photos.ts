/** Hero photography. Files live in public/photos; sources are listed in CREDITS.md there. */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** A 3D render rather than a photograph: shown at full colour, ungraded. */
  render?: boolean;
};

export const PHOTOS: Record<string, Photo> = {
  "home": {
    "src": "/photos/render-navy-fan.jpg",
    "alt": "Abstract render of a ribbed silver form fanning out against deep navy",
    "width": 2200,
    "height": 1238,
    "render": true
  },
  "solutions-data-analytics": {
    "src": "/photos/solutions-data-analytics.jpg",
    "alt": "A corridor between rows of server racks",
    "width": 1800,
    "height": 630
  },
  "solutions-ai": {
    "src": "/photos/solutions-ai-v2.jpg",
    "alt": "A person with lines of code projected across them",
    "width": 1800,
    "height": 1201
  },
  "solutions-agentic-ai": {
    "src": "/photos/render-green-disc.jpg",
    "alt": "Abstract render of a finely ribbed disc on dark green",
    "width": 2200,
    "height": 1238,
    "render": true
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
    "src": "/photos/render-orange-form.jpg",
    "alt": "Abstract render of a ribbed orange form floating on deep blue",
    "width": 2200,
    "height": 1238,
    "render": true
  },
  "products-plexusqual": {
    "src": "/photos/render-blue-spheres.jpg",
    "alt": "Abstract render of rows of blue glass spheres",
    "width": 2200,
    "height": 1238,
    "render": true
  },
  "products-plexuspact": {
    "src": "/photos/render-black-ribs.jpg",
    "alt": "Abstract render of polished black ribs curving into darkness",
    "width": 2200,
    "height": 1237,
    "render": true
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
    "src": "/photos/products-caro-v2.jpg",
    "alt": "Hands marking up printed charts beside a notebook",
    "width": 1800,
    "height": 1192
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
    "src": "/photos/render-green-disc.jpg",
    "alt": "Abstract render of a finely ribbed disc on dark green",
    "width": 2200,
    "height": 1238,
    "render": true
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
  },
  "insights-quality-gate-before-the-read": {
    "src": "/photos/insights-quality-gate-before-the-read.jpg",
    "alt": "A woman working on a laptop in a server room",
    "width": 1800,
    "height": 1202
  },
  "insights-partner-data-contracts": {
    "src": "/photos/insights-partner-data-contracts.jpg",
    "alt": "A team working together around a table with laptops and tablets, seen from above",
    "width": 1800,
    "height": 1201
  },
  "insights-ai-agents-production-writes": {
    "src": "/photos/insights-ai-agents-production-writes.jpg",
    "alt": "A developer working at a desk with several monitors of code",
    "width": 1800,
    "height": 1201
  },
  "insights-semantic-layer-one-definition": {
    "src": "/photos/insights-semantic-layer-one-definition.jpg",
    "alt": "Printed charts and a notebook beside a laptop",
    "width": 1800,
    "height": 1192
  },
  "insights-plain-language-questions-databricks": {
    "src": "/photos/insights-plain-language-questions-databricks.jpg",
    "alt": "A person using a laptop showing a line chart",
    "width": 1800,
    "height": 1201
  },
  "insights-silent-stream-stalls": {
    "src": "/photos/insights-silent-stream-stalls.jpg",
    "alt": "Fiber optic cables connected to network equipment",
    "width": 1800,
    "height": 1198
  },
  "insights-protocol-amendments-ich-m11": {
    "src": "/photos/insights-protocol-amendments-ich-m11.jpg",
    "alt": "A laboratory scientist in gloves holding sample vials",
    "width": 1800,
    "height": 1200
  },
  "insights-the-agentic-enterprise": {
    "src": "/photos/insights-the-agentic-enterprise.jpg",
    "alt": "A robotic hand reaching toward a human hand",
    "width": 1800,
    "height": 1200
  },
  "insights-governed-autonomy-agent-guardrails": {
    "src": "/photos/insights-governed-autonomy-agent-guardrails.jpg",
    "alt": "A robot arm handing a cup to a man in a suit",
    "width": 1800,
    "height": 1202
  },
  "insights-eu-ai-act-high-risk-deadline-playbook": {
    "src": "/photos/insights-eu-ai-act-high-risk-deadline-playbook.jpg",
    "alt": "A team planning around a table of documents, seen from above",
    "width": 1800,
    "height": 1125
  },
  "insights-iceberg-open-table-formats-lakehouse": {
    "src": "/photos/insights-iceberg-open-table-formats-lakehouse.jpg",
    "alt": "Lines of light forming a network",
    "width": 1800,
    "height": 1200
  },
  "insights-ai-in-retail-from-personalization-to-agents": {
    "src": "/photos/insights-ai-in-retail-from-personalization-to-agents.jpg",
    "alt": "A shopper choosing fruit in a supermarket",
    "width": 1800,
    "height": 1200
  },
  "insights-governed-agents-banking-auditability": {
    "src": "/photos/insights-governed-agents-banking-auditability.jpg",
    "alt": "A trader holding a phone with market charts",
    "width": 1800,
    "height": 1200
  },
  "insights-data-products-not-data-projects": {
    "src": "/photos/insights-data-products-not-data-projects.jpg",
    "alt": "A team working at laptops around a shared table, seen from above",
    "width": 1800,
    "height": 1201
  },
  "insights-evaluating-llms-in-production": {
    "src": "/photos/insights-evaluating-llms-in-production.jpg",
    "alt": "Code on a monitor behind a pair of glasses",
    "width": 1800,
    "height": 1350
  },
  "insights-modern-data-platform-blueprint": {
    "src": "/photos/insights-modern-data-platform-blueprint.jpg",
    "alt": "A close view of a computer motherboard",
    "width": 1200,
    "height": 1800
  },
  "insights-consulting-in-the-age-of-ai": {
    "src": "/photos/insights-consulting-in-the-age-of-ai.jpg",
    "alt": "Colleagues working through a problem at a meeting table",
    "width": 1800,
    "height": 1200
  },
  "legal": {
    "src": "/photos/render-black-ribs.jpg",
    "alt": "Abstract render of polished black ribs curving into darkness",
    "width": 2200,
    "height": 1237,
    "render": true
  },
  "trust": {
    "src": "/photos/render-green-disc.jpg",
    "alt": "Abstract render of a finely ribbed disc on dark green",
    "width": 2200,
    "height": 1238,
    "render": true
  },
  "press": {
    "src": "/photos/render-orange-form.jpg",
    "alt": "Abstract render of a ribbed orange form floating on deep blue",
    "width": 2200,
    "height": 1238,
    "render": true
  },
};

/** Photo for a site path such as `/products/caro`; falls back to the section, then home. */
export function photoFor(path: string): Photo {
  const key = path.replace(/^\/+|\/+$/g, "").replace(/^company\//, "").replace(/\//g, "-") || "home";
  return PHOTOS[key] ?? PHOTOS[key.split("-")[0]] ?? PHOTOS.home;
}
