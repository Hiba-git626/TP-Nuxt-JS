/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        ink: '#172b2b',
        forest: '#244a3d',
        sage: '#aab6a1',
        paper: '#f6f4ee',
        lime: '#d4f16a',
        line: '#e6e4dc',
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
        display: ['Manrope', 'Arial', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 55px rgba(25, 48, 41, .08)',
      },
    },
  },
  plugins: [],
}
