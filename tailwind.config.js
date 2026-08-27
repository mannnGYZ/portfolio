/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        void: "#050505",
        panel: "#141414",
        paper: "#f3f2ee",
        bone: "#c9c7c0",
        ash: "#8a8a85",
        smoke: "#3d3d3a",
        line: "rgba(243,242,238,0.14)",
      },
      fontFamily: {
        display: ["'Oswald'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        tightest2: "-0.04em",
        wide2: "0.28em",
        wide3: "0.4em",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};
