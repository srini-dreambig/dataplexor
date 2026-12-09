/**
 * Rich blocks for Insights articles, authored in the post body as fenced
 * JSON blocks (```stats, ```chart, ```cards, ```quote, ```equation,
 * ```figure). Everything renders on white or the light tint, in the brand
 * blue, with numbers that cite a numbered source.
 */

export type Cite = number | undefined;

export type StatsSpec = {
  items: { value: string; label: string; source?: number }[];
};

export type ChartSpec = {
  type: "bar" | "column" | "line";
  title: string;
  caption?: string;
  unit?: string;
  max?: number;
  data: { label: string; value: number; highlight?: boolean }[];
  source?: number;
};

export type CardsSpec = {
  title?: string;
  items: { title: string; body: string; stat?: { value: string; label: string; source?: number } }[];
};

export type QuoteSpec = { text: string; attribution?: string };

export type EquationSpec = {
  result: string;
  parts: { title: string; note?: string }[];
  caption?: string;
};

export type FigureSpec = { src: string; alt: string; caption?: string };

export function CiteMark({ n }: { n: Cite }) {
  if (!n) return null;
  return (
    <sup className="ml-0.5 text-[0.62em] font-medium">
      <a href={`#source-${n}`} className="!no-underline text-brand" aria-label={`Source ${n}`}>
        [{n}]
      </a>
    </sup>
  );
}

export function StatsBlock({ spec }: { spec: StatsSpec }) {
  const n = spec.items.length;
  return (
    <div
      className={`not-prose my-10 grid border-y border-ink ${
        n >= 3 ? "sm:grid-cols-3" : n === 2 ? "sm:grid-cols-2" : ""
      } divide-y divide-rule sm:divide-x sm:divide-y-0`}
    >
      {spec.items.map((s) => (
        <div key={s.value + s.label} className="py-6 sm:px-6 sm:first:pl-0">
          <p className="figures font-serif text-[clamp(2.6rem,2rem+2vw,3.6rem)] leading-none tracking-[-0.02em] text-brand">
            {s.value}
          </p>
          <p className="mt-3 text-[15.5px] leading-snug text-ink-soft">
            {s.label}
            <CiteMark n={s.source} />
          </p>
        </div>
      ))}
    </div>
  );
}

function fmt(v: number, unit?: string) {
  const s = Number.isInteger(v) ? String(v) : v.toFixed(1);
  if (!unit) return s;
  return unit === "$" ? `$${s}` : unit.startsWith(" ") ? s + unit : s + unit;
}

export function ChartBlock({ spec }: { spec: ChartSpec }) {
  const max = spec.max ?? Math.max(...spec.data.map((d) => d.value)) * 1.08;
  const anyHi = spec.data.some((d) => d.highlight);
  const fill = (d: { highlight?: boolean }) =>
    !anyHi || d.highlight ? "var(--color-brand)" : "#b9c0f6";
  return (
    <figure className="not-prose my-12 border border-rule bg-white">
      <figcaption className="border-b border-rule px-5 py-4 sm:px-7">
        <span className="block text-[17px] font-medium leading-snug text-ink">{spec.title}</span>
      </figcaption>
      <div className="px-5 py-7 sm:px-7">
        {spec.type === "bar" ? (
          <ul className="space-y-4">
            {spec.data.map((d) => (
              <li key={d.label} className="grid gap-1.5 sm:grid-cols-[minmax(9rem,14rem)_1fr] sm:items-center sm:gap-5">
                <span className="text-[14.5px] leading-snug text-ink-soft">{d.label}</span>
                <span className="flex items-center gap-3" title={`${d.label}: ${fmt(d.value, spec.unit)}`}>
                  <span className="h-6 flex-none rounded-r-[4px]" style={{ width: `${(d.value / max) * 82}%`, background: fill(d) }} />
                  <span className="figures text-[14.5px] font-medium text-ink">{fmt(d.value, spec.unit)}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : spec.type === "column" ? (
          <div className="flex h-64 items-end gap-3 border-b border-ink/70 sm:gap-6">
            {spec.data.map((d) => (
              <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end" title={`${d.label}: ${fmt(d.value, spec.unit)}`}>
                <span className="figures mb-2 text-[14.5px] font-medium text-ink">{fmt(d.value, spec.unit)}</span>
                <span className="w-full max-w-[5.5rem] rounded-t-[4px]" style={{ height: `${(d.value / max) * 78}%`, background: fill(d) }} />
              </div>
            ))}
          </div>
        ) : (
          <LineChart spec={spec} max={max} />
        )}
        {spec.type === "column" ? (
          <div className="mt-3 flex gap-3 sm:gap-6">
            {spec.data.map((d) => (
              <span key={d.label} className="min-w-0 flex-1 text-center text-[13.5px] leading-snug text-ink-soft">
                {d.label}
              </span>
            ))}
          </div>
        ) : null}
        <div className="sr-only">
        <table>
          <caption>{spec.title}</caption>
          <tbody>
            {spec.data.map((d) => (
              <tr key={d.label}>
                <th scope="row">{d.label}</th>
                <td>{fmt(d.value, spec.unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
      {spec.caption || spec.source ? (
        <p className="border-t border-rule px-5 py-3.5 text-[14px] leading-relaxed text-muted sm:px-7">
          {spec.caption}
          {spec.source ? (
            <>
              {spec.caption ? " " : ""}Source: <a href={`#source-${spec.source}`} className="text-brand underline underline-offset-2">[{spec.source}]</a>
            </>
          ) : null}
        </p>
      ) : null}
    </figure>
  );
}

function LineChart({ spec, max }: { spec: ChartSpec; max: number }) {
  const W = 640, H = 240, L = 8, R = 8, T = 28, B = 34;
  const n = spec.data.length;
  const x = (i: number) => L + (n === 1 ? 0 : (i * (W - L - R)) / (n - 1));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const pts = spec.data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label={spec.title}>
      <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="#0c0e14" strokeOpacity="0.6" />
      <polyline points={pts} fill="none" stroke="var(--color-brand)" strokeWidth="2" />
      {spec.data.map((d, i) => (
        <g key={d.label}>
          <title>{`${d.label}: ${fmt(d.value, spec.unit)}`}</title>
          <circle cx={x(i)} cy={y(d.value)} r="5" fill="var(--color-brand)" stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={y(d.value) - 12} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} fontSize="14" fontWeight="500" fill="#0c0e14">
            {fmt(d.value, spec.unit)}
          </text>
          <text x={x(i)} y={H - 10} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} fontSize="13" fill="#62646d">
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function CardsBlock({ spec }: { spec: CardsSpec }) {
  return (
    <div className="not-prose my-10">
      {spec.title ? <p className="mb-4 text-[17px] font-medium text-ink">{spec.title}</p> : null}
      <ol className="grid gap-px border border-rule bg-rule">
        {spec.items.map((c, i) => (
          <li key={c.title} className="grid gap-x-6 gap-y-3 bg-white p-6 sm:grid-cols-[3.5rem_1fr] sm:p-7">
            <span className="figures font-serif text-[2rem] leading-none text-brand">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-[19px] font-medium leading-snug tracking-[-0.01em] text-ink">{c.title}</p>
              <p className="mt-2 text-[16.5px] leading-relaxed text-ink-soft">{c.body}</p>
              {c.stat ? (
                <p className="mt-4 flex items-baseline gap-3 border-t border-rule pt-4">
                  <span className="figures whitespace-nowrap font-serif text-[1.9rem] leading-none text-brand">{c.stat.value}</span>
                  <span className="text-[14.5px] leading-snug text-ink-soft">
                    {c.stat.label}
                    <CiteMark n={c.stat.source} />
                  </span>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function QuoteBlock({ spec }: { spec: QuoteSpec }) {
  return (
    <figure className="not-prose relative my-12 overflow-hidden bg-mist px-7 py-9 sm:px-10">
      <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 text-brand opacity-[0.12]" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="40" strokeWidth="10" />
        <circle cx="100" cy="100" r="70" strokeWidth="2" />
        <circle cx="100" cy="100" r="95" strokeWidth="1" strokeDasharray="3 6" />
      </svg>
      <blockquote className="relative font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] leading-[1.3] tracking-[-0.01em] text-ink">
        {spec.text}
      </blockquote>
      {spec.attribution ? <figcaption className="relative mt-4 text-[14.5px] text-muted">{spec.attribution}</figcaption> : null}
    </figure>
  );
}

export function EquationBlock({ spec }: { spec: EquationSpec }) {
  return (
    <figure className="not-prose my-12">
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        <div className="flex items-center justify-center bg-brand px-6 py-6 text-center text-[19px] font-medium leading-snug text-white lg:w-52 lg:flex-none">
          {spec.result}
        </div>
        <span aria-hidden className="text-center font-serif text-[2rem] leading-none text-brand">=</span>
        {spec.parts.map((p, i) => (
          <div key={p.title} className="contents">
            {i > 0 ? <span aria-hidden className="text-center font-serif text-[2rem] leading-none text-brand">+</span> : null}
            <div className="flex-1 border border-rule bg-white px-5 py-5">
              <p className="text-[16.5px] font-medium leading-snug text-ink">{p.title}</p>
              {p.note ? <p className="mt-1.5 text-[14.5px] leading-snug text-muted">{p.note}</p> : null}
            </div>
          </div>
        ))}
      </div>
      {spec.caption ? <figcaption className="mt-3 text-[14px] leading-relaxed text-muted">{spec.caption}</figcaption> : null}
    </figure>
  );
}

export function FigureBlock({ spec }: { spec: FigureSpec }) {
  return (
    <figure className="not-prose my-12">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={spec.src} alt={spec.alt} className="aspect-[16/9] w-full object-cover" loading="lazy" />
      {spec.caption ? <figcaption className="mt-3 text-[14px] leading-relaxed text-muted">{spec.caption}</figcaption> : null}
    </figure>
  );
}
