/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0E17',
          900: '#0F1420',
          800: '#161D2E',
          700: '#212A3F',
          600: '#2E3A54',
        },
        amber: {
          400: '#F5A623',
          500: '#E8940F',
        },
        teal: {
          300: '#5EEAD4',
          400: '#2DD4BF',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(45,212,191,0.15), 0 8px 24px -8px rgba(45,212,191,0.25)',
      },
    },
  },
  plugins: [],
};
