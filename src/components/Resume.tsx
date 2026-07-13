"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, GraduationCap } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { skillGroups, education } from "@/data/skills";

const FILTER_CATEGORIES = [
  "All",
  "Languages",
  "ML / AI Frameworks",
  "Web Frameworks",
  "Algorithms & Techniques",
  "LLMs & AI APIs",
  "DevOps & Cloud",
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
        <h3 className="text-xl font-bold text-[var(--fg)] mb-6">Skills</h3>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter skills by category">
          {FILTER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1.5 rounded text-[11px] font-mono font-medium transition-all ${
                activeFilter === cat
                  ? "text-white"
                  : "text-[var(--fg-2)] border border-[var(--border)] bg-[var(--bg-3)]"
              }`}
              style={activeFilter === cat ? { background: "var(--fig-purple)" } : {}}
            >
              {cat}
            </button>
          ))}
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
              <h4 className="fig-section-label mb-4">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <h3 className="text-xl font-bold text-[var(--fg)] mb-6 flex items-center gap-2">
          <GraduationCap size={18} style={{ color: "var(--accent)" }} />
          Education
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {education.map((edu) => (
            <div key={edu.school} className="fig-panel p-4 flex items-start gap-4">
              <div className="mt-0.5 w-2 h-2 rounded-full shrink-0" style={{ background: "var(--accent)" }} />
              <div>
                <p className="font-semibold text-sm text-[var(--fg)]">{edu.school}</p>
                {edu.program && (
                  <p className="text-xs font-mono mt-0.5" style={{ color: "var(--accent)" }}>{edu.program}</p>
                )}
                <p className="text-xs text-[var(--fg-2)] mt-0.5">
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
