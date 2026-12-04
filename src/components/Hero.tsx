"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, FileText, ExternalLink } from "lucide-react";
import Image from "next/image";
import { LinkedInIcon } from "./icons/LinkedInIcon";
import { VoiceAgent } from "./VoiceAgent";

const popUp = {
  hidden:  { opacity: 0, y: 20, scale: 0.97 },
  visible: (d: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: d, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-5 sm:px-8 overflow-hidden"
      aria-label="Hero"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left — bio */}
          <div
            className="p-8 sm:p-10"
            style={{
              background: "rgba(250,250,248,0.82)",
              border: "1.5px solid #27272A",
              borderRadius: "10px",
              boxShadow: "4px 4px 0 #1A1A1A",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
          >
            <motion.div
              custom={0}
              initial="hidden" animate="visible" variants={popUp}
              className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider mb-8 px-3 py-1.5"
              style={{
                background: "#FFE033",
                border: "2px solid #0A0A0A",
                borderRadius: "2px",
                boxShadow: "3px 3px 0 #0A0A0A",
              }}
            >
              <MapPin size={10} style={{ color: "#E8004D" }} />
              Chicago, IL
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" className="inline-block mx-0.5" style={{ opacity: 0.7 }}>
                <line x1="7" y1="1" x2="7" y2="13" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="1" y1="7" x2="13" y2="7" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="2.5" y1="2.5" x2="11.5" y2="11.5" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="11.5" y1="2.5" x2="2.5" y2="11.5" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Open to work
            </motion.div>

            <motion.h1
              custom={0.08}
              initial="hidden" animate="visible" variants={popUp}
              className="font-black tracking-tight text-[var(--fg)] leading-[1.0] mb-4"
              style={{
                fontSize: "clamp(44px, 8vw, 88px)",
                fontFamily: "var(--font-anton), Anton, Impact, sans-serif",
                fontWeight: 400,
                textTransform: "uppercase",
                textShadow: "3px 3px 0 #BE185D",
              }}
            >
              Shraddha<br />Rao
            </motion.h1>

            <motion.p
              custom={0.14}
              initial="hidden" animate="visible" variants={popUp}
              className="text-base font-mono font-black gradient-text mb-5 uppercase tracking-widest"
            >
              Product Designer · UX/UI Designer · Design Systems
            </motion.p>

            <motion.p
              custom={0.2}
              initial="hidden" animate="visible" variants={popUp}
              className="text-[14px] leading-[1.7] mb-10 font-medium max-w-[440px]"
              style={{ color: "var(--fg-3)" }}
            >
              I design products for people working through genuinely hard problems.
              Healthcare, civic services, enterprise tools, and education.
              I start with research and stay until something ships.
            </motion.p>

            <motion.div
              custom={0.28}
              initial="hidden" animate="visible" variants={popUp}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-primary"
              >
                <FileText size={13} />
                See My Work
              </a>
              <a
                href="mailto:shraddharaom@gmail.com"
                className="btn-ghost"
              >
                <Mail size={13} />
                Email Me
              </a>
            </motion.div>

            <motion.div
              custom={0.35}
              initial="hidden" animate="visible" variants={popUp}
              className="flex items-center gap-2"
            >
              <a
                href="https://linkedin.com/in/shraddharaom"
                target="_blank" rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 transition-all"
                style={{ color: "var(--fg-3)", borderRadius: "2px" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#E8004D"; (e.currentTarget as HTMLElement).style.background = "#FFE033"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--fg-3)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href="mailto:shraddharaom@gmail.com"
                aria-label="Email"
                className="p-2 transition-all"
                style={{ color: "var(--fg-3)", borderRadius: "2px" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#E8004D"; (e.currentTarget as HTMLElement).style.background = "#FFE033"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--fg-3)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <Mail size={16} />
              </a>
              <span className="mx-1 font-black" style={{ color: "#E8004D" }}>·</span>
              <a
                href="https://medium.com/@shraddharao_"
                target="_blank" rel="noopener noreferrer"
                className="text-[11px] font-mono font-black uppercase tracking-wider flex items-center gap-1 transition-colors"
                style={{ color: "var(--fg-3)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#E8004D")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--fg-3)")}
              >
                Medium <ExternalLink size={9} />
              </a>
            </motion.div>
          </div>

          {/* Right — Voice Agent */}
          <motion.div
            custom={0.3}
            initial="hidden" animate="visible" variants={popUp}
            className="hidden lg:flex justify-center"
          >
            <VoiceAgent />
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
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 2,
              height: 36,
              background: "linear-gradient(to bottom, #BE185D, #F2C94C, transparent)",
              borderRadius: "1px",
              opacity: 0.5,
            }}
          />
        </motion.div>
      </div>

      {/* Pop-art doodle background image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <Image
          src="/images/Pop-Art-Doodle-Background.svg"
          alt=""
          fill
          className="object-cover"
        style={{ opacity: 0.35 }}
          priority
        />
      </div>
    </section>
  );
}
