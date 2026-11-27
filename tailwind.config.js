/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F2EFE8',
        'off-white': '#FAF8F3',
        charcoal: '#242321',
        'muted-grey': '#85817A',
        burgundy: {
          DEFAULT: '#702D36',
          dark: '#582129',
          light: '#8B3843',
        },
        'antique-gold': {
          DEFAULT: '#B59A69',
          light: '#CDB78C',
          dark: '#9A8152',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'card-custom': '0 10px 40px -20px rgba(36, 35, 33, 0.25)',
        'card-hover': '0 20px 48px -20px rgba(36, 35, 33, 0.35)',
      },
    },
  },
  plugins: [],
}
