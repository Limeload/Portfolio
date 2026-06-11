"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, ExternalLink, FileText, Code2, Layers } from "lucide-react";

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
      className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-label="Hero"
    >
      {/* Figma-style subtle radial glow */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(162,89,255,0.12) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      {/* Secondary glow — blue accent */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] -z-10"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 80% 100%, rgba(13,153,255,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto w-full pt-20">
        <div className="max-w-2xl">
          {/* Location chip — Figma-style small label */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--fg-muted)] mb-8
                       px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-secondary)]"
          >
            <MapPin size={10} className="text-[var(--accent)]" />
            Chicago, IL &mdash; open to work, no sponsorship needed
          </motion.div>

          {/* Name — Figma-weight: 600, tight tracking */}
          <motion.h1
            custom={0.08}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-semibold tracking-tight text-[var(--fg)] leading-[1.1] mb-3"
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
            className="text-lg font-mono gradient-text mb-5 font-medium"
            style={{ letterSpacing: "-0.01em" }}
          >
            Full-Stack AI/ML Engineer
          </motion.p>

          {/* Tagline — Figma body text: weight 400, 14px */}
          <motion.p
            custom={0.24}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[14px] text-[var(--fg-muted)] leading-[1.65] max-w-[480px] mb-10"
          >
            I build end-to-end intelligent systems &mdash; from ML pipelines and LLM integrations to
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
            <a href="mailto:raoshraddham@gmail.com" className="btn-outline">
              <Mail size={13} />
              Email Me
            </a>
            <a href="https://github.com/Limeload" target="_blank" rel="noopener noreferrer" className="btn-outline">
              <Code2 size={13} />
              GitHub
            </a>
          </motion.div>

          {/* Social icons — Figma icon button style */}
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
                className="p-2 rounded text-[var(--fg-faint)] hover:text-[var(--fg)] hover:bg-[var(--bg-tertiary)] transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
            <span className="mx-2 text-[var(--border)] text-base select-none">·</span>
            <a
              href="https://medium.com/@shraddharao_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium blog"
              className="text-[11px] font-mono text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors flex items-center gap-1"
            >
              Medium <ExternalLink size={9} />
            </a>
          </motion.div>
        </div>

        {/* Scroll hint */}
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
            className="w-px h-10 bg-gradient-to-b from-[var(--accent)]/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
