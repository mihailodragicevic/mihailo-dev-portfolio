import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0a",
        surface: "#111113",
        line: "rgba(245, 245, 245, 0.08)",
        fg: "#f5f5f5",
        muted: "#8a8a8e",
        accent: "#4F8EF7",
        accent2: "#A78BFA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": "clamp(3rem, 11vw, 9.5rem)",
        "display-lg": "clamp(2.5rem, 7vw, 6rem)",
        "display-md": "clamp(1.8rem, 4.5vw, 3.5rem)",
      },
      letterSpacing: {
        widest2: "0.3em",
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
