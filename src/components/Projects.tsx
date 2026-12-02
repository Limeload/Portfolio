"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Lightbulb, BookOpen } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = [
  "All", "Prototyping", "UI Design", "Interaction Design",
  "AI Product Design", "UX Research", "UX Writing", "Accessibility", "Design Systems",
];

/* Subtle image-bg tints per category */
const CATEGORY_TINT: Record<string, string> = {
  "Prototyping":        "#EEF2ED",
  "UI Design":          "#EDF0F5",
  "Interaction Design": "#F5F0EE",
  "AI Product Design":  "#EEF2ED",
  "UX Research":        "#F5F2ED",
  "UX Writing":         "#EEF0F5",
  "Accessibility":      "#F0EEF5",
  "Design Systems":     "#EDF5EE",
};

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(28,26,23,0.6)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal
      aria-label={project.title}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
          padding: "0",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal image header */}
        {project.image && (
          <div className="relative w-full h-48 overflow-hidden rounded-t-2xl">
            <Image src={project.image} alt={project.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        )}

        <div className="p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-[var(--fg-3)] hover:bg-[var(--bg-2)] hover:text-[var(--fg)] transition-all"
            aria-label="Close"
          >
            <X size={16} />
          </button>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.category.map((cat) => (
              <span key={cat} className="chip-accent text-[11px]">{cat}</span>
            ))}
          </div>

          <h3
            className="text-2xl text-[var(--fg)] mb-2 leading-tight"
            style={{ fontFamily: "var(--font-display), serif", fontWeight: 400 }}
          >
            {project.title}
          </h3>
          <p className="text-[14px] leading-relaxed mb-6 text-[var(--fg-3)]">{project.description}</p>

          <div className="mb-6">
            <h4 className="text-[12px] font-semibold text-[var(--fg)] mb-3 flex items-center gap-2 uppercase tracking-widest">
              <ChevronRight size={13} className="text-[var(--accent)]" />
              Design decisions
            </h4>
            <ul className="space-y-2.5">
              {project.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-[var(--fg-2)]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="p-4 rounded-xl mb-6"
            style={{ background: "var(--accent-light)", border: "1px solid rgba(46,93,62,0.15)" }}
          >
            <h4 className="text-[12px] font-semibold mb-3 flex items-center gap-2 uppercase tracking-widest text-[var(--accent)]">
              <Lightbulb size={13} />
              What I learned
            </h4>
            <ul className="space-y-2">
              {project.lessonsLearned.map((lesson, i) => (
                <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-[var(--fg-2)]">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  {lesson}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span key={t} className="chip-default">{t}</span>
            ))}
          </div>

          {project.resourceUrl && (
            <a
              href={project.resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-[12px] inline-flex"
            >
              <BookOpen size={12} /> Reference
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project, onClick,
}: {
  project: Project; onClick: () => void;
}) {
  const tint = CATEGORY_TINT[project.category[0]] ?? "#F0ECE5";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fig-card group cursor-pointer flex flex-col"
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      aria-label={`View ${project.title}`}
    >
      {/* Image area */}
      <div
        className="relative overflow-hidden"
        style={{ background: tint, aspectRatio: "16/9" }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full" style={{ background: tint }} />
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.category.slice(0, 2).map((cat) => (
            <span key={cat} className="chip-accent">{cat}</span>
          ))}
        </div>

        <h3
          className="text-[15px] font-medium text-[var(--fg)] mb-2 leading-snug"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {project.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-[var(--fg-3)] line-clamp-2 flex-1">
          {project.tagline}
        </p>

        <div
          className="mt-4 pt-4 flex items-center justify-between"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span className="text-[11px] text-[var(--fg-4)]">{project.stage.split("—")[1]?.trim()}</span>
          <span className="text-[12px] font-medium text-[var(--accent)] group-hover:translate-x-0.5 transition-transform">
            View →
          </span>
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
          20 projects across prototyping, service design, writing, accessibility, and design systems.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by category">
          {FILTERS.map((f) => {
            const active = f === activeFilter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f)}
                className="px-3.5 py-1.5 text-[12px] font-medium rounded-full transition-all"
                style={{
                  background: active ? "var(--fg)" : "var(--bg-2)",
                  color: active ? "var(--bg)" : "var(--fg-3)",
                  border: `1px solid ${active ? "var(--fg)" : "var(--border)"}`,
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </SectionWrapper>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
