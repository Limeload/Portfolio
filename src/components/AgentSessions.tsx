"use client";

import { motion } from "framer-motion";
import { Code2, Play, Terminal, Lightbulb, Clock } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { agentSessions } from "@/data/agentSessions";

const TOOL_STYLES: Record<string, { chipClass: string }> = {
  "Claude Code": { chipClass: "chip-purple" },
  Cursor: { chipClass: "chip-blue" },
  "GitHub Copilot": { chipClass: "chip-green" },
  Aider: { chipClass: "chip-purple" },
  Devin: { chipClass: "chip-blue" },
};

function SessionCard({ session }: { session: (typeof agentSessions)[number] }) {
  const style = TOOL_STYLES[session.tool] ?? TOOL_STYLES["Claude Code"];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative fig-panel overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--bg-3)] border-b border-[var(--border)]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 text-center">
          <span className="font-mono text-xs text-[var(--fg-2)]">
            $ {session.tool.toLowerCase().replace(/ /g, "_")} session
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className={`${style.chipClass} text-xs font-mono`}>
            <Terminal size={10} className="mr-1" />
            {session.tool}
          </span>
          <div className="flex items-center gap-2 text-xs text-[var(--fg-2)] font-mono">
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
          <p className="text-xs font-mono text-[var(--fg-2)] mb-1 uppercase tracking-widest">
            {`// what was built`}
          </p>
          <p className="text-sm text-[var(--fg)] leading-relaxed font-mono">{session.whatWasBuilt}</p>
        </div>

        <div className="mb-5">
          <p className="text-xs font-mono text-[var(--fig-purple)] mb-2.5 flex items-center gap-1.5">
            <Lightbulb size={11} />
            key_takeaways:
          </p>
          <ul className="space-y-1.5">
            {session.takeaways.map((t, i) => (
              <li key={i} className="flex gap-2 text-xs text-[var(--fg-2)] font-mono leading-relaxed">
                <span className="text-[var(--fig-purple)] shrink-0">&rarr;</span>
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
              className="flex items-center gap-1.5 text-xs font-mono text-[var(--fg-2)] hover:text-[var(--fig-purple)] transition-colors"
            >
              <Code2 size={12} /> repo
            </a>
          )}
          {session.recordingUrl && (
            <a
              href={session.recordingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-[var(--fg-2)] hover:text-[var(--fig-purple)] transition-colors"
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
    <SectionWrapper id="sessions" index={7}>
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
