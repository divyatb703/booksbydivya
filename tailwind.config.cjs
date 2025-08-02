/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: "#f6f4fb",
          100: "#edeafd",
          200: "#e0dffc",
          300: "#c6bdf7",
          400: "#ad98ef",
          500: "#987de3",
          600: "#8368ca",
          700: "#6c53ac",
          800: "#57438a",
          900: "#493b6a",
        },
      },
    },
  },
  plugins: [],
}
