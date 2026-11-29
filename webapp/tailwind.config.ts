import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        crema: {
          50: '#FDFBF7',
          100: '#FAF5EC',
          200: '#F4EADB',
          300: '#E7D6C1',
          400: '#CBB296',
        },
        roast: {
          950: '#120703',
          900: '#1A0D08', // Logo Deep Espresso
          800: '#2A160D',
          700: '#3D2013',
          600: '#542D1B',
          500: '#6E3C25',
        },
        caramel: {
          50: '#FFF8F0',
          100: '#FEEDDC',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F28C18', // ConnectIQ Amber Orange (from Logo)
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        brand: {
          50: '#FFF8F0',
          100: '#FEEDDC',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F28C18',
          600: '#EA580C',
          700: '#C2410C',
          800: '#2A160D',
          900: '#1A0D08',
        },
        champagne: {
          300: '#FDE68A',
          400: '#FBBF24',
          500: '#F59E0B',
        },
        obsidian: {
          950: '#120703',
          900: '#1A0D08',
          800: '#2A160D',
          700: '#3D2013',
          100: '#FAF5EC',
          50: '#FDFBF7',
        },
        muted: {
          DEFAULT: '#786253',
          light: '#A38B7B',
          dark: '#524034',
        },
        warm: {
          white: '#FFFFFF',
          cream: '#FFFBF5',
          subtle: '#FAF5EC',
          border: '#EEDDC9',
          borderHover: '#F28C18',
        },
        veg: '#10B981',
        nonveg: '#F43F5E',
      },
      fontFamily: {
        serif: ['var(--font-sans)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 4px 20px rgba(242, 140, 24, 0.08)',
        glow: '0 0 25px rgba(242, 140, 24, 0.25)',
        gold: '0 4px 16px rgba(242, 140, 24, 0.25)',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
