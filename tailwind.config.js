/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#FDF5F7',
          100: '#F9E9EE',
          200: '#F1CDD8',
          300: '#E5A7BA',
          400: '#D4798F',
          500: '#B03F5E',
          600: '#8F1D3F',
          700: '#6B1028',
          800: '#4C0A1C',
          900: '#2E050F',
        },
        rose: {
          soft: '#C77A91',
        },
        charcoal: '#292329',
        offwhite: '#FAF8F8',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(41,35,41,0.06), 0 8px 24px rgba(107,16,40,0.07)',
        cardHover: '0 2px 6px rgba(41,35,41,0.08), 0 14px 36px rgba(107,16,40,0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease both',
        'slide-up': 'slideUp 0.45s ease both',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseSoft: { '0%, 100%': { opacity: 1 }, '50%': { opacity: 0.55 } },
      },
    },
  },
  plugins: [],
};
