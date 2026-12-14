/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Segoe UI Variable Text"', '"Segoe UI"', 'system-ui', '-apple-system', 'Inter', 'sans-serif'],
        display: ['"Segoe UI Variable Display"', '"Segoe UI"', 'system-ui', '-apple-system', 'Inter', 'sans-serif'],
        mono: ['"Cascadia Code"', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      colors: {
        accent: {
          DEFAULT: '#0078d4',
          light: '#4cc2ff',
          soft: '#eaf4fd',
        },
      },
      boxShadow: {
        fluent: '0 18px 48px -12px rgba(0,0,0,0.42), 0 4px 14px -4px rgba(0,0,0,0.28)',
        menu: '0 12px 34px -8px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.16)',
      },
      transitionTimingFunction: {
        fluent: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
