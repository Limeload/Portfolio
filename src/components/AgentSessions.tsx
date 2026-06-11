"use client";

import { motion } from "framer-motion";
import { Code2, Play, Terminal, Lightbulb, Clock } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { agentSessions } from "@/data/agentSessions";

const TOOL_STYLES: Record<string, { bg: string; border: string; text: string }> = {
  "Claude Code": { bg: "bg-violet-500/10", border: "border-violet-500/30", text: "text-violet-400" },
  Cursor: { bg: "bg-sky-500/10", border: "border-sky-500/30", text: "text-sky-400" },
  "GitHub Copilot": { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400" },
  Aider: { bg: "bg-pink-500/10", border: "border-pink-500/30", text: "text-pink-400" },
  Devin: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400" },
};

function SessionCard({ session }: { session: (typeof agentSessions)[number] }) {
  const style = TOOL_STYLES[session.tool] ?? TOOL_STYLES["Claude Code"];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative card overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-2.5 bg-ink-900/60 border-b border-[var(--border)]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 text-center">
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            $ {session.tool.toLowerCase().replace(/ /g, "_")} session
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className={`chip ${style.bg} ${style.border} ${style.text} text-xs font-mono`}>
            <Terminal size={10} className="mr-1" />
            {session.tool}
          </span>
          <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)] font-mono">
            {session.duration && (
              <span className="flex items-center gap-1">
                <Clock size={10} />
                {session.duration}
              </span>
            )}
            <span>
              {new Date(session.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
            </span>
          </div>
        </div>

        <h3 className="font-bold text-base text-[var(--fg)] leading-snug mb-3 font-mono">
          {session.title}
        </h3>

        <div className="mb-4 p-3 rounded-lg bg-[var(--bg)]/60 border border-[var(--border)]">
          <p className="text-xs font-mono text-[var(--fg-muted)] mb-1 uppercase tracking-widest">
            {`// what was built`}
          </p>
          <p className="text-sm text-[var(--fg)] leading-relaxed font-mono">{session.whatWasBuilt}</p>
        </div>

        <div className="mb-5">
          <p className="text-xs font-mono text-violet-400 mb-2.5 flex items-center gap-1.5">
            <Lightbulb size={11} />
            key_takeaways:
          </p>
          <ul className="space-y-1.5">
            {session.takeaways.map((t, i) => (
              <li key={i} className="flex gap-2 text-xs text-[var(--fg-muted)] font-mono leading-relaxed">
                <span className="text-violet-500 shrink-0">&rarr;</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          {session.repoUrl && (
            <a
              href={session.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-[var(--fg-muted)] hover:text-violet-400 transition-colors"
            >
              <Code2 size={12} /> repo
            </a>
          )}
          {session.recordingUrl && (
            <a
              href={session.recordingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-[var(--fg-muted)] hover:text-violet-400 transition-colors"
            >
              <Play size={12} /> recording
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function AgentSessions() {
  return (
    <SectionWrapper id="sessions">
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Agent Coding Sessions</h2>
      <p className="section-sub mb-12">
        Agentic workflows in practice &mdash; what I built, what I learned, and what actually saved time.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agentSessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))}
      </div>
    </SectionWrapper>
  );
}
