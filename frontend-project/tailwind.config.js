/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0e7490', 600: '#0891b2', 700: '#0e7490', 800: '#155e75' },
        navy: { 800: '#162d4a', 900: '#0f1f33' },
      },
    },
  },
  plugins: [],
};
