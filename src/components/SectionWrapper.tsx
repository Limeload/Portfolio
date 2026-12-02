"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  DoodleCornerBracket, DoodleSmallStar, DoodleWave,
  DoodleZigzag, DoodleDots, DoodleCross, DoodleUnderline,
} from "@/components/ui/doodles";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  tinted?: boolean;
  index?: number;
}

const DOODLE_SETS = [
  // 0: resume
  <><DoodleCornerBracket className="absolute top-8 right-10" opacity={0.16} /><DoodleSmallStar className="absolute top-10 right-20" color="#0EA5E9" opacity={0.15} /></>,
  // 1: experience
  <><DoodleWave className="absolute top-10 right-8" color="#F2C94C" opacity={0.16} /><DoodleDots className="absolute top-8 right-32" color="#BE185D" opacity={0.14} /></>,
  // 2: projects
  <><DoodleZigzag className="absolute top-8 right-10" color="#65A30D" opacity={0.15} /><DoodleSmallStar className="absolute top-12 right-40" color="#7C3AED" opacity={0.14} /></>,
  // 3: awards
  <><DoodleCross className="absolute top-8 right-10" color="#EA580C" opacity={0.16} /><DoodleWave className="absolute top-12 right-14" color="#F2C94C" opacity={0.14} /></>,
  // 4: contact / other
  <><DoodleUnderline className="absolute top-8 right-8" color="#0EA5E9" opacity={0.15} /><DoodleSmallStar className="absolute top-6 right-32" color="#BE185D" opacity={0.14} /></>,
];

export function SectionWrapper({ id, children, className = "", tinted = false, index = 0 }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const doodles = DOODLE_SETS[index % DOODLE_SETS.length];

  return (
    <section
      id={id}
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={tinted
        ? {
            background: "rgba(242,201,76,0.06)",
            borderTop: "1.5px solid #27272A",
            borderBottom: "1.5px solid #27272A",
          }
        : {}}
    >
      {/* Per-section doodle accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {doodles}
      </div>

      <div className="py-28 px-5 sm:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
