"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star, GitFork, Code2 } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-32 rounded-lg bg-[var(--bg-secondary)] animate-pulse" />
    ),
  }
);

interface Repo {
  name: string;
  description: string;
  url: string;
  stars: number;
  forks: number;
  language?: string;
}

interface GitHubActivityProps {
  repos: Repo[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#555555",
  TypeScript: "#333333",
  JavaScript: "#888888",
  HTML: "#444444",
  CSS: "#666666",
  "Jupyter Notebook": "#777777",
};

export function GitHubActivity({ repos }: GitHubActivityProps) {
  return (
    <SectionWrapper id="github" index={5}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">GitHub Activity</h2>
      <p className="section-sub mb-12">
        Consistently shipping.{" "}
        <a
          href="https://github.com/Limeload"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: "var(--fig-purple)" }}
        >
          github.com/Limeload
        </a>
      </p>

      <div className="fig-panel p-6 mb-10 overflow-x-auto">
        <GitHubCalendar
          username="Limeload"
          colorScheme="light"
          blockSize={12}
          blockMargin={4}
          fontSize={12}
          theme={{
            light: ["#e8e8e8", "#c0c0c0", "#909090", "#606060", "#1a1a1a"],
            dark:  ["#e8e8e8", "#c0c0c0", "#909090", "#606060", "#1a1a1a"],
          }}
        />
      </div>

      {repos.length > 0 ? (
        <div>
          <h3 className="text-lg font-bold text-[var(--fg)] mb-6">Top Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="fig-card p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code2 size={14} className="text-[var(--fg-muted)]" />
                    <span className="font-semibold text-sm text-[var(--fg)] transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink size={12} className="text-[var(--fg-muted)] shrink-0 mt-0.5" />
                </div>

                {repo.description && (
                  <p className="text-xs text-[var(--fg-muted)] leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>
                )}

                <div className="flex items-center gap-4 mt-auto">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#6b6b8a" }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                    <Star size={11} /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                    <GitFork size={11} /> {repo.forks}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      ) : (
        <div className="fig-panel p-6 text-center">
          <p className="text-sm text-[var(--fg-2)]">
            Repository data unavailable &mdash; GitHub API rate limit or network error.{" "}
            <a
              href="https://github.com/Limeload"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "var(--fig-purple)" }}
            >
              View on GitHub &rarr;
            </a>
          </p>
        </div>
      )}
    </SectionWrapper>
  );
}
