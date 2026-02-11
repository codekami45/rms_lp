import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Semantic text colors from @layer base (globals.css) — adapt to light/dark via :root/.dark
        primary: "rgb(var(--foreground))",
        secondary: "rgb(var(--secondary))",
        muted: "rgb(var(--muted))",
        accent: "rgb(var(--accent))",
        // Non-text tokens (backgrounds/borders) for components that need them
        background: "rgb(var(--background))",
        surface: "rgb(var(--surface))",
        border: "rgb(var(--border))",
        foreground: "rgb(var(--foreground))",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
