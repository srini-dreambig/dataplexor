/**
 * Product marks. One system for the whole family: every mark is drawn from a
 * ring and a bar at a single weight (6 on a 48-unit grid), in the Dataplexor
 * blue with one lighter piece that carries the product's idea.
 *
 * `A` is the main colour and `B` the lighter accent; both are CSS variables
 * set by <ProductMark>, so the same drawing works on any surface.
 * Standalone files for use outside the site are in public/brand/<slug>/mark.svg.
 */
const A = "var(--mark-a)";
const B = "var(--mark-b)";

const ring = (cx: number, cy: number, r: number, c: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="6"/>`;
const dot = (cx: number, cy: number, r: number, c: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
const vbar = (x: number, y: number, h: number, c: string) =>
  `<rect x="${x}" y="${y}" width="6" height="${h}" rx="3" fill="${c}"/>`;
const hbar = (x: number, y: number, w: number, c: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="6" rx="3" fill="${c}"/>`;
const stroke = (d: string, c: string, cap: "round" | "butt" = "round") =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="${cap}" stroke-linejoin="round"/>`;

export const PRODUCT_MARKS: Record<string, string> = {
  // a gate standing in front of the data
  plexusqual: vbar(5, 7, 34, B) + ring(29, 24, 13, A),
  // two parties bound by a contract
  plexuspact:
    ring(31, 24, 10, B) +
    ring(17, 24, 10, A) +
    stroke("M26.77 33.06 A10 10 0 0 1 21.6 27.42", B, "butt"),
  // a request goes in, a finished pipeline comes out
  plexuscore: hbar(2, 21, 12, B) + hbar(34, 21, 12, A) + ring(24, 24, 11, A),
  // measures rising toward one point of insight
  plexusiq: vbar(6, 27, 14, A) + vbar(17, 19, 22, A) + vbar(28, 11, 30, A) + dot(40, 9, 4.5, B),
  // meaning held in context
  semora:
    stroke("M17 8 A20 20 0 0 0 17 40", A) +
    stroke("M31 8 A20 20 0 0 1 31 40", A) +
    dot(24, 24, 4.5, B),
  // streams, with a marker on the one being watched
  nimblis: hbar(4, 9, 24, A) + hbar(14, 21, 30, A) + hbar(4, 33, 18, A) + dot(30, 36, 4.5, B),
  // two halves of one document that do not meet
  caro: stroke("M22 9 A13 13 0 0 0 22 35", A) + stroke("M26 14 A13 13 0 0 1 26 40", B),
};

const SIZES = {
  sm: { mark: "h-9 w-9", text: "text-[26px]" },
  md: { mark: "h-12 w-12", text: "text-[34px]" },
  lg: { mark: "h-16 w-16", text: "text-[44px]" },
};

const ON_LIGHT = {
  "--mark-a": "var(--color-brand)",
  "--mark-b": "color-mix(in srgb, var(--color-brand) 42%, white)",
} as React.CSSProperties;

const ON_DARK = {
  "--mark-a": "#ffffff",
  "--mark-b": "rgba(255, 255, 255, 0.55)",
} as React.CSSProperties;

/**
 * A product's mark, drawn directly on whatever is behind it: no tile, no
 * border, no background. Pass `dark` on a dark surface to draw it in white.
 * A product that has no mark yet gets a serif initial at the same size.
 */
export function ProductMark({
  slug,
  name,
  size = "md",
  dark = false,
  className = "",
}: {
  slug: string;
  name: string;
  size?: keyof typeof SIZES;
  dark?: boolean;
  className?: string;
}) {
  const s = SIZES[size];
  const art = PRODUCT_MARKS[slug];
  return art ? (
    <svg
      viewBox="0 0 48 48"
      className={`flex-none ${s.mark} ${className}`}
      style={dark ? ON_DARK : ON_LIGHT}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: art }}
    />
  ) : (
    <span
      className={`display inline-flex flex-none items-center justify-center leading-none ${
        dark ? "text-white" : "text-brand"
      } ${s.mark} ${s.text} ${className}`}
      aria-hidden
    >
      {name.charAt(0)}
    </span>
  );
}

/**
 * Mark and product name together. Plexus products set the second half of the
 * name in the brand colour; on a dark surface the mark and name are white.
 */
export function ProductLockup({
  slug,
  name,
  size = "md",
  dark = false,
  className = "",
}: {
  slug: string;
  name: string;
  size?: keyof typeof SIZES;
  dark?: boolean;
  className?: string;
}) {
  const text = { sm: "text-[20px]", md: "text-[30px]", lg: "text-[40px]" }[size];
  const plexus = name.startsWith("Plexus") && name.length > 6;
  return (
    <span className={`inline-flex items-center ${size === "sm" ? "gap-3" : "gap-4"} ${className}`}>
      <ProductMark slug={slug} name={name} size={size} dark={dark} />
      <span className={`font-bold leading-none tracking-[-0.02em] ${text}`}>
        {plexus ? (
          <>
            Plexus<span className={dark ? "" : "text-brand"}>{name.slice(6)}</span>
          </>
        ) : (
          name
        )}
      </span>
    </span>
  );
}
