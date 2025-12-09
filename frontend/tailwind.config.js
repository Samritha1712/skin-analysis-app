/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce'
        },
        accent: {
          500: '#ec4899',
          600: '#db2777'
        }
      }
    }
  },
  plugins: []
}
