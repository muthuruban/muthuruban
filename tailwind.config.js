/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#070B12",
        github: "#0D1117",
        panel: "#111827",
        panelSoft: "#161B22",
        borderGlow: "rgba(125, 211, 252, 0.22)",
        textStrong: "#E6EDF3",
        textMuted: "#8B949E",
        neonBlue: "#58A6FF",
        neonGreen: "#3FB950",
        softCyan: "#7DD3FC",
        signalAmber: "#D29922",
      },
      boxShadow: {
        glow: "0 0 36px rgba(88, 166, 255, 0.16)",
        greenGlow: "0 0 28px rgba(63, 185, 80, 0.18)",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
