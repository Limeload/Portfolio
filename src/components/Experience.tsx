"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { experience } from "@/data/experience";

/* Warhol rotating colors for each job entry */
const WARHOL = ["#FFE033", "#E8004D", "#00C8FF", "#FF5A1F", "#A8E63D", "#9B00FF"];
const WARHOL_TEXT = ["#0A0A0A", "#ffffff", "#0A0A0A", "#ffffff", "#0A0A0A", "#ffffff"];

export function Experience() {
  return (
    <SectionWrapper id="experience" tinted index={2}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Work Experience</h2>
      <p className="section-sub mb-16">Where I&apos;ve shipped things that mattered.</p>

      <div className="relative">
        {/* Vertical timeline — multi-color Warhol gradient */}
        <div
          className="absolute left-6 top-0 bottom-0 w-[3px] hidden sm:block"
          style={{
            background: `linear-gradient(to bottom,
              #FFE033 0%,
              #E8004D 20%,
              #00C8FF 40%,
              #FF5A1F 60%,
              #A8E63D 80%,
              #9B00FF 100%)`,
          }}
          aria-hidden="true"
        />

        <ul className="space-y-12">
          {experience.map((item, i) => {
            const color   = WARHOL[i % 6];
            const txtCol  = WARHOL_TEXT[i % 6];

            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot — solid Warhol color square */}
                <div
                  className="hidden sm:flex absolute left-0 top-1 w-12 h-12 items-center justify-center"
                  style={{
                    background: color,
                    border: "2px solid #0A0A0A",
                    borderRadius: "2px",
                    boxShadow: "3px 3px 0 #0A0A0A",
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="font-black text-[11px] font-mono"
                    style={{ color: txtCol }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card */}
                <div
                  className="p-6 sm:p-8"
                  style={{
                    background: "#FAFAF5",
                    border: "2px solid #0A0A0A",
                    borderRadius: "4px",
                    boxShadow: `4px 4px 0 ${color}`,
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "translate(-2px,-2px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = `6px 6px 0 ${color}`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = `4px 4px 0 ${color}`;
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3
                        className="text-lg font-black text-[var(--fg)] uppercase"
                        style={{ fontFamily: "var(--font-anton), Anton, sans-serif" }}
                      >
                        {item.role}
                      </h3>
                      <p className="font-black text-sm mt-0.5 uppercase tracking-wide" style={{ color }}>
                        {item.company}
                        {item.companyUrl && (
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 opacity-60 hover:opacity-100 transition-opacity"
                            aria-label={`${item.company} website`}
                          >
                            ↗
                          </a>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold" style={{ color: "var(--fg-3)" }}>
                        <Calendar size={11} />
                        {item.startDate} — {item.current ? "Present" : item.endDate}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--fg-3)" }}>
                        <MapPin size={11} />
                        {item.location}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {item.description.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>
                        <span
                          className="mt-1.5 w-2 h-2 shrink-0"
                          style={{
                            background: WARHOL[j % 6],
                            border: "1.5px solid #0A0A0A",
                            borderRadius: "1px",
                          }}
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span key={skill} className="chip-default">{skill}</span>
                    ))}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </SectionWrapper>
  );
}
