const colors = require("tailwindcss/colors");

// The existing markup uses slate / blue / purple / pink / gray utilities.
// Re-mapping those palettes restyles the whole site (near-black + one warm orange accent)
// without touching any copy or class names.
const orange = {
  50: "#fff4ed",
  100: "#ffe6d5",
  200: "#ffc9aa",
  300: "#ffa574",
  400: "#ff8a4c",
  500: "#ff6a2b",
  600: "#ea5414",
  700: "#c24110",
  800: "#9a3514",
  900: "#7c2d12",
};
const amber = {
  300: "#ffd08a",
  400: "#ffb454",
  500: "#ff9a2e",
  600: "#e8791a",
  700: "#c15f12",
};

module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#ff6a2b",
        gray: colors.neutral,
        slate: {
          50: "#fafafa",
          100: "#f4f4f4",
          200: "#e5e5e5",
          300: "#cfcfcf",
          400: "#a3a3a3",
          500: "#737373",
          600: "#3d3d3d",
          700: "#262626",
          800: "#161616",
          900: "#0b0b0b",
          950: "#030303",
        },
        blue: orange,
        purple: amber,
        pink: { 400: "#ffcf8a", 500: "#ffb454", 600: "#ff9a2e" },
      },
      animation: {
        fadeIn: "fadeIn 0.8s ease-out",
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "Fira Code", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
