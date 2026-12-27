/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Neutral grayscale surfaces & text (CSS variables support dark & light themes)
        panel: {
          950: 'var(--bg-main)',
          900: 'var(--bg-secondary)',
          850: 'var(--bg-elevated)',
          800: 'var(--bg-elevated)',
          750: 'var(--bg-hover)',
          700: 'var(--border-subtle)',
          600: 'var(--border-strong)',
          500: 'var(--text-muted)',
          400: 'var(--text-secondary)',
          100: 'var(--text-primary)',
        },
        // Primary accent: emerald green (no blue/cyan)
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#4ade80',
          400: 'var(--accent-primary)',
          500: 'var(--accent-primary)',
          600: 'var(--accent-hover)',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Terminal green
        term: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        'cursor-blink': 'cursor-blink 1.2s ease-in-out infinite',
        'fade-in': 'fade-in 0.2s ease-out',
      },
      keyframes: {
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
