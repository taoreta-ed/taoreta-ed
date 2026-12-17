/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Paleta del sistema de diseño Misty (taoreta-ed/misty)
      colors: {
        mist: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          400: '#94A3B8',
          500: '#64748B',
          700: '#334155',
          900: '#0F172A',
        },
        iris: {
          500: '#5B5CE6',
          600: '#4A4BD4',
          700: '#3D3EC0',
        },
      },
      borderRadius: {
        'misty-sm': '3px',
        'misty-md': '4px',
        'misty-lg': '8px',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      transitionTimingFunction: {
        misty: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};
