/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        mint: {
          50: "#F0FBF8",
          100: "#D9FBF6",
          200: "#BFF5EE",
          300: "#A6EFE7",
          400: "#7EDDD1",
          500: "#5FD4C6",
          600: "#3BB8A9",
          700: "#2A9D8F",
          800: "#1F7A70",
          900: "#165A53",
        },
        coral: {
          50: "#FFF3F1",
          100: "#FFE0DD",
          200: "#FFC4BE",
          300: "#FFA69F",
          400: "#F89186",
          500: "#F27A6E",
          600: "#C94A3D",
          700: "#A93D32",
          800: "#8A3229",
          900: "#6B2720",
        },
      },
    },
  },
  plugins: [],
};
