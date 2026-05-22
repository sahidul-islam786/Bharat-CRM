import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-orange":       "#FF9933",
        "dark-navy":          "#1E2E3D",
        "blue-accent":        "#06038D",
        "page-bg":            "#F4F7FA",
        "card-bg":            "#FFFFFF",
        border:               "#DDE2EC",
        success:              "#00B69B",
        warning:              "#F5BE5E",
        danger:               "#F04E55",
        "ai-purple":          "#06038D",
        "india-saffron":      "#FF9933",
        "text-primary":       "#1E2E3D",
        "text-secondary":     "#516F90",
        "text-placeholder":   "#99ACC2",
        "text-disabled":      "#B8C4D0",
      },
      fontFamily: {
        lexend: ["var(--font-lexend)", "sans-serif"],
        inter:  ["var(--font-inter)",  "sans-serif"],
        hind:   ["var(--font-hind)",   "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      screens: {
        xs: "375px",
      },
      /* make "scrollbar-hide" available as a Tailwind utility */
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // scrollbar-hide plugin (inline)
    function ({ addUtilities }: { addUtilities: (u: Record<string, Record<string, string>>) => void }) {
      addUtilities({
        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width":    "none",
        },
        ".scrollbar-hide::-webkit-scrollbar": {
          display: "none",
        },
      })
    },
  ],
};

export default config;
