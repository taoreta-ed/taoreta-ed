/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Todo apunta a los tokens de @misty-ds/tokens, así que una actualización
      // de Misty cambia el sitio sin tocar estos valores.
      colors: {
        accent: {
          DEFAULT: 'var(--misty-accent-icon)',
          text: 'var(--misty-accent-text)',
        },
        ink: {
          1: 'var(--misty-text-1)',
          2: 'var(--misty-text-2)',
          3: 'var(--misty-text-3)',
          4: 'var(--misty-text-4)',
        },
      },
      borderRadius: {
        'misty-sm': 'var(--misty-radius-sm)',
        'misty-md': 'var(--misty-radius-md)',
        'misty-lg': 'var(--misty-radius-lg)',
      },
      fontFamily: {
        sans: ['var(--misty-font-family-sans)'],
        mono: ['var(--misty-font-family-mono)'],
      },
      transitionTimingFunction: {
        misty: 'var(--misty-motion-easing-standard)',
      },
    },
  },
  plugins: [],
};
