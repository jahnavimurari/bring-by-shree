/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          babypink: "#FFC0E6",
          softpink: "#F8D7E8",
          charcoal: "#1A1A1A",
          beige: "#FAF6F0",
          nude: "#F3EFE9",
          muted: "#757575",
        }
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.15em",
        editorial: "0.25em",
      },
      boxShadow: {
        luxury: "0 4px 30px rgba(255, 192, 230, 0.15)",
        luxuryHover: "0 10px 40px rgba(255, 192, 230, 0.3)",
        glass: "0 8px 32px 0 rgba(248, 215, 232, 0.2)",
      }
    },
  },
  plugins: [],
}
