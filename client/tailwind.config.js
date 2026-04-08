import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B3B32", // Deep Petrol Green (Image inspired)
        primaryLight: "#16584b",
        primaryDark: "#06231e",
        accent: "#C0B283", // Cooler Gold (Pale/Metallic)
        lightText: "#6D6D6D",
        destructive: "#b91c1c",
      },
      boxShadow: {
        testShadow: "0px 0px 54px -13px rgba(0,0,0,0.7)",
      },
      fontFamily: {
        sans: ["Open Sans", ...defaultTheme.fontFamily.sans],
        titleFont: ["Playfair Display", "serif"],
        scriptFont: ["Pinyon Script", "cursive"],
      },
      keyframes: {
        kenBurns: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        kenBurns: "kenBurns 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
