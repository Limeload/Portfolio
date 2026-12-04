"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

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
      className={`relative overflow-hidden ${className}`}
      style={tinted
        ? {
            background: "rgba(242,201,76,0.06)",
            borderTop: "1.5px solid #27272A",
            borderBottom: "1.5px solid #27272A",
          }
        : {}}
    >
      {/* Pop-art doodle background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/Pop-Art-Doodle-Background.svg"
          alt=""
          fill
          className="object-cover"
          style={{ opacity: 0.14 }}
        />
      </div>

      <div className="relative z-10 py-28 px-5 sm:px-8 max-w-7xl mx-auto">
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
