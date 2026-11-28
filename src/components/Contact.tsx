import type { IconType } from "react-icons";
import { FaArrowRight, FaEnvelope, FaGithub, FaGraduationCap, FaPhone } from "react-icons/fa6";
import { contactBlurb, contacts, type Contact as ContactItem } from "@/data/portfolio";
import { Panel } from "./Panel";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";
import { Starburst } from "./Starburst";

const ICONS: Record<ContactItem["kind"], IconType> = {
  email: FaEnvelope,
  campus: FaGraduationCap,
  github: FaGithub,
  phone: FaPhone,
};

export function Contact() {
  const primary = contacts.find((c) => c.kind === "email");

  return (
    <Section
      id="contact"
      theme="red"
      edge="black"
      deco={
        <>
          <div className="halftone contact-dots" />
          <Starburst className="contact-burst" points={20} seed={11} inner={0.78} />
        </>
      }
    >
      <SectionHeading id="contact" num="05" kicker="Let's talk" title="Get In Touch" palette="onRed" />

      <Reveal from="up">
        <div className="contact-wrap">
          <Panel tone="black" accent="white" shape="notch" className="contact-card">
            <div className="contact-grid">
              <div className="contact-intro">
                <p className="contact-lead">{contactBlurb.lead}</p>
                <p className="contact-body">{contactBlurb.body}</p>
                {primary && (
                  <a href={primary.href} className="btn btn-red">
                    Send an email <FaArrowRight className="btn-arrow" aria-hidden="true" />
                  </a>
                )}
              </div>

              <ul className="contact-list">
                {contacts.map((c) => {
                  const Icon = ICONS[c.kind];
                  const external = c.href.startsWith("http");
                  return (
                    <li key={c.label}>
                      <a
                        className="contact-row"
                        href={c.href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        <span className="contact-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="contact-text">
                          <span className="contact-label">{c.label}</span>
                          <span className="contact-value">
                            {c.value.includes("@") ? (
                              <>
                                {c.value.split("@")[0]}@<wbr />
                                {c.value.split("@")[1]}
                              </>
                            ) : (
                              c.value
                            )}
                          </span>
                        </span>
                        <FaArrowRight className="contact-arrow" aria-hidden="true" />
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Panel>
        </div>
      </Reveal>
    </Section>
  );
}
