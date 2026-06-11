"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ExternalLink, FileText, Code2, Layers } from "lucide-react";
import { ArchBackground } from "./ArchBackground";

const SOCIAL_LINKS = [
  { href: "https://github.com/Limeload", icon: Code2, label: "GitHub" },
  { href: "https://linkedin.com/in/shraddharaom", icon: Layers, label: "LinkedIn" },
  { href: "mailto:raoshraddham@gmail.com", icon: Mail, label: "Email" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-[var(--bg)]"
      aria-label="Hero"
    >
      {/* System architecture diagram — decorative background */}
      <ArchBackground className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none" style={{ opacity: 0.055 }} />

      {/* Subtle blue radial glow at top */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -5%, rgba(13,153,255,0.09) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto w-full pt-20">
        <div className="max-w-2xl">

          {/* Location chip */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--fg-3)] mb-8
                       px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-2)]"
          >
            <MapPin size={10} style={{ color: "var(--fig-blue)" }} />
            Chicago, IL &mdash; open to work, no sponsorship needed
            <span className="status-dot ml-1" />
          </motion.div>

          {/* Name */}
          <motion.h1
            custom={0.08}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-semibold text-[var(--fg)] leading-[1.08] mb-3"
            style={{ fontSize: "clamp(36px, 7vw, 68px)", letterSpacing: "-0.03em" }}
          >
            Manikonda Shraddha Rao
          </motion.h1>

          {/* Gradient subtitle */}
          <motion.p
            custom={0.16}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[18px] font-mono gradient-text mb-5 font-medium"
            style={{ letterSpacing: "-0.01em" }}
          >
            Full-Stack AI/ML Engineer
          </motion.p>

          {/* Tagline */}
          <motion.p
            custom={0.24}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[14px] text-[var(--fg-2)] leading-[1.65] max-w-[500px] mb-10"
          >
            I build end-to-end intelligent systems — from ML pipelines and LLM integrations to
            production web apps. GPT-4o, Gemini, Llama, FastAPI, Next.js, Docker.
          </motion.p>

          {/* CTA row */}
          <motion.div
            custom={0.32}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-2.5 mb-10"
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
            variants={fadeUp}
            className="flex items-center gap-1"
          >
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="p-2 rounded text-[var(--fg-3)] hover:text-[var(--fg)] hover:bg-[var(--bg-hover)] transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
            <span className="mx-2 text-[var(--border-2)] select-none">·</span>
            <a
              href="https://medium.com/@shraddharao_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium blog"
              className="text-[11px] font-mono text-[var(--fg-3)] hover:text-[var(--fg)] transition-colors flex items-center gap-1"
            >
              Medium <ExternalLink size={9} />
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10"
            style={{ background: "linear-gradient(to bottom, var(--fig-blue), transparent)", opacity: 0.45 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
