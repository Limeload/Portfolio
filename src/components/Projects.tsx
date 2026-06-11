"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronRight, Lightbulb, Code2 } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { projects, type Project, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const FILTERS: Filter[] = ["All", "AI-ML", "LLM", "Full-Stack"];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal
      aria-label={project.title}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto fig-panel bg-[var(--bg-2)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-secondary)] transition-colors"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.category.map((cat) => (
            <span key={cat} className="chip-purple text-xs">
              {cat}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-[var(--fg)] mb-2">{project.title}</h3>
        <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-6">{project.description}</p>

        <div className="rounded-lg border border-dashed border-[var(--border)] p-6 mb-6 text-center">
          <p className="text-xs font-mono text-[var(--fg-muted)]">[ Architecture diagram &mdash; add your image here ]</p>
        </div>

        <div className="mb-6">
          <h4 className="font-semibold text-sm text-[var(--fg)] mb-3 flex items-center gap-2">
            <ChevronRight size={14} style={{ color: "var(--fig-purple)" }} />
            Key Features
          </h4>
          <ul className="space-y-2">
            {project.bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm text-[var(--fg-2)] leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--fig-purple)", opacity: 0.6 }} />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 p-4 rounded-lg" style={{ background: "var(--fig-purple-t)", border: "1px solid var(--fig-purple)" }}>
          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2" style={{ color: "var(--fig-purple)" }}>
            <Lightbulb size={14} />
            Lessons Learned
          </h4>
          <ul className="space-y-2">
            {project.lessonsLearned.map((lesson, i) => (
              <li key={i} className="flex gap-3 text-sm text-[var(--fg-2)] leading-relaxed">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--fig-purple)", opacity: 0.4 }} />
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

        <div className="flex gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs"
            >
              <Code2 size={14} /> GitHub
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="fig-card group cursor-pointer flex flex-col overflow-hidden"
      onClick={onClick}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick()}
      aria-label={`View ${project.title} details`}
    >
      <div className="relative h-44 overflow-hidden canvas-bg" style={{ background: "var(--bg-3)" }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-xs" style={{ color: "var(--fig-purple)", opacity: 0.5 }}>{project.title}</span>
        </div>
        <div className="absolute top-3 left-3 flex gap-1.5">
          {project.category.map((cat) => (
            <span key={cat} className="chip-purple text-[10px] backdrop-blur-sm">
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-base text-[var(--fg)] transition-colors mb-1.5" style={{ color: "var(--fg)" }}>
          {project.title}
        </h3>
        <p className="text-xs text-[var(--fg-2)] leading-relaxed mb-4 line-clamp-2 flex-1">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="chip-default text-[10px]">{t}</span>
          ))}
          {project.tech.length > 5 && (
            <span className="chip-default text-[10px]">+{project.tech.length - 5}</span>
          )}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--fg-3)] transition-colors hover:text-[var(--fig-purple)]"
              aria-label="GitHub repository"
            >
              <Code2 size={15} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-[var(--fg-3)] transition-colors hover:text-[var(--fig-purple)]"
              aria-label="Live demo"
            >
              <ExternalLink size={15} />
            </a>
          )}
          <button
            className="ml-auto text-xs font-mono hover:underline"
            style={{ color: "var(--fig-purple)" }}
            tabIndex={-1}
          >
            Details &rarr;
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
        <p className="section-sub mb-10">End-to-end systems, shipped and documented.</p>

        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={activeFilter === f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded text-[12px] font-medium transition-all ${
                activeFilter === f
                  ? "text-white"
                  : "text-[var(--fg-2)] hover:text-[var(--fg)] border border-[var(--border)] bg-[var(--bg-3)]"
              }`}
              style={activeFilter === f ? { background: "var(--fig-purple)" } : {}}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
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
