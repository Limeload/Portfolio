"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LinkedInIcon } from "./icons/LinkedInIcon";

const NAV_LINKS = [
  { label: "Resume",     href: "#resume" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Blog",       href: "#blog" },
  { label: "GitHub",     href: "#github" },
  { label: "Videos",     href: "#videos" },
  { label: "Sessions",   href: "#sessions" },
  { label: "Contact",    href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  function go(href: string) {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-200
        ${scrolled
          ? "fig-glass border-b"
          : "bg-transparent border-b border-transparent"}
      `}
      style={{ borderColor: scrolled ? "var(--border)" : "transparent" }}
    >
      {/* ── Figma toolbar row ── */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-[48px] flex items-center justify-between gap-4">

        {/* Logo — geometric SR monogram */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="shrink-0 group transition-opacity hover:opacity-70"
          aria-label="Back to top"
        >
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden>
            {/* Outer circle */}
            <circle cx="21" cy="21" r="19.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            {/* Inner circle (double-ring classic effect) */}
            <circle cx="21" cy="21" r="16" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.35" fill="none" />
            {/* SR initials */}
            <text
              x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
               font-family= "Major Mono Display, monospace" fontWeight="400" fontSize="22"
              fill="currentColor"
            >
              SR
            </text>
          </svg>
        </button>

        {/* Center — tool links (Figma toolbar center section) */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center">
          {/* Outer pill container mimicking Figma's toolbar pill */}
          <div
            className="flex items-center gap-0.5 px-1 py-0.5 rounded-lg"
            style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                className="
                  px-2.5 py-1 rounded text-[12px] font-medium text-[var(--fg-3)]
                  hover:text-[var(--fg)] hover:bg-[var(--bg-hover)]
                  transition-all duration-100 leading-none
                "
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Right — Figma's right toolbar section */}
        <div className="flex items-center gap-1 shrink-0">
          {/* "Share" style button */}
          <a
            href="mailto:raoshraddham@gmail.com"
            className="hidden sm:flex btn-primary text-[12px] gap-1.5 py-[5px]"
          >
            <LinkedInIcon size={12} />
            Hire me
          </a>
          <button
            className="md:hidden p-1.5 rounded text-[var(--fg-3)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="md:hidden overflow-hidden fig-glass border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <ul className="px-3 py-2 flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => go(link.href)}
                    className="
                      w-full text-left px-3 py-2 rounded text-[13px]
                      text-[var(--fg-2)] hover:text-[var(--fg)]
                      hover:bg-[var(--bg-hover)] transition-all
                    "
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
