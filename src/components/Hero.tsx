import { FaArrowRight } from "react-icons/fa6";
import { coreSkills, profile } from "@/data/portfolio";
import { Panel } from "./Panel";
import { RansomText } from "./RansomText";
import { Starburst } from "./Starburst";

/** One half of a looping banner; repeated so each half is wider than the screen. */
function TapeContent({ items, repeat }: { items: string[]; repeat: number }) {
  const all = Array.from({ length: repeat }, () => items).flat();
  return (
    <>
      {all.map((f, i) => (
        <span key={i}>
          {f} <span className="tape-star">✦</span>
        </span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-deco" aria-hidden="true">
        <div className="halftone hero-dots" />
        <div className="hero-slab" />
        <div className="hero-slab-line" />
        <Starburst className="hero-burst" points={18} seed={4} inner={0.74} />
      </div>

      <div className="container hero-grid">
        <div className="hero-main">
          <p className="hero-hello enter" style={{ animationDelay: "0.8s" }}>
            <span>Hello, I&apos;m</span>
          </p>

          <h1 id="hero-title" className="hero-name">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true">
              <RansomText text={profile.firstName} palette="onRed" seed={3} immediate delay={850} decorative className="hero-line" />
              <RansomText text={profile.middleName} palette="onRed" seed={8} immediate delay={1050} decorative className="hero-line" />
              <span className="hero-last enter" style={{ animationDelay: "1.35s" }}>
                <span>{profile.lastName}</span>
              </span>
            </span>
          </h1>

          <p className="hero-role enter" style={{ animationDelay: "1.45s" }}>
            <span>{profile.role}</span>
          </p>

          <div className="enter" style={{ animationDelay: "1.55s" }}>
            <Panel tone="white" accent="black" className="hero-desc">
              <p>{profile.description}</p>
            </Panel>
          </div>

          <div className="hero-ctas enter" style={{ animationDelay: "1.65s" }}>
            <a href="#contact" className="btn btn-black">
              Get In Touch <FaArrowRight className="btn-arrow" aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn-white">
              View Projects
            </a>
          </div>
        </div>

        <aside className="hero-focus enter-right" style={{ animationDelay: "1.2s" }} aria-label="Current focus">
          <Panel tone="black" accent="white" shape="notch" className="focus-card">
            <p className="focus-label">Current focus</p>
            <ol className="focus-list">
              {profile.focus.map((item, i) => (
                <li key={item} className="focus-item" style={{ marginLeft: `${i * 0.7}rem` }}>
                  <span className="focus-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="focus-name">{item}</span>
                </li>
              ))}
            </ol>
            <p className="focus-foot">@ {profile.school}</p>
          </Panel>
        </aside>
      </div>

      <div className="hero-tape" aria-hidden="true">
        <div className="tape tape-b">
          <div className="tape-track">
            <TapeContent items={coreSkills} repeat={2} />
            <TapeContent items={coreSkills} repeat={2} />
          </div>
        </div>
        <div className="tape tape-a">
          <div className="tape-track">
            <TapeContent items={profile.focus} repeat={3} />
            <TapeContent items={profile.focus} repeat={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
