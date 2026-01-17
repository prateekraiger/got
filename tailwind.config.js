/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Quattrocento Sans', 'sans-serif'],
        serif: ['Cinzel', 'serif'],
        display: ['Cinzel Decorative', 'serif'],
      },
      colors: {
        got: {
          black: '#050505',
          gold: '#d4af37',
          silver: '#bdc3c7',
          crimson: '#800000',
          ice: '#74b9ff',
          stark: '#f5f5f5',
          lannister: '#d4af37',
          targaryen: '#e74c3c',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to bottom, transparent 0%, #050505 100%)',
      },
    },
  },
  plugins: [],
}
