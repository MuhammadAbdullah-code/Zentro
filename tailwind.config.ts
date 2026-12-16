import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        zentro: {
          dark: "#134247",
          mint: "#0D9488",
          tint: "#E6F4F1",
          surface: "#F9FAF9",
          charcoal: "#1E293B",
          muted: "#475569",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(19, 66, 71, 0.08)",
        card: "0 4px 20px -2px rgba(19, 66, 71, 0.05)",
        float: "0 20px 40px -12px rgba(19, 66, 71, 0.16)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
