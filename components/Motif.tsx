/**
 * Minimal geometric plates, one per step of the story. Flat shapes on a
 * square grid in the site palette; they carry the argument visually where a
 * photograph would be the wrong register.
 */
export type MotifName = "trust" | "build" | "act" | "proof" | "handover";

type Tone = "paper" | "ink" | "brand";

const TONES: Record<Tone, { ground: string; a: string; b: string; line: string }> = {
  paper: { ground: "#efece5", a: "#2338ec", b: "#0c0e14", line: "#0c0e14" },
  ink: { ground: "#161922", a: "#5b6bff", b: "#f8f7f3", line: "#f8f7f3" },
  brand: { ground: "#2338ec", a: "#ffffff", b: "#14209c", line: "#ffffff" },
};

function shapes(name: MotifName, c: (typeof TONES)[Tone]) {
  switch (name) {
    // a gate: what is inside the ring has been cleared
    case "trust":
      return (
        <>
          <circle cx="100" cy="100" r="62" fill="none" stroke={c.line} strokeWidth="1.5" />
          <circle cx="100" cy="100" r="38" fill={c.a} />
          <rect x="20" y="99" width="42" height="2" fill={c.line} />
          <rect x="138" y="99" width="42" height="2" fill={c.line} />
        </>
      );
    // courses laid on a foundation
    case "build":
      return (
        <>
          <rect x="36" y="136" width="128" height="26" fill={c.b} />
          <rect x="36" y="104" width="96" height="26" fill={c.a} />
          <rect x="36" y="72" width="64" height="26" fill={c.a} opacity="0.55" />
          <rect x="36" y="40" width="32" height="26" fill={c.a} opacity="0.28" />
        </>
      );
    // movement held inside a frame
    case "act":
      return (
        <>
          <rect x="34" y="34" width="132" height="132" fill="none" stroke={c.line} strokeWidth="1.5" />
          <circle cx="78" cy="122" r="30" fill={c.a} />
          <path d="M100 100 L150 50" stroke={c.line} strokeWidth="1.5" />
          <rect x="144" y="44" width="12" height="12" fill={c.b} />
        </>
      );
    // a ledger with one entry sealed
    case "proof":
      return (
        <>
          {[52, 76, 100, 124, 148].map((y) => (
            <rect key={y} x="36" y={y} width="128" height="1.5" fill={c.line} />
          ))}
          <rect x="36" y="88" width="84" height="24" fill={c.a} />
          <circle cx="146" cy="100" r="12" fill={c.b} />
        </>
      );
    // two parties, one shared middle
    case "handover":
      return (
        <>
          <circle cx="78" cy="100" r="46" fill={c.a} />
          <circle cx="122" cy="100" r="46" fill="none" stroke={c.line} strokeWidth="1.5" />
          <rect x="99" y="60" width="2" height="80" fill={c.ground} />
        </>
      );
  }
}

export function Motif({
  name,
  tone = "paper",
  className = "",
}: {
  name: MotifName;
  tone?: Tone;
  className?: string;
}) {
  const c = TONES[tone];
  return (
    <svg viewBox="0 0 200 200" className={className} role="presentation" aria-hidden>
      <rect width="200" height="200" fill={c.ground} />
      {shapes(name, c)}
    </svg>
  );
}

export const MOTIF_ORDER: MotifName[] = ["trust", "build", "act", "proof", "handover"];
