import Link from "next/link";
import React from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

/** Straight arrow used in buttons and row links. */
export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Kept under its old name for the admin area. */
export const ArrowIcon = Arrow;

/** Square arrow tile that sits at the end of a list row. */
export function ArrowBox({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span
      className={`arrow-box ${size === "sm" ? "h-9 w-9" : "h-11 w-11"}`}
      aria-hidden
    >
      <Arrow className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"} />
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "inverse" | "outline-inverse";

const BUTTON_STYLES: Record<ButtonVariant, { base: string; box: string }> = {
  primary: {
    base: "bg-brand text-white hover:bg-brand-dark",
    box: "bg-brand-dark text-white group-hover:bg-ink",
  },
  secondary: {
    base: "bg-sand-deep text-ink hover:bg-rule",
    box: "bg-ink text-white",
  },
  inverse: {
    base: "bg-white text-ink hover:bg-tint",
    box: "bg-brand text-white",
  },
  "outline-inverse": {
    base: "border border-white/35 text-white hover:border-white",
    box: "bg-white/12 text-white group-hover:bg-white group-hover:text-ink",
  },
};

export function buttonClasses(variant: ButtonVariant = "primary", size: "md" | "sm" = "md") {
  const s = BUTTON_STYLES[variant];
  return {
    base: `group inline-flex items-center justify-between font-medium tracking-[-0.01em] transition-colors duration-150 ${
      size === "sm" ? "h-11 gap-3 pl-4 pr-1.5 text-[15px]" : "h-[52px] gap-4 pl-5 pr-2 text-[17px]"
    } ${s.base}`,
    box: `inline-flex flex-none items-center justify-center transition-colors duration-150 ${
      size === "sm" ? "h-8 w-8" : "h-9 w-9"
    } ${s.box}`,
  };
}

/** Rectangular button with a trailing arrow tile — the site's one button shape. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
}) {
  const c = buttonClasses(variant, size);
  return (
    <Link href={href} className={`${c.base} ${arrow ? "" : "!pr-5"} ${className}`}>
      <span>{children}</span>
      {arrow ? (
        <span className={c.box} aria-hidden>
          <Arrow />
        </span>
      ) : null}
    </Link>
  );
}

/** Small-caps section label: blue square, tracked caps, hairline beneath. */
export function Label({
  children,
  rule = true,
  dark = false,
  className = "",
  as: Tag = "p",
}: {
  children: React.ReactNode;
  rule?: boolean;
  dark?: boolean;
  className?: string;
  as?: "p" | "h2" | "h3";
}) {
  return (
    <Tag
      className={`flex items-center gap-3.5 text-[13px] font-medium uppercase tracking-[0.09em] ${
        dark ? "text-white" : "text-ink"
      } ${
        rule ? `border-b pb-4 ${dark ? "border-white/20" : "border-rule"}` : ""
      } ${className}`}
    >
      <span className={`h-2 w-2 flex-none ${dark ? "bg-white" : "bg-brand"}`} aria-hidden />
      {children}
    </Tag>
  );
}

/** Text link with an arrow, for secondary navigation inside sections. */
export function TextLink({
  href,
  children,
  dark = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 text-[15px] font-medium underline-offset-4 hover:underline ${
        dark ? "text-white" : "text-brand"
      } ${className}`}
    >
      {children}
      <Arrow className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Section wrapper with the site's standard vertical rhythm. */
export function Section({
  children,
  tone = "paper",
  className = "",
  id,
}: {
  children: React.ReactNode;
  tone?: "paper" | "white" | "sand" | "ink";
  className?: string;
  id?: string;
}) {
  const tones = {
    paper: "border-t border-rule bg-white",
    white: "border-t border-rule bg-white",
    sand: "border-t border-rule bg-white",
    ink: "on-dark bg-ink text-white",
  };
  return (
    <section id={id} className={tones[tone]}>
      <Container className={`py-20 lg:py-28 ${className}`}>{children}</Container>
    </section>
  );
}

/**
 * Section opening: label on its rule, then a serif heading on the left and
 * an optional lead paragraph or action on the right.
 */
export function SectionHead({
  label,
  title,
  lead,
  action,
  dark = false,
}: {
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  action?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div>
      <Label dark={dark}>{label}</Label>
      <div className="mt-10 grid gap-x-12 gap-y-6 lg:grid-cols-12">
        <h2 className="display display-2 lg:col-span-7">{title}</h2>
        {lead || action ? (
          <div className="lg:col-span-4 lg:col-start-9">
            {lead ? (
              <p
                className={`text-[17px] leading-relaxed ${
                  dark ? "text-white/70" : "text-ink-soft"
                }`}
              >
                {lead}
              </p>
            ) : null}
            {action ? <div className={lead ? "mt-6" : "lg:pt-3"}>{action}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function formatDate(iso: string, month: "long" | "short" = "long"): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    year: "numeric",
    month,
    day: "numeric",
  });
}
