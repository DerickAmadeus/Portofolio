"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { contacts, navItems, profile } from "@/data/portfolio";
import { Starburst } from "./Starburst";

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);
  const reduce = useReducedMotion();

  // Scroll-spy: highlight the section crossing the middle of the viewport.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape or when resized to desktop, manage focus.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) burgerRef.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1241px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const email = contacts.find((c) => c.kind === "email");

  return (
    <>
      <header className="nav">
        <div className="nav-bar" />
        <div className="container nav-inner">
          <a href="#home" className="logo" aria-label={`${profile.name} — back to top`}>
            <span className="logo-mark" aria-hidden="true">
              <Starburst points={12} seed={5} inner={0.68} />
              <span>D</span>
            </span>
            <span className="logo-text" aria-hidden="true">
              <span>{profile.firstName}</span> <span className="logo-red">{profile.middleName}</span>
            </span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="nav-pill"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 34 }}
                        />
                      )}
                      <span className="nav-link-label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={burgerRef}
            type="button"
            className="nav-burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mmenu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)" }}
            animate={{ clipPath: "polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)" }}
            exit={{ clipPath: "polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)" }}
            transition={reduce ? { duration: 0 } : { duration: 0.38, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="mmenu-slab" aria-hidden="true" />
            <div className="halftone mmenu-dots" aria-hidden="true" />
            <ul className="mmenu-list">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  style={{ marginLeft: `${i * 0.6}rem` }}
                  initial={reduce ? false : { x: -90, opacity: 0, skewX: -20 }}
                  animate={{ x: 0, opacity: 1, skewX: 0 }}
                  transition={{ delay: 0.12 + i * 0.05, type: "spring", stiffness: 520, damping: 30 }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${item.id}`}
                    className={`mmenu-link${active === item.id ? " is-active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mmenu-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mmenu-label">{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            {email && (
              <a className="mmenu-foot" href={email.href}>
                {email.value}
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
