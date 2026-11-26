"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ExternalLink, FileText, Code2 } from "lucide-react";
import { LinkedInIcon } from "./icons/LinkedInIcon";
import { VoiceAgent } from "./VoiceAgent";

const SOCIAL_LINKS = [
  { href: "https://github.com/Limeload", icon: Code2, label: "GitHub" },
  { href: "https://linkedin.com/in/shraddharaom", icon: LinkedInIcon, label: "LinkedIn" },
  { href: "mailto:raoshraddham@gmail.com", icon: Mail, label: "Email" },
];

/* Pop-in variant for staggered Warhol entrance */
const popUp = {
  hidden:  { opacity: 0, y: 20, scale: 0.95, rotate: -1 },
  visible: (delay: number) => ({
    opacity: 1, y: 0, scale: 1, rotate: 0,
    transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* Warhol color rotation for decorative squares */
const POP_COLORS = ["#FFE033", "#E8004D", "#00C8FF", "#FF5A1F", "#A8E63D", "#9B00FF"];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-label="Hero"
    >
      {/* Background: stacked Warhol color block — top-right corner */}
      <div className="absolute top-0 right-0 w-[380px] h-[380px] -z-10 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-full h-full" style={{ background: "#FFE033", opacity: 0.18 }} />
        <div className="absolute top-8 right-8 w-[80%] h-[80%]" style={{ background: "#E8004D", opacity: 0.10 }} />
        <div className="absolute top-16 right-16 w-[60%] h-[60%]" style={{ background: "#00C8FF", opacity: 0.08 }} />
      </div>

      {/* Repeating mini squares — Warhol grid decoration — bottom left */}
      <div className="absolute bottom-20 left-4 -z-10 hidden lg:grid grid-cols-6 gap-2 pointer-events-none" aria-hidden="true">
        {POP_COLORS.map((c, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 14, height: 14,
              background: c,
              border: "1.5px solid #0A0A0A",
              borderRadius: "1px",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Bio panel */}
          <div>
            {/* Location chip — Warhol yellow */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider mb-8 px-3 py-1.5"
              style={{
                background: "#FFE033",
                border: "2px solid #0A0A0A",
                borderRadius: "2px",
                boxShadow: "3px 3px 0 #0A0A0A",
              }}
            >
              <MapPin size={10} style={{ color: "#E8004D" }} />
              Chicago, IL — open to work
              <span className="status-dot ml-1" />
            </motion.div>

            {/* Name — Anton font + screen-print offset shadow */}
            <motion.h1
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="font-black tracking-tight text-[var(--fg)] leading-[1.0] mb-4"
              style={{
                fontSize: "clamp(44px, 8vw, 88px)",
                fontFamily: "var(--font-anton), Anton, Impact, sans-serif",
                fontWeight: 400,
                textTransform: "uppercase",
                letterSpacing: "0.01em",
                textShadow: "4px 4px 0 #E8004D, 8px 8px 0 #00C8FF",
              }}
            >
              Shraddha<br />Rao
            </motion.h1>

            {/* Rainbow subtitle */}
            <motion.p
              custom={0.16}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="text-base font-mono font-black gradient-text mb-5 uppercase tracking-widest"
            >
              Product Designer &amp; UX/UI Designer
            </motion.p>

            {/* Tagline */}
            <motion.p
              custom={0.24}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="text-[14px] leading-[1.65] max-w-[480px] mb-10 font-medium"
              style={{ color: "var(--fg-3)" }}
            >
              Designing for complexity — AI products, civic systems, enterprise workflows, and accessibility. From UX research and service design to shipped Figma prototypes and design systems.
            </motion.p>

            {/* CTA row */}
            <motion.div
              custom={0.32}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#resume")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
              >
                <FileText size={13} />
                View Resume
              </a>
              <a href="mailto:raoshraddham@gmail.com" className="btn-ghost">
                <Mail size={13} />
                Email Me
              </a>
              <a
                href="https://github.com/Limeload"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Code2 size={13} />
                GitHub
              </a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              custom={0.4}
              initial="hidden"
              animate="visible"
              variants={popUp}
              className="flex items-center gap-1.5"
            >
              {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="p-2 transition-all"
                  style={{ color: "var(--fg-3)", borderRadius: "2px" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "#E8004D";
                    (e.currentTarget as HTMLElement).style.background = "#FFE033";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--fg-3)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
              <span className="mx-2 select-none font-black" style={{ color: "#E8004D" }}>·</span>
              <a
                href="https://medium.com/@shraddharao_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Medium blog"
                className="text-[11px] font-mono font-black uppercase tracking-wider flex items-center gap-1 transition-colors"
                style={{ color: "var(--fg-3)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#E8004D")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--fg-3)")}
              >
                Medium <ExternalLink size={9} />
              </a>
            </motion.div>
          </div>

          {/* Voice Agent — right column */}
          <VoiceAgent />
        </div>

        {/* Scroll indicator — Warhol magenta line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 2,
              height: 40,
              background: "linear-gradient(to bottom, #E8004D, #FFE033, transparent)",
              borderRadius: "1px",
              opacity: 0.7,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
