import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#F3F6FA",
        "deep-slate": "#0F172A",
        "emerald-green": "#059669",
        "warm-amber": "#D97706",
        "ambient-mint": "#BEFFDC",
        "ambient-sky": "#E0F2FE",
      },
    },
  },
  plugins: [],
};
export default config;
