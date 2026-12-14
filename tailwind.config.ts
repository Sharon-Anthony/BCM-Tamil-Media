import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blue: { DEFAULT: '#063b78', 2: '#0a4d92', dark: '#052a58' },
        red: { DEFAULT: '#e31e2f' },
        paper: '#f2f5fa',
        ink: '#0c1a2e',
        mute: '#5a6a80',
        line: '#d9e0eb',
      },
      fontFamily: {
        display: ['"Noto Serif Tamil"', '"Noto Serif"', 'Georgia', 'serif'],
        sans: ['"Mukta Malar"', '"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
      },
    },
  },
} satisfies Config
