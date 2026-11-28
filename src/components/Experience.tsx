import { experience } from "@/data/portfolio";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      theme="red"
      edge="white"
      flip
      deco={
        <>
          <div className="halftone exp-dots" />
          <div className="exp-slash" />
        </>
      }
    >
      <SectionHeading id="experience" num="02" kicker="The journey so far" title="Experience" palette="onRed" />

      <ol className="timeline">
        {experience.map((item, i) => (
          <li key={item.title} className={`tl-item${item.featured ? " is-featured" : ""}`}>
            <span className="tl-node" aria-hidden="true">
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
            <Reveal from={i % 2 ? "right" : "left"}>
              <Panel
                tone={item.featured ? "white" : "black"}
                accent={item.featured ? "black" : "white"}
                shape={i % 2 ? "tilt" : "para"}
                as="article"
                className="tl-panel"
              >
                <div className="tl-meta">
                  <span className="tl-date">{item.date}</span>
                  <span className="tl-kind">{item.kind}</span>
                </div>
                <h3 className="tl-title">{item.title}</h3>
                <p className="tl-org">{item.featured ? `@ ${item.org}` : item.org}</p>
                {item.description && <p className="tl-desc">{item.description}</p>}
                {item.highlights && (
                  <ul className="tl-points">
                    {item.highlights.map((h) => (
                      <li key={h.slice(0, 32)}>{h}</li>
                    ))}
                  </ul>
                )}
              </Panel>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
