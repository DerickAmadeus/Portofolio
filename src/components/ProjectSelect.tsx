"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import type { Project } from "@/data/portfolio";
import { Reveal } from "./Reveal";

// Each menu line leans and indents a little differently, like a hand-cut menu.
// Kept small: wide names tilted further dip into the next line.
const TILTS = [-2.5, 1.5, -1.5, 1.2, -2, 1.5];
const INDENTS = [0, 1.6, 0.6, 2.2, 0.9, 1.9];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Game-menu style project picker: a slanted list of names (right) drives a detail
 * screen (left). Implements the ARIA tabs pattern — arrow keys, Home and End move
 * the selection.
 */
export function ProjectSelect({ projects }: { projects: Project[] }) {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const p = projects[sel];

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = projects.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="psel">
      <Reveal from="right" className="psel-menu">
        <p className="psel-hint">
          <span>Select a project</span>
        </p>
        <div role="tablist" aria-label="Featured projects" aria-orientation="vertical" className="psel-list">
          {projects.map((proj, i) => {
            const active = i === sel;
            return (
              <button
                key={proj.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`proj-tab-${i}`}
                aria-selected={active}
                aria-controls="proj-panel"
                tabIndex={active ? 0 : -1}
                className={`psel-item${active ? " is-active" : ""}`}
                style={{ "--tilt": `${TILTS[i % TILTS.length]}deg`, "--indent": `${INDENTS[i % INDENTS.length]}rem` } as CSSProperties}
                onClick={() => setSel(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {active && (
                  <motion.span
                    layoutId="psel-cursor"
                    className="psel-cursor"
                    aria-hidden="true"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 34 }}
                  >
                    <span className="psel-cursor-red" />
                    <span className="psel-cursor-white" />
                    <span className="psel-cursor-arrow" />
                  </motion.span>
                )}
                <span className="psel-label">{proj.short ?? proj.title}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal from="left" className="psel-screen-wrap">
        <div className="psel-screen" role="tabpanel" id="proj-panel" aria-labelledby={`proj-tab-${sel}`}>
          <div className="psel-frame">
            <div className="psel-inner">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={sel}
                  className="psel-content"
                  initial={reduce ? false : { opacity: 0, x: -60, skewX: -10 }}
                  animate={{ opacity: 1, x: 0, skewX: 0, transition: { type: "spring", stiffness: 480, damping: 30 } }}
                  exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: 60, skewX: 10, transition: { duration: 0.13, ease: "easeIn" } }}
                >
                  <span className="psel-bignum" aria-hidden="true">
                    {pad(sel + 1)}
                  </span>
                  <div className="psel-top">
                    <p className="proj-type">
                      <span>{p.type}</span>
                    </p>
                    <span className="psel-count">
                      {pad(sel + 1)} / {pad(projects.length)}
                    </span>
                  </div>
                  <h3 className="psel-title">{p.title}</h3>
                  <p className="psel-desc">{p.description}</p>
                  <ul className="proj-tags" aria-label="Tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="proj-links">
                    {p.links.map((l) =>
                      l.href ? (
                        <a key={l.label} href={l.href} className="btn btn-red btn-sm" target="_blank" rel="noopener noreferrer">
                          {l.label} <FaArrowUpRightFromSquare className="btn-arrow" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span key={l.label} className="proj-label">
                          {l.label}
                        </span>
                      ),
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
