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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200`}
      style={{
        background: scrolled ? "rgba(250,250,245,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "2px solid #0A0A0A" : "2px solid transparent",
        boxShadow: scrolled ? "0 3px 0 #FFE033" : "none",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-[52px] flex items-center justify-between gap-4">

        {/* Logo — SR monogram, Warhol style */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="shrink-0 group transition-all hover:opacity-80"
          aria-label="Back to top"
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden>
            <rect width="40" height="40" rx="2" fill="#FFE033" stroke="#0A0A0A" strokeWidth="2" />
            <rect x="2" y="2" width="36" height="36" rx="1" fill="none" stroke="#0A0A0A" strokeWidth="0.5" />
            <text
              x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
              fontFamily="Anton, Impact, sans-serif" fontWeight="400" fontSize="18"
              fill="#0A0A0A" letterSpacing="1"
            >
              SR
            </text>
          </svg>
        </button>

        {/* Center nav — Warhol pill */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center">
          <div
            className="flex items-center gap-0.5 px-1 py-0.5"
            style={{
              background: "#0A0A0A",
              border: "2px solid #0A0A0A",
              borderRadius: "2px",
              boxShadow: "3px 3px 0 #FFE033",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                className="
                  px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider
                  text-[#b0b0b0] hover:text-[#FFE033]
                  transition-colors duration-100 leading-none
                "
                style={{ borderRadius: "1px" }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Right — Hire me CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="mailto:raoshraddham@gmail.com"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 text-[11px] font-black uppercase tracking-wider"
            style={{
              background: "#E8004D",
              color: "#fff",
              border: "2px solid #0A0A0A",
              borderRadius: "2px",
              boxShadow: "3px 3px 0 #0A0A0A",
              transition: "transform 0.1s ease, box-shadow 0.1s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translate(-1px,-1px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 #FFE033";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "";
              (e.currentTarget as HTMLElement).style.boxShadow = "3px 3px 0 #0A0A0A";
            }}
          >
            <LinkedInIcon size={12} />
            Hire Me
          </a>
          <button
            className="md:hidden p-1.5 text-[var(--fg)] hover:text-[var(--warhol-magenta)] transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "#0A0A0A",
              borderBottom: "2px solid #FFE033",
              boxShadow: "0 4px 0 #FFE033",
            }}
          >
            <ul className="px-3 py-2 flex flex-col gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => go(link.href)}
                    className="
                      w-full text-left px-4 py-2.5 text-[12px] font-bold uppercase tracking-wider
                      text-[#888] hover:text-[#FFE033] hover:bg-[rgba(255,224,51,0.08)]
                      transition-all
                    "
                    style={{ borderRadius: "1px" }}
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
