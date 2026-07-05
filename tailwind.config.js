/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F7F1E3",
        creamSoft: "#EFE6D0",
        ink: "#1C1912",
        inkSoft: "#5C5748",
        mustard: "#E8A33D",
        mustardDeep: "#C97F1F",
        maroon: "#8B2635",
        line: "#E2D8BE",
      },
      fontFamily: {
        display: ["'DM Serif Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
