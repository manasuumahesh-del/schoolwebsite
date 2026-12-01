import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        navy: {
          50: "#eef3fb", 100: "#d6e1f4", 200: "#adc3e9", 300: "#7c9dd8", 400: "#4c74c1",
          500: "#2f56a3", 600: "#21418a", 700: "#1a3370", 800: "#13265a", 900: "#0b1a42", 950: "#07112d",
        },
        sky: { 50: "#f0f9ff", 100: "#e0f2fe", 200: "#bae6fd", 300: "#7dd3fc", 400: "#38bdf8", 500: "#0ea5e9", 600: "#0284c7" },
        crest: { saffron: "#EF7D22", leaf: "#22A447", ribbon: "#9B2A9E" },
        gold: { 50: "#fdf9ec", 100: "#f9efc9", 200: "#f3dd8f", 300: "#ecc655", 400: "#e3b02e", 500: "#c8921b", 600: "#a87214", 700: "#855514" },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans Variable'", "system-ui", "sans-serif"],
        display: ["'Fraunces Variable'", "Georgia", "serif"],
        kannada: ["'Noto Serif Kannada Variable'", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(11, 26, 66, 0.18)",
        glow: "0 0 0 1px rgba(227,176,46,.35), 0 20px 50px -20px rgba(227,176,46,.45)",
      },
      backgroundImage: {
        "grid-light": "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: { marquee: "marquee 40s linear infinite", shimmer: "shimmer 1.6s infinite" },
    },
  },
  plugins: [],
};
export default config;
