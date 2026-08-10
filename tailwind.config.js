/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        plant: {
          950: "#062d1c",
          900: "#073b24",
          800: "#07522f",
          700: "#08783e",
          500: "#18b66a",
          400: "#36d47f"
        },
        gold: "#f8c63d",
        paper: "#fffde9"
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        display: ["Merienda", "cursive"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(24,182,106,.24)",
        card: "0 12px 30px rgba(0,0,0,.18)"
      }
    }
  },
  plugins: []
};