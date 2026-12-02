import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans:    ["var(--font-inter)",          "Inter",          "system-ui", "sans-serif"],
        mono:    ["var(--font-jetbrains-mono)", "JetBrains Mono", "Menlo",     "monospace"],
        display: ["var(--font-anton)",          "Anton",          "Impact",    "sans-serif"],
      },
      colors: {
        warhol: {
          yellow:  "#F2C94C",
          magenta: "#BE185D",
          cyan:    "#0EA5E9",
          orange:  "#EA580C",
          lime:    "#65A30D",
          purple:  "#7C3AED",
          black:   "#1A1A1A",
          white:   "#FAFAF8",
        },
        fig: {
          canvas:  "#FAFAF8",
          panel:   "#F5F3EA",
          panel3:  "#EDE9D6",
          hover:   "#F2C94C",
          border:  "#27272A",
          border2: "#3F3F46",
          text:    "#18181B",
          text2:   "#27272A",
          text3:   "#52525B",
          text4:   "#71717A",
          purple:  "#7C3AED",
          purple2: "#6D28D9",
          blue:    "#0EA5E9",
          green:   "#65A30D",
          red:     "#BE185D",
          yellow:  "#F2C94C",
          pink:    "#DB2777",
        },
      },
      borderRadius: {
        none:    "0",
        sm:      "4px",
        DEFAULT: "8px",
        md:      "8px",
        lg:      "10px",
        xl:      "12px",
        "2xl":   "16px",
        full:    "9999px",
      },
      fontSize: {
        "10": ["10px", { lineHeight: "14px" }],
        "11": ["11px", { lineHeight: "16px" }],
        "12": ["12px", { lineHeight: "18px" }],
        "13": ["13px", { lineHeight: "20px" }],
        "14": ["14px", { lineHeight: "22px" }],
        "16": ["16px", { lineHeight: "24px" }],
        "18": ["18px", { lineHeight: "26px" }],
        "22": ["22px", { lineHeight: "30px" }],
        "28": ["28px", { lineHeight: "36px" }],
        "36": ["36px", { lineHeight: "44px" }],
        "48": ["48px", { lineHeight: "56px" }],
        "72": ["72px", { lineHeight: "80px" }],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-8px)" },
        },
        "warhol-rainbow": {
          "0%":   { backgroundPosition: "0% 50%" },
          "50%":  { backgroundPosition: "150% 50%" },
          "100%": { backgroundPosition: "300% 50%" },
        },
        "pop-in": {
          "0%":   { opacity: "0", transform: "scale(0.85) rotate(-1deg)" },
          "60%":  { opacity: "1", transform: "scale(1.04) rotate(0.5deg)" },
          "80%":  { transform: "scale(0.98) rotate(-0.3deg)" },
          "100%": { transform: "scale(1) rotate(0deg)" },
        },
        "pulse-pop": {
          "0%,100%": { boxShadow: "0 0 0 3px rgba(232,0,77,0.30)", transform: "scale(1)" },
          "50%":     { boxShadow: "0 0 0 6px rgba(232,0,77,0.10)", transform: "scale(1.15)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        "fade-up":        "fade-up 0.4s cubic-bezier(0.16,1,0.3,1) forwards",
        float:            "float 5s ease-in-out infinite",
        "warhol-rainbow": "warhol-rainbow 4s linear infinite",
        "pop-in":         "pop-in 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "spin-slow":      "spin-slow 20s linear infinite",
        "pulse-pop":      "pulse-pop 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
