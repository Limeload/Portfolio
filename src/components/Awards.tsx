"use client";

import { motion } from "framer-motion";
import { ExternalLink, Trophy, Award, Mic, Star } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { awards, type AwardCategory } from "@/data/awards";

const CATEGORY_META: Record<
  AwardCategory,
  { label: string; icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  certification: {
    label: "Certification",
    icon: <Award size={14} />,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/30",
  },
  hackathon: {
    label: "Hackathon",
    icon: <Trophy size={14} />,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
  },
  scholarship: {
    label: "Scholarship",
    icon: <Star size={14} />,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/30",
  },
  recognition: {
    label: "Recognition",
    icon: <Star size={14} />,
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/30",
  },
  speaking: {
    label: "Speaking",
    icon: <Mic size={14} />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
  },
};

export function Awards() {
  return (
    <SectionWrapper id="awards">
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Accomplishments & Awards</h2>
      <p className="section-sub mb-12">Credentials, competitions, and community contributions.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {awards.map((award, i) => {
          const meta = CATEGORY_META[award.category];
          return (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`chip ${meta.bg} ${meta.border} ${meta.color} text-xs`}>
                  {meta.icon}
                  <span className="ml-1">{meta.label}</span>
                </span>
                {award.credentialUrl && (
                  <a
                    href={award.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] hover:text-violet-400 transition-colors"
                    aria-label="View credential"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-sm text-[var(--fg)] leading-snug">{award.title}</h3>
                <p className="text-xs font-mono text-[var(--fg-muted)] mt-1">
                  {award.issuer} · {award.date}
                </p>
              </div>

              {award.description && (
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed">{award.description}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
