/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff8f0',
          100: '#feeddc',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f28c18', // ConnectIQ Amber Orange (from Logo)
          600: '#ea580c',
          700: '#c2410c',
          800: '#2a160d', // Roast Coffee
          900: '#1a0d08', // Logo Deep Espresso
          950: '#120703',
        },
        roast: {
          50: '#fdfbf7',
          100: '#f7eee4',
          200: '#edd5c1',
          500: '#6e3c25',
          800: '#2a160d',
          900: '#1a0d08',
          950: '#120703',
        },
        caramel: {
          400: '#fb923c',
          500: '#f28c18',
          600: '#ea580c',
        }
      }
    },
  },
  plugins: [],
}
