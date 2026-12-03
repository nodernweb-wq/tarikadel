/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { cream: "#fef9ef", sand: "#ede8de", chip: "#ece7d6", green: "#3e5a3c", rust: "#9a4529", ink: "#1c1a17", muted: "#6b665e", deep: "#0d0b0a", head: "#151210", surface: "#181411", card: "#1d1815", line: "#2a231e", gold: "#e9c349", "gold-d": "#d3ae37", peach: "#fdb48d", pink: "#f979a8", wa: "#25d366" },
      fontFamily: { sans: ["var(--f-sans)", "system-ui", "sans-serif"] },
      boxShadow: { soft: "0 6px 24px -10px rgb(60 50 30 / .22)", card: "0 18px 50px -22px rgb(60 50 30 / .35)" },
    },
  },
  plugins: [],
};
