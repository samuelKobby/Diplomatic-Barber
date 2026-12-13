/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0e0d0c', ivory: '#f3ece2', gold: '#c8a45d', chair: '#c0392b' },
      fontFamily: {
        sans: ['Urbanist', 'system-ui', 'sans-serif'],
        display: ['"Gilda Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
