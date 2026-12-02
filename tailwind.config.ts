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
          yellow:  "#FFE033",
          magenta: "#E8004D",
          cyan:    "#00C8FF",
          orange:  "#FF5A1F",
          lime:    "#A8E63D",
          purple:  "#9B00FF",
          black:   "#0A0A0A",
          white:   "#FAFAF5",
        },
        fig: {
          canvas:  "#FAFAF5",
          panel:   "#FFF9E0",
          panel3:  "#F2EED8",
          hover:   "#FFE033",
          border:  "#0A0A0A",
          border2: "#333333",
          text:    "#0A0A0A",
          text2:   "#2A2A2A",
          text3:   "#4A4A4A",
          text4:   "#808080",
          purple:  "#E8004D",
          purple2: "#9B00FF",
          blue:    "#00C8FF",
          green:   "#A8E63D",
          red:     "#E8004D",
          yellow:  "#FFE033",
          pink:    "#FF1D8E",
        },
      },
      borderRadius: {
        none:    "0",
        sm:      "2px",
        DEFAULT: "4px",
        md:      "4px",
        lg:      "6px",
        xl:      "8px",
        "2xl":   "10px",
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
