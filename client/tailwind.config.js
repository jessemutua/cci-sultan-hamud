/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm purple, matched to the Pirple brand direction you've used elsewhere
        brand: {
          50: '#f6f3fb',
          100: '#ece5f6',
          200: '#d6c7ec',
          300: '#b79bdd',
          400: '#9770ca',
          500: '#7c4fb8',
          600: '#65399e',
          700: '#502e7e',
          800: '#3c2260',
          900: '#291744',
        },
        gold: '#c9a24b',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
