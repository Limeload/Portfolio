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
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "Menlo", "monospace"],
      },
      /* Figma's exact surface palette */
      colors: {
        fig: {
          canvas:  "#1e1e1e",
          panel:   "#2c2c2c",
          panel3:  "#383838",
          hover:   "#444444",
          border:  "#3d3d3d",
          border2: "#555555",
          text:    "#e5e5e5",
          text2:   "#b3b3b3",
          text3:   "#858585",
          text4:   "#545454",
          purple:  "#a259ff",
          purple2: "#c084fc",
          blue:    "#18a0fb",
          green:   "#1bc47d",
          red:     "#f56b46",
          yellow:  "#ffcd29",
          pink:    "#ea5aff",
        },
      },
      /* Figma's precise spacing (4px grid) */
      spacing: {
        px: "1px",
        0:  "0",
        1:  "4px",
        2:  "8px",
        3:  "12px",
        4:  "16px",
        5:  "20px",
        6:  "24px",
        7:  "28px",
        8:  "32px",
        9:  "36px",
        10: "40px",
        12: "48px",
        14: "56px",
        16: "64px",
        20: "80px",
        24: "96px",
        28: "112px",
        32: "128px",
        36: "144px",
        40: "160px",
        48: "192px",
        56: "224px",
        64: "256px",
      },
      /* Figma's border-radius scale */
      borderRadius: {
        none: "0",
        sm:   "3px",
        DEFAULT: "6px",
        md:   "8px",
        lg:   "10px",
        xl:   "12px",
        "2xl":"16px",
        full: "9999px",
      },
      /* Figma's type scale */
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
        "56": ["56px", { lineHeight: "64px" }],
        "72": ["72px", { lineHeight: "80px" }],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-8px)" },
        },
        "gradient-shift": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up":       "fade-up 0.45s ease-out forwards",
        float:           "float 5s ease-in-out infinite",
        "gradient-shift":"gradient-shift 6s linear infinite",
        "spin-slow":     "spin-slow 20s linear infinite",
        "pulse-slow":    "pulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
