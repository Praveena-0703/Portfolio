/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core palette
        void:    '#090909',
        surface: 'rgba(255,255,255,0.04)',
        crimson: {
          DEFAULT: '#B11226',
          dark:    '#8A0D1E',
          light:   '#CC1530',
          muted:   'rgba(177,18,38,0.15)',
          glow:    'rgba(177,18,38,0.25)',
        },
        glass: {
          border:  'rgba(255,255,255,0.08)',
          border2: 'rgba(255,255,255,0.12)',
          bg:      'rgba(255,255,255,0.04)',
          bg2:     'rgba(255,255,255,0.07)',
        },
        ink: {
          primary: '#F0F0F0',
          secondary:'#A0A0A0',
          muted:   '#6B6B6B',
          faint:   '#3A3A3A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['"Inter"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass':        '0 0 0 1px rgba(255,255,255,0.08)',
        'glass-hover':  '0 0 0 1px rgba(255,255,255,0.14)',
        'crimson-glow': '0 0 40px rgba(177,18,38,0.2)',
        'crimson-sm':   '0 0 20px rgba(177,18,38,0.15)',
        'deep':         '0 25px 60px rgba(0,0,0,0.6)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        'radial-crimson': 'radial-gradient(ellipse at center, rgba(177,18,38,0.12) 0%, transparent 70%)',
        'gradient-void':  'linear-gradient(180deg, #090909 0%, #0d0d0d 100%)',
      },
    },
  },
  plugins: [],
}
