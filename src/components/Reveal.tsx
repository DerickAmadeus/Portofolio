"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInViewOnce } from "@/lib/useInViewOnce";

type Props = {
  children: ReactNode;
  from?: "left" | "right" | "up" | "pop";
  delay?: number;
  as?: ElementType;
  className?: string;
};

/** Snaps its children in (with overshoot) the first time they scroll into view. */
export function Reveal({ children, from = "up", delay = 0, as: Tag = "div", className = "" }: Props) {
  const [ref, inView] = useInViewOnce<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${from}${inView ? " is-in" : ""} ${className}`}
      style={{ "--rd": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
