"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronRight, Lightbulb, BookOpen } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = [
  "All",
  "Prototyping",
  "UI Design",
  "Interaction Design",
  "AI Product Design",
  "UX Research",
  "UX Writing",
  "Accessibility",
  "Design Systems",
];

/* Warhol 6-color cycle for cards */
const CARD_COLORS = ["#FFE033", "#E8004D", "#00C8FF", "#FF5A1F", "#A8E63D", "#9B00FF"];
const CARD_TEXT   = ["#0A0A0A", "#ffffff", "#0A0A0A", "#ffffff", "#0A0A0A", "#ffffff"];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const color = CARD_COLORS[projects.indexOf(project) % 6];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(10,10,10,0.75)" }}
      onClick={onClose}
      role="dialog"
      aria-modal
      aria-label={project.title}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotate: -1 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{
          background: "#FAFAF5",
          border: "3px solid #0A0A0A",
          borderRadius: "4px",
          boxShadow: `8px 8px 0 ${color}, 12px 12px 0 #0A0A0A`,
          padding: "32px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 font-black transition-colors"
          style={{ color: "#0A0A0A", borderRadius: "2px" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#FFE033")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Stage label */}
        <p className="text-[10px] font-black uppercase tracking-widest mb-3" style={{ color: "var(--fg-4)" }}>
          {project.stage}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.category.map((cat) => (
            <span key={cat} className="chip-purple text-xs">{cat}</span>
          ))}
        </div>

        <h3
          className="text-2xl font-black text-[var(--fg)] mb-2 uppercase"
          style={{ fontFamily: "var(--font-anton), Anton, sans-serif", textShadow: `2px 2px 0 ${color}` }}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--fg-3)" }}>{project.description}</p>

        <div className="mb-6">
          <h4 className="font-black text-sm text-[var(--fg)] mb-3 flex items-center gap-2 uppercase tracking-wide">
            <ChevronRight size={14} style={{ color: "#E8004D" }} />
            Key Design Decisions
          </h4>
          <ul className="space-y-2">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>
                <span
                  className="mt-1.5 w-2 h-2 shrink-0"
                  style={{ background: CARD_COLORS[i % 6], border: "1.5px solid #0A0A0A", borderRadius: "1px" }}
                />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="p-4 mb-6"
          style={{ background: "rgba(255,224,51,0.2)", border: "2px solid #FFE033", boxShadow: "3px 3px 0 #0A0A0A" }}
        >
          <h4 className="font-black text-sm mb-3 flex items-center gap-2 uppercase tracking-wide" style={{ color: "#E8004D" }}>
            <Lightbulb size={14} />
            Lessons Learned
          </h4>
          <ul className="space-y-2">
            {project.lessonsLearned.map((lesson, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>
                <span
                  className="mt-1.5 w-2 h-2 shrink-0"
                  style={{ background: "#FFE033", border: "1.5px solid #0A0A0A", borderRadius: "1px" }}
                />
                {lesson}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="chip-default">{t}</span>
          ))}
        </div>

        {project.resourceUrl && (
          <a
            href={project.resourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs inline-flex"
          >
            <BookOpen size={13} /> Reference Resource
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project, onClick, colorIndex,
}: {
  project: Project; onClick: () => void; colorIndex: number;
}) {
  const bg   = CARD_COLORS[colorIndex % 6];
  const text = CARD_TEXT[colorIndex % 6];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, rotate: -0.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fig-card group cursor-pointer flex flex-col overflow-hidden"
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      aria-label={`View ${project.title} details`}
    >
      {/* Color block header */}
      <div
        className="relative h-36 flex flex-col items-start justify-between p-4"
        style={{ background: bg, borderBottom: "2px solid #0A0A0A" }}
      >
        {/* Stage label */}
        <span
          className="text-[9px] font-black uppercase tracking-widest opacity-60"
          style={{ color: text }}
        >
          {project.stage.split("—")[0].trim()}
        </span>
        {/* Categories */}
        <div className="flex flex-wrap gap-1.5">
          {project.category.map((cat) => (
            <span
              key={cat}
              className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5"
              style={{
                background: "#0A0A0A",
                color: bg,
                border: "1px solid #0A0A0A",
                borderRadius: "1px",
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3
          className="font-black text-sm text-[var(--fg)] mb-1.5 uppercase tracking-wide leading-tight"
          style={{ fontFamily: "var(--font-anton), Anton, sans-serif" }}
        >
          {project.title}
        </h3>
        <p className="text-xs leading-relaxed mb-4 flex-1 line-clamp-3" style={{ color: "var(--fg-3)" }}>
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="chip-default text-[10px]">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="chip-default text-[10px]">+{project.tech.length - 4}</span>
          )}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          {project.resourceUrl && (
            <a
              href={project.resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="transition-colors"
              style={{ color: "var(--fg-3)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#00C8FF")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--fg-3)")}
              aria-label="Reference resource"
            >
              <ExternalLink size={14} />
            </a>
          )}
          <button
            className="ml-auto text-[10px] font-black uppercase tracking-wider"
            style={{ color: bg === "#FAFAF5" ? "#E8004D" : bg }}
            tabIndex={-1}
          >
            Case Study →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter as ProjectCategory));

  return (
    <>
      <SectionWrapper id="projects" index={3}>
        <div className="section-divider" />
        <h2 className="section-heading mb-2">Projects</h2>
        <p className="section-sub mb-10">
          20 UX/UI projects across 6 learning stages — prototyping, service design, UX writing, accessibility, AI product design, and design systems.
        </p>

        {/* Filter buttons */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((f, i) => {
            const isActive = activeFilter === f;
            const col = CARD_COLORS[i % 6];
            return (
              <button
                key={f}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider transition-all"
                style={isActive
                  ? {
                      background: col,
                      color: CARD_TEXT[i % 6],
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
                {f}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                colorIndex={projects.indexOf(project)}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center py-16 font-mono font-bold uppercase tracking-widest" style={{ color: "var(--fg-4)" }}>
            No projects in this category yet.
          </p>
        )}
      </SectionWrapper>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
