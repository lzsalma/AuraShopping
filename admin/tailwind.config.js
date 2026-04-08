/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B3B32", // Deep Petrol Green
        primaryLight: "#16584b",
        primaryDark: "#06231e",
        accent: "#C0B283", // Cooler Gold
        lightText: "#6D6D6D",
        destructive: "#b91c1c",
      },
      fontFamily: {
        sans: ["Open Sans", "sans-serif"],
        titleFont: ["Playfair Display", "serif"],
        scriptFont: ["Pinyon Script", "cursive"],
      },
    },
  },
  plugins: [],
};
