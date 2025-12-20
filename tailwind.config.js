/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          50: '#f5f7fb',
          100: '#e8edf5',
          200: '#cfd7e6',
          300: '#b6c0d1',
          400: '#9da8ba',
          500: '#8590a3',
          600: '#6c778a',
          700: '#545e70',
          800: '#3b4556',
          900: '#232c3c',
          950: '#0d1117',
        },
      },
    },
  },
  plugins: [],
}
