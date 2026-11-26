"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, GraduationCap } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { skillGroups, education } from "@/data/skills";

const FILTER_CATEGORIES = [
  "All",
  "Design Tools",
  "Prototyping & Interaction",
  "UX Research Methods",
  "UX Writing & Content",
  "Accessibility",
  "AI Product Design",
  "Design Systems",
] as const;

export function Resume() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredGroups =
    activeFilter === "All"
      ? skillGroups
      : skillGroups.filter((g) => g.category === activeFilter);

  return (
    <SectionWrapper id="resume" index={1}>
      {/* Heading */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
        <div>
          <div className="section-divider" />
          <h2 className="section-heading">Resume</h2>
          <p className="section-sub">Skills, certifications, and education at a glance.</p>
        </div>
        <a
          href="/Manikonda_Rao_Resume.pdf"
          download
          className="btn-primary shrink-0"
          aria-label="Download resume PDF"
        >
          <Download size={15} />
          Download PDF
        </a>
      </div>

      {/* Skills */}
      <div className="mb-16">
        <h3 className="text-xl font-black text-[var(--fg)] mb-6 uppercase tracking-wide"
          style={{ fontFamily: "var(--font-anton), Anton, sans-serif" }}>
          Skills
        </h3>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter skills by category">
          {FILTER_CATEGORIES.map((cat, i) => {
            const isActive = activeFilter === cat;
            const colors = ["#FFE033","#E8004D","#00C8FF","#FF5A1F","#A8E63D","#9B00FF","#FFE033","#E8004D"];
            const textCols = ["#0A0A0A","#fff","#0A0A0A","#fff","#0A0A0A","#fff","#0A0A0A","#fff"];
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat)}
                className="px-3 py-1.5 text-[11px] font-black uppercase tracking-wider transition-all"
                style={isActive
                  ? {
                      background: colors[i % 8],
                      color: textCols[i % 8],
                      border: "2px solid #0A0A0A",
                      borderRadius: "2px",
                      boxShadow: "3px 3px 0 #0A0A0A",
                      transform: "translate(-1px,-1px)",
                    }
                  : {
                      background: "transparent",
                      color: "var(--fg-3)",
                      border: "2px solid #0A0A0A",
                      borderRadius: "2px",
                      boxShadow: "2px 2px 0 #0A0A0A",
                    }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skill groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="fig-panel p-5"
            >
              <h4 className="fig-section-label mb-4">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip-default">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="text-xl font-black text-[var(--fg)] mb-6 flex items-center gap-2 uppercase tracking-wide"
          style={{ fontFamily: "var(--font-anton), Anton, sans-serif" }}>
          <GraduationCap size={18} style={{ color: "var(--accent)" }} />
          Education
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {education.map((edu) => (
            <div key={edu.school} className="fig-panel p-4 flex items-start gap-4">
              <div className="mt-0.5 w-2 h-2 shrink-0" style={{ background: "var(--accent)", border: "1.5px solid #0A0A0A", borderRadius: "1px" }} />
              <div>
                <p className="font-black text-sm text-[var(--fg)] uppercase tracking-wide">{edu.school}</p>
                {edu.program && (
                  <p className="text-xs font-mono font-bold mt-0.5" style={{ color: "var(--accent)" }}>{edu.program}</p>
                )}
                <p className="text-xs mt-0.5" style={{ color: "var(--fg-3)" }}>
                  {edu.location} · {edu.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
