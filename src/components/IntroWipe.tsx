import { Starburst } from "./Starburst";

/** One-shot slash transition on page load. Pure CSS, so it plays before hydration and never blocks clicks. */
export function IntroWipe() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-layer intro-red" />
      <div className="intro-layer intro-black">
        <div className="intro-mark">
          <Starburst points={14} seed={9} inner={0.66} />
          <span>Da</span>
        </div>
      </div>
    </div>
  );
}
