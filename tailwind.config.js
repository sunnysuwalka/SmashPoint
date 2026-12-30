/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        turf: {
          deep: "#0F2105",
          DEFAULT: "#23400B",
          lit: "#3B5E17",
        },
        cream: {
          chalk: "#F7F5EE",
          DEFAULT: "#EAE5CE",
          muted: "#D8D3BC",
        },
        ink: "#1A2414",
        volt: "#B9D93B",
        espresso: "#9C6644",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        jost: ["Jost", "sans-serif"],
      },
    },
  },
  plugins: [],
};