import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f7fe",
          100: "#e9effd",
          400: "#868cff",
          500: "#4318ff",
          600: "#3a16d9",
        },
        navy: {
          700: "#1b2559",
          800: "#111c44",
          900: "#0b1437",
        },
      },
      fontFamily: {
        dm: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;