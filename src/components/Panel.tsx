import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  tone?: "white" | "black";
  accent?: "red" | "white" | "black";
  shape?: "para" | "notch" | "tilt";
  as?: ElementType;
  className?: string;
  bodyClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** Slanted text box with a thick border and an offset "shadow" layer behind it. */
export function Panel({
  tone = "white",
  accent = "red",
  shape = "para",
  as: Tag = "div",
  className = "",
  bodyClassName = "",
  style,
  children,
}: Props) {
  return (
    <Tag className={`panel tone-${tone} accent-${accent} shape-${shape} ${className}`} style={style}>
      <span className="panel-shadow" aria-hidden="true" />
      <div className="panel-frame">
        <div className={`panel-body ${bodyClassName}`}>{children}</div>
      </div>
    </Tag>
  );
}
