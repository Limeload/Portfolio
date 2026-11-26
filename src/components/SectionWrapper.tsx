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

/* Warhol 6-color cycle for section frame labels */
const WARHOL_COLORS = ["#FFE033", "#E8004D", "#00C8FF", "#FF5A1F", "#A8E63D", "#9B00FF"];

export function SectionWrapper({
  id,
  children,
  className = "",
  tinted = false,
  index,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const accentColor = index !== undefined
    ? WARHOL_COLORS[(index - 1) % WARHOL_COLORS.length]
    : WARHOL_COLORS[0];

  return (
    <section
      id={id}
      ref={ref}
      className={`relative ${className}`}
      style={tinted
        ? {
            background: "rgba(255,249,224,0.6)",
            borderTop: "2px solid #0A0A0A",
            borderBottom: "2px solid #0A0A0A",
            boxShadow: "inset 0 2px 0 rgba(255,224,51,0.3)",
          }
        : {}}
    >
      {/* Warhol color-coded frame index label */}
      {index !== undefined && (
        <span
          className="absolute top-5 right-5 font-mono text-[10px] font-black tracking-widest select-none pointer-events-none px-1.5 py-0.5"
          style={{
            color: "#0A0A0A",
            background: accentColor,
            border: "1.5px solid #0A0A0A",
            borderRadius: "1px",
            boxShadow: "2px 2px 0 #0A0A0A",
          }}
          aria-hidden="true"
        >
          {String(index).padStart(2, "0")}
        </span>
      )}

      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
