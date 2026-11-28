import { projects } from "@/data/portfolio";
import { ProjectSelect } from "./ProjectSelect";
import { Section, SectionHeading } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      theme="paper"
      edge="red"
      flip
      deco={
        <>
          <div className="proj-slash" />
          <div className="halftone proj-dots" />
        </>
      }
    >
      <SectionHeading id="projects" num="04" kicker="Things I've built" title="Featured Projects" palette="onWhite" />
      <ProjectSelect projects={projects} />
    </Section>
  );
}
