/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: '#0f172a',
        surfaceDark: '#1e293b',
        primary: '#4f46e5', // Indigo 600
        secondary: '#9333ea', // Purple 600
        accent: '#3b82f6', // Blue 500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
