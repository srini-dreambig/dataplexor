/** Product marks, served from public/brand/<slug>/mark.svg. */
const MARKS: Record<string, string> = {
  plexusqual: "/brand/plexusqual/mark.svg",
  plexuscore: "/brand/plexuscore/mark.svg",
  plexusiq: "/brand/plexusiq/mark.svg",
  nimblis: "/brand/nimblis/mark.svg",
};

const SIZES = {
  sm: { tile: "h-10 w-10", img: "h-6 w-6", text: "text-[20px]" },
  md: { tile: "h-14 w-14", img: "h-8 w-8", text: "text-[28px]" },
  lg: { tile: "h-[72px] w-[72px]", img: "h-11 w-11", text: "text-[38px]" },
};

/**
 * A product's mark on a white tile. Products without artwork yet get a
 * serif monogram on the same tile, so every product is identified the same way.
 */
export function ProductMark({
  slug,
  name,
  size = "md",
  className = "",
}: {
  slug: string;
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const s = SIZES[size];
  const src = MARKS[slug];
  return (
    <span
      className={`inline-flex flex-none items-center justify-center border border-rule bg-white ${s.tile} ${className}`}
      aria-hidden
    >
      {src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={src} alt="" className={`${s.img} object-contain`} />
      ) : (
        <span className={`display leading-none text-brand ${s.text}`}>{name.charAt(0)}</span>
      )}
    </span>
  );
}

/** Mark and product name set together. */
export function ProductLockup({
  slug,
  name,
  size = "md",
  className = "",
}: {
  slug: string;
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const text = { sm: "text-[19px]", md: "text-[30px]", lg: "text-[40px]" }[size];
  return (
    <span className={`inline-flex items-center ${size === "sm" ? "gap-3" : "gap-4"} ${className}`}>
      <ProductMark slug={slug} name={name} size={size} />
      <span className={`display leading-none ${text}`}>{name}</span>
    </span>
  );
}
