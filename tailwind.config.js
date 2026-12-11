/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#E50914',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
        },
        navy: {
          50: '#F1F3F9',
          100: '#E3E7F1',
          200: '#C7CFE3',
          300: '#98A7C8',
          400: '#5C6E9C',
          500: '#2E3E6B',
          600: '#1A2547',
          700: '#111A33',
          800: '#0B1129',
          900: '#080D20',
        },
        success: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
        warning: {
          50: '#FFFBEB',
          500: '#F59E0B',
          600: '#D97706',
        },
        error: {
          50: '#FEF2F2',
          500: '#EF4444',
          600: '#DC2626',
        },
        surface: '#F7F8FA',
        body: '#111827',
        subtle: '#64748B',
        hairline: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(8,13,32,0.04), 0 4px 16px rgba(8,13,32,0.06)',
        'card-hover': '0 4px 8px rgba(8,13,32,0.06), 0 12px 32px rgba(8,13,32,0.12)',
        drawer: '-8px 0 40px rgba(8,13,32,0.18)',
        soft: '0 2px 8px rgba(8,13,32,0.06)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.35s ease-out both',
        'slide-in-right': 'slide-in-right 0.28s cubic-bezier(0.32,0.72,0,1)',
        'scale-in': 'scale-in 0.18s ease-out',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
