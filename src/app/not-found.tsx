import Link from "next/link";
import { RansomText } from "@/components/RansomText";
import { Starburst } from "@/components/Starburst";

export default function NotFound() {
  return (
    <main className="nf">
      <div className="hero-slab" aria-hidden="true" />
      <Starburst className="nf-burst" points={16} seed={13} />
      <div className="nf-inner">
        <p className="sec-kicker nf-code">
          <span>Error 404</span>
        </p>
        <RansomText as="h1" text="Page not found" palette="onRed" immediate className="nf-title" />
        <p className="nf-text">This page doesn&apos;t exist, or it has moved.</p>
        <Link href="/" className="btn btn-black">
          Back home
        </Link>
      </div>
    </main>
  );
}
