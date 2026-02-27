import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E8",
        "warm-white": "#FDFAF5",
        sand: "#E8DFD0",
        gold: "#C4963A",
        "gold-light": "#E8C472",
        amber: "#8B5E3C",
        deep: "#1C1410",
        muted: "#7A6A5A",
        text: "#2D2520",
        success: "#4A9B6B",
        error: "#C45A3A",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
