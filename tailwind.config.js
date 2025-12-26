/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        react: {
          light: '#61dafb',
          DEFAULT: '#00d8ff',
          dark: '#01579b',
        },
        space: {
          950: '#050507',
          900: '#0a0a0c',
          800: '#111114',
          700: '#1b1b1f',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
