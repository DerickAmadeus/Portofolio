import type { Metadata, Viewport } from "next";
import { Anton, Barlow, Barlow_Condensed } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/data/portfolio";
import "./globals.css";

// Fan-made "Persona 5 Menu Font Prototype" (Calligraphr, 2021). Letters and basic punctuation
// only: its digits vary wildly in size (a "2025" reads as "•0•5"), so unicode-range skips
// 0–9 and they fall back to Anton via --f-p5, as do missing glyphs (& / @ + –).
const p5 = localFont({
  src: "./fonts/Persona5MenuFontPrototype-Regular.ttf",
  variable: "--font-p5",
  display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0020-002F, U+003A-007E" }],
});

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const barlow = Barlow({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});
const barlowCond = Barlow_Condensed({
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cond",
  display: "swap",
});

const title = `${profile.name} — Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL("https://derickamadeus.me"),
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e60012",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fonts = [p5, anton, barlow, barlowCond].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
