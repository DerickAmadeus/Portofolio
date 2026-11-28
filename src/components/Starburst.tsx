import { mulberry32 } from "@/lib/random";

type Props = {
  className?: string;
  points?: number;
  /** Inner radius as a fraction of the outer radius. */
  inner?: number;
  seed?: number;
  stroke?: string;
  strokeWidth?: number;
};

/** Jagged comic-style burst. Fill follows `color` (currentColor). */
export function Starburst({ className, points = 16, inner = 0.72, seed = 1, stroke, strokeWidth = 0 }: Props) {
  const rand = mulberry32(seed * 7919 + 17);
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 === 0 ? 50 * (0.9 + rand() * 0.1) : 50 * inner * (0.88 + rand() * 0.18);
    coords.push(`${(50 + r * Math.cos(angle)).toFixed(2)},${(50 + r * Math.sin(angle)).toFixed(2)}`);
  }
  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden="true" focusable="false">
      <polygon
        points={coords.join(" ")}
        fill="currentColor"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
      />
    </svg>
  );
}
