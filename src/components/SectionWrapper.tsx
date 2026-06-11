"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  tinted?: boolean;   // alternate light-gray background
  index?: number;     // frame number label (01, 02 …)
}

export function SectionWrapper({
  id,
  children,
  className = "",
  tinted = false,
  index,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${tinted ? "bg-[var(--bg-2)]" : "bg-transparent"} ${className}`}
      style={tinted ? { borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" } : {}}
    >
      {/* Figma frame label */}
      {index !== undefined && (
        <span
          className="absolute top-6 right-6 font-mono text-[10px] font-semibold tracking-widest select-none pointer-events-none"
          style={{ color: "var(--border-2)" }}
          aria-hidden="true"
        >
          {String(index).padStart(2, "0")}
        </span>
      )}

      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
