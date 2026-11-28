"use client";

import { useMemo, type CSSProperties, type ElementType } from "react";
import { hashString, mulberry32 } from "@/lib/random";
import { useInViewOnce } from "@/lib/useInViewOnce";

export type Palette = "onRed" | "onBlack" | "onWhite";

/** A letter is either "plain" (ink + hard offset shadow) or sits on a paper box. */
type Variant = { fg: string; bg?: string; shadow?: string };

const W = "var(--white)";
const B = "var(--black)";
const R = "var(--red)";
const P = "var(--paper)";

// Repeated entries weight the mix: mostly plain letters, roughly one in three on a box.
const PALETTES: Record<Palette, Variant[]> = {
  onRed: [
    { fg: W, shadow: B },
    { fg: W, shadow: B },
    { fg: W, shadow: B },
    { fg: B, shadow: W },
    { fg: B, bg: W },
    { fg: W, bg: B },
    { fg: R, bg: P },
  ],
  onBlack: [
    { fg: W, shadow: R },
    { fg: W, shadow: R },
    { fg: W, shadow: R },
    { fg: R, shadow: W },
    { fg: B, bg: W },
    { fg: W, bg: R },
    { fg: B, bg: P },
  ],
  onWhite: [
    { fg: B, shadow: R },
    { fg: B, shadow: R },
    { fg: B, shadow: R },
    { fg: R, shadow: B },
    { fg: W, bg: B },
    { fg: W, bg: R },
    { fg: R, bg: B },
  ],
};

type Letter = { key: string; char: string; boxed: boolean; style: CSSProperties };

const f = (n: number, digits = 2) => n.toFixed(digits);

function buildLetters(text: string, palette: Palette, seed: number): Letter[][] {
  const rand = mulberry32(hashString(text) ^ Math.imul(seed + 1, 2654435761));
  const variants = PALETTES[palette];
  let prev = -1;
  let prevBoxed = false;
  let index = 0;

  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word, wi) =>
      Array.from(word).map((char, ci) => {
        let v = Math.floor(rand() * variants.length);
        if (v === prev) v = (v + 1) % variants.length;
        // Never two boxes in a row — keeps the word readable.
        if (prevBoxed && variants[v].bg) v = 0;
        prev = v;
        const variant = variants[v];
        prevBoxed = Boolean(variant.bg);

        const r = (rand() * 2 - 1) * 5;
        const r2 = (rand() * 2 - 1) * 9;
        const y = (rand() * 2 - 1) * 0.05;
        const y2 = (rand() * 2 - 1) * 0.09;
        const s = (ci === 0 ? 1.08 : 0.95) + rand() * 0.1;
        const j = () => f(rand() * 6, 1);
        const clip = variant.bg
          ? `polygon(${j()}% ${j()}%, ${f(100 - rand() * 6, 1)}% ${j()}%, ${f(100 - rand() * 6, 1)}% ${f(100 - rand() * 6, 1)}%, ${j()}% ${f(100 - rand() * 6, 1)}%)`
          : "none";

        const style = {
          "--cf": variant.fg,
          "--cb": variant.bg ?? "transparent",
          "--ts": variant.shadow ? `0.065em 0.065em 0 ${variant.shadow}` : "none",
          "--clip": clip,
          "--r": `${f(r)}deg`,
          "--r2": `${f(r2)}deg`,
          "--y": `${f(y, 3)}em`,
          "--y2": `${f(y2, 3)}em`,
          "--s": f(s, 3),
          "--i": index++,
        } as CSSProperties;

        return { key: `${wi}-${ci}`, char, boxed: Boolean(variant.bg), style };
      }),
    );
}

type Props = {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  palette?: Palette;
  seed?: number;
  /** Render in capitals. On by default: the font's lower-case i/l/b/c are hard to read. */
  upper?: boolean;
  /** Play the entrance on first paint instead of waiting to scroll into view. */
  immediate?: boolean;
  /** Extra entrance delay in ms. */
  delay?: number;
  /** Skip the screen-reader copy (when a parent already provides it). */
  decorative?: boolean;
};

/** Ransom-note heading set in the Persona-style menu font, one cut-out per letter. */
export function RansomText({
  text,
  as: Tag = "span",
  id,
  className = "",
  palette = "onBlack",
  seed = 0,
  upper = true,
  immediate = false,
  delay = 0,
  decorative = false,
}: Props) {
  const [ref, inView] = useInViewOnce<HTMLElement>(immediate);
  const shown = upper ? text.toUpperCase() : text;
  const words = useMemo(() => buildLetters(shown, palette, seed), [shown, palette, seed]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`ransom${inView ? " is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {!decorative && <span className="sr-only">{text}</span>}
      <span className="ransom-letters" aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi}>
            {wi > 0 && " "}
            <span className="ransom-word">
              {word.map((l) => (
                <span key={l.key} className={`ransom-ch${l.boxed ? " is-boxed" : ""}`} style={l.style}>
                  {l.char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
