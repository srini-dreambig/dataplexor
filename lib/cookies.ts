/**
 * The single list of cookies this site can set. The Cookie Policy table is
 * generated from it, and the consent banner uses the same categories, so
 * the policy and the behavior cannot drift apart.
 */

export type CookieCategory = "necessary" | "analytics" | "marketing";

export type CookieInfo = {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  category: CookieCategory;
  /** Only set when the related service is switched on for this site. */
  conditional?: string;
};

export const CONSENT_COOKIE = "dpx_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_DAYS = 180;

export const CATEGORIES: {
  id: CookieCategory;
  name: string;
  description: string;
  required?: boolean;
}[] = [
  {
    id: "necessary",
    name: "Strictly necessary",
    description:
      "Keep the site secure and remember your cookie choices. These are always on because the site cannot work properly without them.",
    required: true,
  },
  {
    id: "analytics",
    name: "Analytics",
    description:
      "Count visits and see which pages are used, in aggregate, so we can improve the site. Off unless you turn them on.",
  },
  {
    id: "marketing",
    name: "Marketing",
    description:
      "Measure whether our advertising reaches the right businesses and show relevant ads on other sites. Off unless you turn them on.",
  },
];

export const COOKIES: CookieInfo[] = [
  {
    name: "dpx_consent",
    provider: "Dataplexor",
    purpose: "Stores your cookie choices so we do not ask again on every page.",
    duration: "180 days",
    category: "necessary",
  },
  {
    name: "dpx_admin_session",
    provider: "Dataplexor",
    purpose: "Keeps a content administrator signed in to the site's admin area. Never set for visitors.",
    duration: "12 hours",
    category: "necessary",
  },
  {
    name: "_ga",
    provider: "Google Analytics",
    purpose: "Distinguishes visitors so visits can be counted in aggregate.",
    duration: "2 years",
    category: "analytics",
    conditional: "Google Analytics",
  },
  {
    name: "_ga_<container-id>",
    provider: "Google Analytics",
    purpose: "Keeps the state of the current visit.",
    duration: "2 years",
    category: "analytics",
    conditional: "Google Analytics",
  },
  {
    name: "li_sugr, bcookie, lidc, UserMatchHistory, AnalyticsSyncHistory",
    provider: "LinkedIn",
    purpose: "Measure LinkedIn ad campaigns and match visits to LinkedIn members for ad reporting.",
    duration: "1 day to 1 year",
    category: "marketing",
    conditional: "the LinkedIn Insight Tag",
  },
  {
    name: "li_fat_id",
    provider: "LinkedIn",
    purpose: "Attributes visits from LinkedIn ads to later actions on this site.",
    duration: "30 days",
    category: "marketing",
    conditional: "the LinkedIn Insight Tag",
  },
];

export type Consent = {
  v: number;
  analytics: boolean;
  marketing: boolean;
  /** ISO time the choice was made */
  at: string;
};

export function encodeConsent(c: Consent): string {
  return [`v${c.v}`, `a${c.analytics ? 1 : 0}`, `m${c.marketing ? 1 : 0}`, `t${Math.floor(Date.parse(c.at) / 1000)}`].join(".");
}

export function decodeConsent(raw: string | undefined | null): Consent | null {
  if (!raw) return null;
  const m = /^v(\d+)\.a([01])\.m([01])\.t(\d+)$/.exec(raw);
  if (!m || Number(m[1]) !== CONSENT_VERSION) return null;
  return {
    v: Number(m[1]),
    analytics: m[2] === "1",
    marketing: m[3] === "1",
    at: new Date(Number(m[4]) * 1000).toISOString(),
  };
}
