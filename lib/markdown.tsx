import React from "react";
import { Diagram, type DiagramSpec } from "@/components/Diagram";
import {
  CardsBlock, ChartBlock, CiteMark, EquationBlock, FigureBlock, QuoteBlock, StatsBlock,
  type CardsSpec, type ChartSpec, type EquationSpec, type FigureSpec, type QuoteSpec, type StatsSpec,
} from "@/components/ArticleBlocks";

/**
 * Minimal markdown renderer for admin-authored post bodies.
 * Supports: ## / ### headings, paragraphs, unordered (-) and ordered (1.)
 * lists, blockquotes (>), **bold**, *italic* and [links](https://...) inline.
 * Renders through React elements only — no raw HTML injection.
 */

function inline(text: string, keyBase: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\^\[\d+\]|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const token = match[0];
    const cite = token.match(/^\^\[(\d+)\]$/);
    if (cite) {
      parts.push(<CiteMark key={`${keyBase}-c${i}`} n={Number(cite[1])} />);
      last = match.index + token.length;
      i++;
      continue;
    }
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:/.test(link[2]);
      parts.push(
        <a key={`${keyBase}-a${i}`} href={link[2]} {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}>
          {link[1]}
        </a>,
      );
    } else if (token.startsWith("**")) {
      parts.push(<strong key={`${keyBase}-b${i}`}>{token.slice(2, -2)}</strong>);
    } else {
      parts.push(<em key={`${keyBase}-i${i}`}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
    i++;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const FENCE = /```(diagram|stats|chart|cards|quote|equation|figure)\s*\n([\s\S]*?)\n```/g;

type Seg = { kind: "md"; text: string } | { kind: string; spec: unknown };

/** Split the text into ordinary markdown and fenced JSON blocks. */
function segments(text: string): Seg[] {
  const out: Seg[] = [];
  let last = 0;
  for (const m of text.matchAll(FENCE)) {
    if (m.index! > last) out.push({ kind: "md", text: text.slice(last, m.index) });
    let spec: unknown = null;
    try {
      spec = JSON.parse(m[2]);
    } catch {
      spec = null;
    }
    out.push({ kind: m[1], spec });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ kind: "md", text: text.slice(last) });
  return out;
}

/** The h2 headings of a body, for an "In this article" list. */
export function headings(text: string): { id: string; title: string }[] {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => ({ id: slugify(l.slice(3)), title: l.slice(3).trim() }));
}

function slugify(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function Markdown({ text }: { text: string }) {
  return (
    <>
      {segments(text).map((seg, si) => {
        if (seg.kind === "md") return <MarkdownBlocks key={`m${si}`} text={(seg as { text: string }).text} />;
        const spec = (seg as { spec: unknown }).spec;
        if (!spec) return null;
        switch (seg.kind) {
          case "diagram":
            return <Diagram key={`d${si}`} spec={spec as DiagramSpec} id={`d${si}`} />;
          case "stats":
            return <StatsBlock key={`s${si}`} spec={spec as StatsSpec} />;
          case "chart":
            return <ChartBlock key={`c${si}`} spec={spec as ChartSpec} />;
          case "cards":
            return <CardsBlock key={`k${si}`} spec={spec as CardsSpec} />;
          case "quote":
            return <QuoteBlock key={`q${si}`} spec={spec as QuoteSpec} />;
          case "equation":
            return <EquationBlock key={`e${si}`} spec={spec as EquationSpec} />;
          case "figure":
            return <FigureBlock key={`f${si}`} spec={spec as FigureSpec} />;
          default:
            return null;
        }
      })}
    </>
  );
}

function MarkdownBlocks({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).filter((b) => b.trim());
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const first = lines[0];

        if (first.startsWith("### ")) {
          return <h3 key={bi}>{inline(block.slice(4), `h3-${bi}`)}</h3>;
        }
        if (first.startsWith("## ")) {
          const t = first.slice(3);
          return (
            <h2 key={bi} id={slugify(t)} className="scroll-mt-28">
              {inline(t, `h-${bi}`)}
            </h2>
          );
        }
        if (first.startsWith("> ")) {
          return (
            <blockquote key={bi}>
              {inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), `q-${bi}`)}
            </blockquote>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.slice(2), `ul-${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={bi} className="numbered">
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\d+\.\s/, ""), `ol-${bi}-${li}`)}</li>
              ))}
            </ol>
          );
        }
        return <p key={bi}>{inline(lines.join(" "), `p-${bi}`)}</p>;
      })}
    </>
  );
}
