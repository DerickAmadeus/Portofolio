import { education, profile, skillGroups, stats } from "@/data/portfolio";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

const TILTS = [-3, 2, -1.5, 3.5, -2.5, 1.5, -4, 2.5];
const TONES = ["a", "b", "c"];

export function About() {
  return (
    <Section id="about" theme="black" edge="white" deco={<div className="halftone about-dots" />}>
      <SectionHeading id="about" num="01" kicker="Who I am" title="About Me" palette="onBlack" />

      <div className="about-grid">
        <div>
          <Reveal from="left">
            <Panel tone="white" accent="red" className="about-panel">
              <span className="panel-tag">Profile</span>
              {profile.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Panel>
          </Reveal>

          <Reveal from="left" delay={100}>
            <Panel tone="black" accent="red" shape="notch" className="edu-panel">
              <div className="edu-head">
                <span className="panel-tag">Education</span>
                <span className="edu-date">{education.date}</span>
              </div>
              <h3 className="edu-school">{education.school}</h3>
              <p className="edu-degree">{education.degree}</p>
            </Panel>
          </Reveal>

          <ul className="about-stats">
            {stats.map((s, i) => (
              <li key={s.label}>
                <Reveal from="pop" delay={150 + i * 90}>
                  <div className={`stat stat-${i % 3}`} style={{ rotate: `${TILTS[i + 2]}deg` }}>
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="sub-title">
            <span>Skills</span>
          </h3>
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} from="right" delay={gi * 80} className="skill-group">
              <p className="skill-label">{group.label}</p>
              <ul className={`chips${gi === 0 ? " chips-core" : ""}`}>
                {group.items.map((skill, i) => (
                  <li
                    key={skill}
                    className="chip"
                    data-tone={TONES[(gi + i) % TONES.length]}
                    style={{ rotate: `${TILTS[(gi * 3 + i) % TILTS.length]}deg` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
