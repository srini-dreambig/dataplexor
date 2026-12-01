import dagre from "@dagrejs/dagre";

/**
 * Flow diagrams for articles, drawn in the style of a whiteboard tool:
 * white boxes on a light grid, rounded decision diamonds, labeled
 * connectors, optional swimlane-like groups. Laid out automatically.
 *
 * Authored in markdown as a fenced block:
 *
 * ```diagram
 * { "title": "...", "direction": "LR",
 *   "groups": [{ "id": "g1", "label": "Platform" }],
 *   "nodes": [{ "id": "a", "label": "Ingest", "kind": "step", "group": "g1" }],
 *   "edges": [{ "from": "a", "to": "b", "label": "on success" }],
 *   "caption": "..." }
 * ```
 */

export type DiagramKind = "start" | "end" | "step" | "decision" | "data" | "system" | "person";

export type DiagramSpec = {
  title?: string;
  caption?: string;
  direction?: "LR" | "TB";
  groups?: { id: string; label: string }[];
  nodes: { id: string; label: string; kind?: DiagramKind; group?: string; note?: string }[];
  edges: { from: string; to: string; label?: string; dashed?: boolean }[];
};

const CHAR_W = 7.1;
const LINE_H = 17;
const MAX_CHARS = 22;

function wrap(text: string, max = MAX_CHARS): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max && line) {
      lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function nodeSize(label: string, kind: DiagramKind) {
  const lines = wrap(label, kind === "decision" ? 16 : MAX_CHARS);
  const textW = Math.max(...lines.map((l) => l.length)) * CHAR_W;
  if (kind === "decision") {
    const w = Math.max(150, textW + 70);
    const h = Math.max(96, lines.length * LINE_H + 58);
    return { w, h, lines };
  }
  const w = Math.min(230, Math.max(128, textW + 36));
  const h = lines.length * LINE_H + (kind === "start" || kind === "end" ? 22 : 30);
  return { w, h, lines };
}

const C = {
  ink: "#0c0e14",
  soft: "#454853",
  rule: "#c9ccd4",
  brand: "#2338ec",
  brandSoft: "#e8ebfd",
  amber: "#b26b00",
  amberSoft: "#fff4e0",
  teal: "#0a7e74",
  tealSoft: "#e4f5f2",
  groupFill: "#f6f7fb",
  groupStroke: "#d9dcf3",
  grid: "#eef0f5",
};

function pathFrom(points: { x: number; y: number }[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) d += ` L ${points[i].x} ${points[i].y}`;
  return d;
}

function DiagramSvg({ spec, id, dir, className }: { spec: DiagramSpec; id: string; dir: "LR" | "TB"; className: string }) {
  const g = new dagre.graphlib.Graph({ compound: true, multigraph: true });
  g.setGraph({
    rankdir: dir,
    nodesep: 28,
    ranksep: 52,
    edgesep: 18,
    marginx: 24,
    marginy: 24,
  });
  g.setDefaultEdgeLabel(() => ({}));

  for (const grp of spec.groups ?? []) {
    g.setNode(`group:${grp.id}`, { label: grp.label, paddingTop: 34, paddingLeft: 16, paddingRight: 16, paddingBottom: 16 });
  }
  const sizes = new Map<string, ReturnType<typeof nodeSize>>();
  for (const n of spec.nodes) {
    const s = nodeSize(n.label, n.kind ?? "step");
    sizes.set(n.id, s);
    g.setNode(n.id, { width: s.w, height: s.h });
    if (n.group) g.setParent(n.id, `group:${n.group}`);
  }
  spec.edges.forEach((e, i) => {
    const lbl = e.label ? wrap(e.label, 18) : [];
    g.setEdge(
      e.from,
      e.to,
      {
        label: e.label ?? "",
        width: lbl.length ? Math.max(...lbl.map((l) => l.length)) * 6.6 + 14 : 0,
        height: lbl.length ? lbl.length * 15 + 8 : 0,
        labelpos: "c",
      },
      `e${i}`,
    );
  });
  dagre.layout(g);

  const graph = g.graph() as { width?: number; height?: number };
  const W = Math.ceil(graph.width ?? 600);
  const H = Math.ceil(graph.height ?? 300);
  const marker = `arrow-${id}`;
  const gridId = `grid-${id}`;

  return (
      <div className={`overflow-x-auto border border-rule bg-white ${className}`}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          style={{ display: "block", margin: "0 auto", maxWidth: "100%", height: "auto", minWidth: Math.min(W, dir === "TB" ? 520 : 560) }}
          role="img"
          aria-label={spec.title ?? "Diagram"}
          fontFamily="var(--font-google-sans), ui-sans-serif, system-ui, sans-serif"
        >
          <defs>
            <pattern id={gridId} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill={C.grid} />
            </pattern>
            <marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={C.soft} />
            </marker>
          </defs>
          <rect width={W} height={H} fill={`url(#${gridId})`} />

          {/* groups */}
          {(spec.groups ?? []).map((grp) => {
            const n = g.node(`group:${grp.id}`) as { x: number; y: number; width: number; height: number } | undefined;
            if (!n) return null;
            const x = n.x - n.width / 2;
            const y = n.y - n.height / 2;
            return (
              <g key={grp.id}>
                <rect x={x} y={y} width={n.width} height={n.height} rx={10} fill={C.groupFill} stroke={C.groupStroke} strokeWidth={1.25} />
                <text x={x + 14} y={y + 21} fontSize={12.5} fontWeight={600} fill={C.brand} letterSpacing="0.02em">
                  {grp.label}
                </text>
              </g>
            );
          })}

          {/* edges */}
          {spec.edges.map((e, i) => {
            const ed = g.edge({ v: e.from, w: e.to, name: `e${i}` }) as
              | { points: { x: number; y: number }[]; x?: number; y?: number }
              | undefined;
            if (!ed) return null;
            const lbl = e.label ? wrap(e.label, 18) : [];
            const ex = ed.x ?? 0;
            const ey = ed.y ?? 0;
            return (
              <g key={`e${i}`}>
                <path
                  d={pathFrom(ed.points)}
                  fill="none"
                  stroke={C.soft}
                  strokeWidth={1.5}
                  strokeDasharray={e.dashed ? "5 4" : undefined}
                  strokeLinejoin="round"
                  markerEnd={`url(#${marker})`}
                />
                {lbl.length && ed.x !== undefined ? (
                  <g>
                    <rect
                      x={ex - (Math.max(...lbl.map((l) => l.length)) * 6.6 + 12) / 2}
                      y={ey - (lbl.length * 15 + 6) / 2}
                      width={Math.max(...lbl.map((l) => l.length)) * 6.6 + 12}
                      height={lbl.length * 15 + 6}
                      rx={4}
                      fill="#ffffff"
                      stroke={C.rule}
                    />
                    {lbl.map((l, li) => (
                      <text
                        key={li}
                        x={ex}
                        y={ey - ((lbl.length - 1) * 15) / 2 + li * 15 + 4}
                        textAnchor="middle"
                        fontSize={11.5}
                        fill={C.soft}
                      >
                        {l}
                      </text>
                    ))}
                  </g>
                ) : null}
              </g>
            );
          })}

          {/* nodes */}
          {spec.nodes.map((n) => {
            const pos = g.node(n.id) as { x: number; y: number } | undefined;
            const s = sizes.get(n.id);
            if (!pos || !s) return null;
            const kind = n.kind ?? "step";
            const x = pos.x - s.w / 2;
            const y = pos.y - s.h / 2;
            const textY = pos.y - ((s.lines.length - 1) * LINE_H) / 2 + 5;
            let shape: React.ReactNode;
            let fill = C.ink;
            if (kind === "decision") {
              shape = (
                <path
                  d={`M ${pos.x} ${y} L ${x + s.w} ${pos.y} L ${pos.x} ${y + s.h} L ${x} ${pos.y} Z`}
                  fill={C.amberSoft}
                  stroke={C.amber}
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                />
              );
            } else if (kind === "start" || kind === "end") {
              shape = <rect x={x} y={y} width={s.w} height={s.h} rx={s.h / 2} fill={kind === "start" ? C.brand : C.ink} />;
              fill = "#ffffff";
            } else if (kind === "data") {
              const ry = 7;
              shape = (
                <g>
                  <path
                    d={`M ${x} ${y + ry} A ${s.w / 2} ${ry} 0 0 1 ${x + s.w} ${y + ry} L ${x + s.w} ${y + s.h - ry} A ${s.w / 2} ${ry} 0 0 1 ${x} ${y + s.h - ry} Z`}
                    fill={C.tealSoft}
                    stroke={C.teal}
                    strokeWidth={1.5}
                  />
                  <path d={`M ${x} ${y + ry} A ${s.w / 2} ${ry} 0 0 0 ${x + s.w} ${y + ry}`} fill="none" stroke={C.teal} strokeWidth={1.5} />
                </g>
              );
            } else if (kind === "system") {
              shape = <rect x={x} y={y} width={s.w} height={s.h} rx={8} fill={C.brandSoft} stroke={C.brand} strokeWidth={1.5} />;
            } else if (kind === "person") {
              shape = (
                <g>
                  <rect x={x} y={y} width={s.w} height={s.h} rx={8} fill="#ffffff" stroke={C.rule} strokeWidth={1.5} />
                  <circle cx={x + 14} cy={y + 13} r={4} fill={C.brand} />
                </g>
              );
            } else {
              shape = (
                <g>
                  <rect x={x} y={y} width={s.w} height={s.h} rx={8} fill="#ffffff" stroke={C.rule} strokeWidth={1.5} />
                  <rect x={x} y={y + 8} width={3} height={s.h - 16} rx={1.5} fill={C.brand} />
                </g>
              );
            }
            return (
              <g key={n.id}>
                {kind !== "start" && kind !== "end" && kind !== "decision" ? (
                  <rect x={x + 2} y={y + 3} width={s.w} height={s.h} rx={8} fill="rgba(12,14,20,0.06)" />
                ) : null}
                {shape}
                {s.lines.map((l, li) => (
                  <text
                    key={li}
                    x={pos.x}
                    y={textY + li * LINE_H}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={kind === "start" || kind === "end" ? 600 : 500}
                    fill={fill}
                  >
                    {l}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
  );
}

export function Diagram({ spec, id }: { spec: DiagramSpec; id: string }) {
  const dir = spec.direction ?? "LR";
  return (
    <figure className="diagram not-prose relative left-1/2 my-12 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2">
      {spec.title ? <figcaption className="mb-3 text-[15px] font-medium text-ink">{spec.title}</figcaption> : null}
      <DiagramSvg spec={spec} id={`${id}-wide`} dir={dir} className={dir === "LR" ? "hidden md:block" : ""} />
      {dir === "LR" ? <DiagramSvg spec={spec} id={`${id}-tall`} dir="TB" className="md:hidden" /> : null}
      {spec.caption ? <figcaption className="mt-3 text-[15px] leading-relaxed text-ink-soft">{spec.caption}</figcaption> : null}
    </figure>
  );
}
