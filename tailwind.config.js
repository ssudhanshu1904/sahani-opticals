/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          background: '#FAFAF8',
          text: '#1A1A1A',
          muted: '#F5F3F0',
          mutedText: '#6B6B6B',
          accent: '#B8860B',
          accentSecondary: '#D4A84B',
          border: '#E8E4DF',
          card: '#FFFFFF',
          ring: '#B8860B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26, 26, 26, 0.04)',
        medium: '0 4px 12px rgba(26, 26, 26, 0.06)',
        large: '0 8px 24px rgba(26, 26, 26, 0.08)',
      },
    },
  },
  plugins: [],
}

