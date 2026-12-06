import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './config/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F9D0D9',
          300: '#F2A9BA',
          400: '#E57591',
          500: '#CC3E63',
          600: '#A62146',
          700: '#800020',
          800: '#5B1422',
          900: '#3E0B16',
          950: '#27050C',
        },
        gold: {
          50: '#FCF9EE',
          100: '#F7EED0',
          200: '#EEDB9E',
          300: '#E3C365',
          400: '#D4AF37',
          500: '#C59B27',
          600: '#A67C1B',
          700: '#825D16',
          800: '#674917',
          900: '#543C18',
        },
        ivory: {
          50: '#FFFDF9',
          100: '#FBF6EE',
          200: '#F5EBD9',
          300: '#EBDBC0',
          400: '#DEC59E',
        },
        espresso: {
          DEFAULT: '#2A1810',
          muted: '#5C4338',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'var(--font-cormorant)', 'Georgia', 'serif'],
        serif: ['var(--font-cormorant)', 'var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        hindi: ['var(--font-devanagari)', 'var(--font-jakarta)', 'sans-serif'],
      },
      backgroundImage: {
        'gold-foil': 'linear-gradient(135deg, #B68A22 0%, #F1D98A 45%, #D4AF37 70%, #9E7416 100%)',
        'maroon-royal': 'linear-gradient(160deg, #5B1422 0%, #800020 50%, #3E0B16 100%)',
        'ivory-silk': 'linear-gradient(180deg, #FFFDF9 0%, #FBF6EE 55%, #F5EBD9 100%)',
      },
      boxShadow: {
        royal: '0 20px 50px -15px rgba(91, 20, 34, 0.18)',
        gold: '0 8px 30px -8px rgba(212, 175, 55, 0.35)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.25s ease-out',
        'accordion-up': 'accordion-up 0.25s ease-out',
        'spin-slow': 'spin-slow 90s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
