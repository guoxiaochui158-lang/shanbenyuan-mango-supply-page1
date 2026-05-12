/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f5f8ef",
          100: "#e8efdc",
          300: "#b6c99a",
          600: "#4e713b",
          700: "#315c35",
          900: "#173322"
        },
        harvest: {
          50: "#fff9e8",
          100: "#fff0bf",
          300: "#ffd86f",
          500: "#e8aa22"
        },
        earth: {
          50: "#fbfaf5",
          100: "#f1ecdc",
          500: "#8a7657",
          800: "#413829"
        }
      },
      boxShadow: {
        soft: "0 18px 48px rgba(23, 51, 34, 0.08)"
      }
    }
  },
  plugins: []
};
