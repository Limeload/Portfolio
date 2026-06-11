"use client";

import { motion } from "framer-motion";
import { Plane, BookOpen, Dumbbell, Paintbrush, HandHeart } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { hobbies } from "@/data/hobbies";
import type { LucideIcon } from "lucide-react";

const HOBBY_ICONS: Record<string, LucideIcon> = {
  travel:      Plane,
  reading:     BookOpen,
  fitness:     Dumbbell,
  art:         Paintbrush,
  volunteering: HandHeart,
};

export function BeyondKeyboard() {
  return (
    <SectionWrapper id="beyond">
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Beyond the Keyboard</h2>
      <p className="section-sub mb-12">
        The things that keep me curious, grounded, and human outside of engineering.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {hobbies.map((hobby, i) => {
          const Icon = HOBBY_ICONS[hobby.id] ?? BookOpen;
          return (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className="fig-panel p-5 flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "var(--accent-t)" }}
              >
                <Icon size={20} style={{ color: "var(--accent)" }} />
              </div>
              <h3 className="font-semibold text-sm text-[var(--fg)]">{hobby.name}</h3>
              <p className="text-xs text-[var(--fg-2)] leading-relaxed">{hobby.description}</p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
