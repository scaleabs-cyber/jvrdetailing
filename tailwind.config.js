const aspect = require('@tailwindcss/aspect-ratio')
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: { 
    extend: {
      colors: {
        brand: {
          black: 'var(--brand-black)',
          black2: 'var(--brand-black-2)',
          white: 'var(--brand-white)',
          red: 'var(--brand-red)',
          redDark: 'var(--brand-red-dark)',
        },
      },
    },
  },
  plugins: [aspect],
}
