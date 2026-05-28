import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body:    ["'DM Sans'", "sans-serif"],
      },
      colors: {
        space: {
          900: "#07050f",
          800: "#0d0b1a",
          700: "#151228",
        },
        violet: {
          400: "#c4b5fd",
          500: "#a78bfa",
          600: "#818cf8",
        },
        sky: {
          400: "#38bdf8",
        },
        rose: {
          300: "#fda4af",
        },
      },
    },
  },
  plugins: [],
};

export default config;
