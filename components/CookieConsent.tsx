"use client";

import Link from "next/link";
import { Container } from "@/components/ui";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CATEGORIES,
  COOKIES,
  CONSENT_COOKIE,
  CONSENT_DAYS,
  CONSENT_VERSION,
  decodeConsent,
  encodeConsent,
  type Consent,
} from "@/lib/cookies";

/* ------------------------------------------------------------------ */
/* Consent store, shared by the banner, the scripts and the policy page */
/* ------------------------------------------------------------------ */

export const OPEN_EVENT = "dpx:open-consent";
export const CHANGE_EVENT = "dpx:consent-change";

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const LINKEDIN_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "";

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  return decodeConsent(raw ? decodeURIComponent(raw) : null);
}

export function gpcEnabled(): boolean {
  return typeof navigator !== "undefined" && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

/** Remove first-party cookies a category may have set, on this host and the parent domain. */
function clearCookies(prefixes: string[]) {
  const host = location.hostname;
  const parts = host.split(".");
  const domains = ["", host, parts.length > 1 ? `.${parts.slice(-2).join(".")}` : host];
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0];
    if (!prefixes.some((p) => name === p || name.startsWith(p))) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`;
    }
  }
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }) {
  const before = readConsent();
  const consent: Consent = {
    v: CONSENT_VERSION,
    analytics: choice.analytics,
    marketing: choice.marketing && !gpcEnabled(),
    at: new Date().toISOString(),
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(encodeConsent(consent))}; Max-Age=${
    CONSENT_DAYS * 86400
  }; Path=/; SameSite=Lax${secure}`;

  const withdrew =
    (before?.analytics && !consent.analytics) || (before?.marketing && !consent.marketing);
  if (!consent.analytics) clearCookies(["_ga", "_gid", "_gat"]);
  if (!consent.marketing) clearCookies(["li_", "_gcl", "lms_", "AnalyticsSyncHistory", "UserMatchHistory"]);
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: consent }));
  // Scripts that already ran cannot be unloaded; a reload makes the withdrawal take effect at once.
  if (withdrew) location.reload();
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/* ------------------------------------------------------------------ */
/* Scripts that only load after consent                                */
/* ------------------------------------------------------------------ */

function loadScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; _linkedin_partner_id?: string; _linkedin_data_partner_ids?: string[] };

function applyConsent(c: Consent | null) {
  const w = window as GtagWindow;
  if (GA_ID && c?.analytics) {
    w.dataLayer = w.dataLayer || [];
    if (!w.gtag) {
      w.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: c.marketing ? "granted" : "denied",
        ad_user_data: c.marketing ? "granted" : "denied",
        ad_personalization: c.marketing ? "granted" : "denied",
      });
      w.gtag("js", new Date());
      w.gtag("config", GA_ID, { anonymize_ip: true });
      loadScript("dpx-ga", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
    } else {
      w.gtag("consent", "update", {
        ad_storage: c.marketing ? "granted" : "denied",
        ad_user_data: c.marketing ? "granted" : "denied",
        ad_personalization: c.marketing ? "granted" : "denied",
      });
    }
  }
  if (LINKEDIN_ID && c?.marketing) {
    w._linkedin_partner_id = LINKEDIN_ID;
    w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
    if (!w._linkedin_data_partner_ids.includes(LINKEDIN_ID)) w._linkedin_data_partner_ids.push(LINKEDIN_ID);
    loadScript("dpx-li", "https://snap.licdn.com/li.lms-analytics/insight.min.js");
  }
}

/* ------------------------------------------------------------------ */
/* Banner and preferences dialog                                        */
/* ------------------------------------------------------------------ */

function Switch({
  checked,
  disabled,
  onChange,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-7 w-12 flex-none items-center rounded-full transition-colors ${
        checked ? "bg-brand" : "bg-sand-deep"
      } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

const btn =
  "inline-flex h-11 items-center justify-center px-5 text-[15px] font-medium tracking-[-0.01em] transition-colors";

export function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [gpc, setGpc] = useState(false);
  // The saved choice in force, as opposed to the switches being edited in the dialog
  const [active, setActive] = useState<Consent | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const c = readConsent();
    setGpc(gpcEnabled());
    setAnalytics(c?.analytics ?? false);
    setMarketing(c?.marketing ?? false);
    setBanner(!c);
    setReady(true);
    setActive(c);
    applyConsent(c);

    const open = () => {
      const cur = readConsent();
      setAnalytics(cur?.analytics ?? false);
      setMarketing(cur?.marketing ?? false);
      returnFocus.current = document.activeElement as HTMLElement | null;
      setDialog(true);
    };
    const change = (e: Event) => {
      const next = (e as CustomEvent<Consent>).detail;
      setActive(next);
      applyConsent(next);
    };
    window.addEventListener(OPEN_EVENT, open);
    window.addEventListener(CHANGE_EVENT, change);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener(CHANGE_EVENT, change);
    };
  }, []);

  const close = useCallback(() => {
    setDialog(false);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!dialog) return;
    const el = dialogRef.current;
    el?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && el) {
        const f = Array.from(el.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [dialog, close]);

  function decide(choice: { analytics: boolean; marketing: boolean }) {
    saveConsent(choice);
    setAnalytics(choice.analytics);
    setMarketing(choice.marketing && !gpc);
    setBanner(false);
    setDialog(false);
  }

  if (!ready) return null;

  const services: Record<string, string> = {
    analytics: ["Vercel Web Analytics", "Vercel Speed Insights", GA_ID ? "Google Analytics" : ""].filter(Boolean).join(", "),
    marketing: LINKEDIN_ID ? "LinkedIn Insight Tag" : "",
  };

  return (
    <>
      {active?.analytics ? (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      ) : null}
      {banner && !dialog ? (
        <div
          role="region"
          aria-label="Cookie choices"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-ink bg-white shadow-[0_-18px_40px_-24px_rgba(12,14,20,0.35)]"
        >
          <Container className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:gap-10 lg:py-6">
            <div className="flex-1">
              <p className="text-[16px] font-medium text-ink">Your cookie choices</p>
              <p className="mt-1.5 max-w-[52rem] text-[14.5px] leading-relaxed text-ink-soft">
                We use strictly necessary cookies to run this site. With your permission we would also use
                analytics cookies to improve it and marketing cookies to measure our advertising. Nothing
                optional is set until you choose. See our{" "}
                <Link href="/legal/cookies" className="text-brand underline underline-offset-2">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={() => decide({ analytics: false, marketing: false })} className={`${btn} border border-ink bg-white text-ink hover:bg-tint`}>
                Reject all
              </button>
              <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className={`${btn} bg-brand text-white hover:bg-brand-dark`}>
                Accept all
              </button>
              <button
                type="button"
                onClick={() => {
                  returnFocus.current = document.activeElement as HTMLElement | null;
                  setDialog(true);
                }}
                className={`${btn} px-3 text-ink underline underline-offset-4 hover:text-brand`}
              >
                Manage choices
              </button>
            </div>
          </Container>
        </div>
      ) : null}

      {dialog ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/55 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dpx-consent-title"
            className="menu-in max-h-[92vh] w-full max-w-[40rem] overflow-y-auto bg-white"
          >
            <div className="flex items-start justify-between gap-6 border-b border-rule px-6 pb-5 pt-6 sm:px-8">
              <div>
                <h2 id="dpx-consent-title" className="display display-3">
                  Cookie settings
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                  Choose which cookies we may use. You can change this at any time from the Cookie settings link at the
                  foot of every page.
                </p>
              </div>
              <button type="button" onClick={close} aria-label="Close cookie settings" className="-mr-2 inline-flex h-10 w-10 flex-none items-center justify-center text-ink hover:bg-tint">
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>

            <ul className="px-6 sm:px-8">
              {CATEGORIES.map((cat) => {
                const on = cat.required ? true : cat.id === "analytics" ? analytics : marketing && !gpc;
                const locked = cat.required || (cat.id === "marketing" && gpc);
                return (
                  <li key={cat.id} className="flex gap-6 border-b border-rule py-5">
                    <div className="flex-1">
                      <p className="text-[16px] font-medium text-ink">
                        {cat.name}
                        {cat.required ? <span className="ml-2 text-[13px] font-normal text-muted">Always on</span> : null}
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">{cat.description}</p>
                      {!cat.required ? (
                        <p className="mt-1.5 text-[13.5px] text-muted">
                          {services[cat.id] ? `Used by: ${services[cat.id]}` : "No service in this category is switched on at the moment."}
                        </p>
                      ) : null}
                      <CookieList category={cat.id} />
                      {cat.id === "marketing" && gpc ? (
                        <p className="mt-1.5 text-[13.5px] text-brand">
                          Your browser sends a Global Privacy Control signal, so marketing cookies stay off.
                        </p>
                      ) : null}
                    </div>
                    <Switch
                      label={cat.name}
                      checked={on}
                      disabled={locked}
                      onChange={(v) => (cat.id === "analytics" ? setAnalytics(v) : setMarketing(v))}
                    />
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center gap-2.5 px-6 py-6 sm:px-8">
              <button type="button" onClick={() => decide({ analytics, marketing })} className={`${btn} bg-ink text-white hover:bg-brand`}>
                Save my choices
              </button>
              <button type="button" onClick={() => decide({ analytics: false, marketing: false })} className={`${btn} border border-ink bg-white text-ink hover:bg-tint`}>
                Reject all
              </button>
              <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className={`${btn} bg-brand text-white hover:bg-brand-dark`}>
                Accept all
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** Expandable list of the cookies and services behind a category. */
function CookieList({ category }: { category: string }) {
  const items = COOKIES.filter(
    (c) =>
      c.category === category &&
      (!c.conditional || (c.provider === "Google Analytics" ? GA_ID : c.provider === "LinkedIn" ? LINKEDIN_ID : true)),
  );
  const cookieless = category === "analytics";
  if (!items.length && !cookieless) return null;
  return (
    <details className="group mt-2.5">
      <summary className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-brand">
        <span className="group-open:hidden">Show details</span>
        <span className="hidden group-open:inline">Hide details</span>
        <svg viewBox="0 0 12 12" className="h-3 w-3 transition-transform group-open:rotate-180" aria-hidden>
          <path d="M2 4.25 6 8l4-3.75" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </summary>
      <ul className="mt-3 border-t border-rule">
        {cookieless ? (
          <li className="border-b border-rule py-2.5 text-[13.5px] leading-relaxed text-ink-soft">
            <span className="font-medium text-ink">Vercel Web Analytics and Speed Insights</span> (Vercel). Count page
            views and measure page speed without cookies or cross-site tracking.
          </li>
        ) : null}
        {items.map((c) => (
          <li key={c.name} className="border-b border-rule py-2.5 text-[13.5px] leading-relaxed text-ink-soft">
            <span className="font-mono text-[12.5px] text-ink">{c.name}</span> ({c.provider}, {c.duration}). {c.purpose}
          </li>
        ))}
      </ul>
    </details>
  );
}

/** A button that reopens the preferences dialog, for the footer and policy pages. */
export function CookieSettingsButton({ className = "", children = "Cookie settings" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {children}
    </button>
  );
}

/** Shows the visitor's current choice on the Cookie Policy page. */
export function ConsentStatus() {
  const [c, setC] = useState<Consent | null | undefined>(undefined);
  useEffect(() => {
    setC(readConsent());
    const f = (e: Event) => setC((e as CustomEvent<Consent>).detail);
    window.addEventListener(CHANGE_EVENT, f);
    return () => window.removeEventListener(CHANGE_EVENT, f);
  }, []);
  if (c === undefined) return null;
  const on = (b: boolean) => (b ? "allowed" : "not allowed");
  return (
    <p className="text-[16px] text-ink">
      {c
        ? `Your current choice: analytics ${on(c.analytics)}, marketing ${on(c.marketing)}. Saved ${new Date(c.at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}.`
        : "You have not made a choice yet, so only strictly necessary cookies are in use."}
    </p>
  );
}

/** One-click opt-out of targeted advertising, keeping the analytics choice as it is. */
export function OptOutButton({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const c = readConsent();
    if ((c && !c.marketing) || gpcEnabled()) setDone(true);
  }, []);
  return (
    <button
      type="button"
      disabled={done}
      onClick={() => {
        saveConsent({ analytics: readConsent()?.analytics ?? false, marketing: false });
        setDone(true);
      }}
      className={className}
    >
      {done ? "You have opted out on this browser" : "Opt out of targeted advertising"}
    </button>
  );
}
