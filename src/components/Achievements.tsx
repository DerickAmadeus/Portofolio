import { achievements } from "@/data/portfolio";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { Starburst } from "./Starburst";

export function Achievements() {
  return (
    <Section id="achievements" theme="black" edge="white" deco={<div className="ach-stripes" />}>
      <SectionHeading id="achievements" num="03" kicker="Wins so far" title="Achievements" palette="onBlack" />

      <div className="ach-grid">
        {achievements.map((a, i) => (
          <Reveal key={a.event} from="pop" delay={i * 130}>
            <Panel tone="white" accent="red" shape="notch" as="article" className="ach-card" bodyClassName="ach-body">
              <div className="ach-badge" aria-hidden="true">
                <Starburst className="ach-burst" points={14} seed={i + 2} inner={0.7} stroke="var(--black)" strokeWidth={3} />
                <span className="ach-badge-text">
                  {a.badge.top && <span className="ach-top">{a.badge.top}</span>}
                  <span className="ach-big">{a.badge.big}</span>
                  <span className="ach-small">{a.badge.bottom}</span>
                </span>
              </div>
              <div>
                <p className="ach-cat">
                  <span>{a.category}</span>
                </p>
                <h3 className="ach-title">
                  <span className="sr-only">{a.result} — </span>
                  {a.event}
                </h3>
                <p className="ach-result">
                  <span aria-hidden="true">{a.result} · </span>
                  {a.date}
                </p>
                <p className="ach-desc">{a.description}</p>
              </div>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
