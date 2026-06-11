"use client";

import { motion } from "framer-motion";
import { ExternalLink, Trophy, Award, Mic, Star } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { awards, type AwardCategory } from "@/data/awards";

const CATEGORY_META: Record<
  AwardCategory,
  { label: string; icon: React.ReactNode; chipClass: string }
> = {
  certification: { label: "Certification", icon: <Award size={14} />, chipClass: "chip-purple" },
  hackathon:     { label: "Hackathon",     icon: <Trophy size={14} />, chipClass: "chip-blue" },
  scholarship:   { label: "Scholarship",   icon: <Star size={14} />,   chipClass: "chip-blue" },
  recognition:   { label: "Recognition",   icon: <Star size={14} />,   chipClass: "chip-purple" },
  speaking:      { label: "Speaking",      icon: <Mic size={14} />,    chipClass: "chip-green" },
};

export function Awards() {
  return (
    <SectionWrapper id="awards" index={9}>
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
              className="fig-panel p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`${meta.chipClass} text-xs`}>
                  {meta.icon}
                  <span className="ml-1">{meta.label}</span>
                </span>
                {award.credentialUrl && (
                  <a
                    href={award.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-3)] transition-colors hover:text-[var(--fig-purple)]"
                    aria-label="View credential"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-sm text-[var(--fg)] leading-snug">{award.title}</h3>
                <p className="text-xs font-mono text-[var(--fg-2)] mt-1">
                  {award.issuer} · {award.date}
                </p>
              </div>

              {award.description && (
                <p className="text-xs text-[var(--fg-2)] leading-relaxed">{award.description}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
