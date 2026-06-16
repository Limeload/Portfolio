"use client"

import { motion } from "framer-motion"

interface ShimmeringTextProps {
  text: string
}

export function ShimmeringText({ text }: ShimmeringTextProps) {
  return (
    <motion.span
      className="bg-clip-text text-transparent"
      style={{
        backgroundImage:
          "linear-gradient(90deg, #a259ff 0%, #18a0fb 40%, #ea5aff 70%, #a259ff 100%)",
        backgroundSize: "200% 100%",
      }}
      animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
    >
      {text}
    </motion.span>
  )
}
