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
          black: '#030303', // Deeper black
          charcoal: '#0a0a0a',
          gold: '#C9A227', // Richer gold
          'gold-light': '#F4D03F',
          'gold-dark': '#8E7212',
          silver: '#bdc3c7',
          steel: '#4a5568',
          crimson: '#660000', // Blood red
          ice: '#A5D8FF',
          stark: '#F5F5F5',
          lannister: '#C9A227',
          targaryen: '#800000',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to bottom, transparent 0%, #030303 100%)',
        'metallic-gold': 'linear-gradient(to bottom, #d4af37, #C9A227, #8E7212)',
        'vignette': 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.8) 100%)',
      },
      animation: {
        'shimmer': 'shimmer 3s linear infinite',
        'fog-flow': 'fog-flow 20s linear infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'fog-flow': {
          '0%': { transform: 'translateX(-5%)' },
          '100%': { transform: 'translateX(5%)' },
        }
      }
    },
  },
  plugins: [],
}
