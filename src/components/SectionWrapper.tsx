"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  tinted?: boolean;
  index?: number;
}

export function SectionWrapper({ id, children, className = "", tinted = false }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${className}`}
      style={tinted
        ? {
            background: "rgba(255,249,224,0.55)",
            borderTop: "2px solid #0A0A0A",
            borderBottom: "2px solid #0A0A0A",
          }
        : {}}
    >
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
