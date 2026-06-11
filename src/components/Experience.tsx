"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <SectionWrapper id="experience" tinted index={2}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Work Experience</h2>
      <p className="section-sub mb-16">Where I&apos;ve shipped things that mattered.</p>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
          style={{ background: `linear-gradient(to bottom, var(--fig-purple), var(--border), transparent)` }}
          aria-hidden="true"
        />

        <ul className="space-y-12">
          {experience.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative sm:pl-20"
            >
              {/* Timeline dot */}
              <div
                className="hidden sm:flex absolute left-0 top-1 w-12 h-12 rounded-xl items-center justify-center"
                style={{ background: "var(--fig-purple-t)", border: "1px solid var(--fig-purple)", opacity: 0.8 }}
                aria-hidden="true"
              >
                <Briefcase size={18} style={{ color: "var(--fig-purple)" }} />
              </div>

              {/* Card */}
              <div className="fig-panel p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--fg)]">{item.role}</h3>
                    <p className="font-semibold text-sm mt-0.5" style={{ color: "var(--fig-purple)" }}>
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
                    <div className="flex items-center gap-1.5 text-xs text-[var(--fg-2)] font-mono">
                      <Calendar size={11} />
                      {item.startDate} — {item.current ? "Present" : item.endDate}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--fg-2)]">
                      <MapPin size={11} />
                      {item.location}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {item.description.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[var(--fg-2)] leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--fig-purple)", opacity: 0.6 }} aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span key={skill} className="chip-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
