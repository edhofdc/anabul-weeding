
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        cursive: ['Alex Brush', 'cursive'],
        fancy: ['Great Vibes', 'cursive'],
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        sage: '#8ba88e',
        cream: '#fbfbf2',
        gold: '#c5a059',
      },
    },
  },
  plugins: [],
}
