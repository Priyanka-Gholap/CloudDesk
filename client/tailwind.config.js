/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9edff',
          500: '#2583d8',
          600: '#176bb8',
          700: '#155691',
          900: '#123b5e',
        },
      },
    },
  },
  plugins: [],
}
