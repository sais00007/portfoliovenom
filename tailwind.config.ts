import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#020303",
        "bio-dark": "#080A0A",
        "card-dark": "#0D1010",
        "elevated-dark": "#0D1010",
        graphite: "#171A1A",
        "symbiote-white": "#F2F4F1",
        "muted-white": "#AEB5B5",
        "text-primary": "#F2F4F1",
        "text-secondary": "#AEB5B5",
        "text-muted": "#606868",
        "venom-cyan": "#00A8D6",
        "electric-blue": "#0077A8",
        "deep-blue": "#063447",
        "accent-crimson": "#063447",
        "accent-red": "#8B1018",
        "accent-bright": "#00A8D6",
        "accent-blue": "#0077A8",
        "tech-blue": "#00A8D6",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "var(--font-oswald)", "Bebas Neue", "Oswald", "Impact", "sans-serif"],
        oswald: ["var(--font-oswald)", "Oswald", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      animation: {
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "tendril-flow": "tendrilFlow 10s ease-in-out infinite alternate",
        "float-gentle": "floatGentle 6s ease-in-out infinite",
        "border-glow": "borderGlow 3s ease-in-out infinite alternate",
        "symbiote-pulse": "symbiotePulse 8s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.04)" },
        },
        tendrilFlow: {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "1000" },
        },
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        borderGlow: {
          "0%": { borderColor: "rgba(0, 168, 214, 0.2)", boxShadow: "0 0 5px rgba(0, 168, 214, 0.1)" },
          "100%": { borderColor: "rgba(0, 168, 214, 0.6)", boxShadow: "0 0 20px rgba(0, 168, 214, 0.3)" },
        },
        symbiotePulse: {
          "0%, 100%": { filter: "brightness(1) contrast(1)" },
          "50%": { filter: "brightness(1.15) contrast(1.1)" },
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "symbiote-grid":
          "linear-gradient(to right, rgba(242, 244, 241, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(242, 244, 241, 0.02) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
