import type { ReactNode } from "react";
import { RansomText, type Palette } from "./RansomText";

type SectionProps = {
  id: string;
  theme: "red" | "black" | "paper";
  /** Colour of the tapered slash along the section's slanted top edge. */
  edge: "red" | "white" | "black";
  flip?: boolean;
  className?: string;
  deco?: ReactNode;
  children: ReactNode;
};

/** Full-width band with a diagonal top edge cutting into the previous section. */
export function Section({ id, theme, edge, flip, className = "", deco, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`sec t-${theme} edge-${edge}${flip ? " flip" : ""} ${className}`}
    >
      {deco && (
        <div className="sec-deco" aria-hidden="true">
          {deco}
        </div>
      )}
      <div className="container sec-content">{children}</div>
    </section>
  );
}

type HeadingProps = {
  id: string;
  num: string;
  kicker: string;
  title: string;
  palette: Palette;
};

export function SectionHeading({ id, num, kicker, title, palette }: HeadingProps) {
  return (
    <header className="sec-head">
      <span className="sec-num" aria-hidden="true">
        {num}
      </span>
      <div className="sec-head-text">
        <p className="sec-kicker">
          <span>{kicker}</span>
        </p>
        <RansomText as="h2" id={`${id}-title`} text={title} palette={palette} seed={Number(num)} className="sec-title" />
      </div>
    </header>
  );
}
