/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Uygulamadaki kart renkleri
        primary: "#6C1FDE",
        deep: "#35008A",
        sun: "#FEC802",
        teal: "#10CAB9",
        pink: "#FE6ABF",
        ink: "#17171B",
        paper: "#F8F9FA",
        "teal-ink": "#07766D",
      },
      fontFamily: {
        sans: ["'Manrope Variable'", "sans-serif"],
        display: ["'Gabarito Variable'", "'Manrope Variable'", "sans-serif"],
      },
      fontSize: { sm: [".9rem", "1.35rem"], xs: [".8rem", "1.15rem"] },
      boxShadow: { float: "0 30px 60px -20px rgba(23,23,27,.25)" },
    },
  },
  plugins: [require("@tailwindcss/forms")({ strategy: "class" })],
};
