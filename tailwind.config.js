/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#159A83', 50: '#E8F7F3', 100: '#CFF0E8', 200: '#A2E2D3', 300: '#6FD0BB', 400: '#3FBFA3', 500: '#20B99A', 600: '#159A83', 700: '#117C6A', 800: '#0E6255', 900: '#0B4A40' },
        accent: { DEFAULT: '#3B82F6', 50: '#EFF6FF', 100: '#DBEAFE', 500: '#3B82F6', 600: '#2563EB' },
        ink: { DEFAULT: '#172033', muted: '#64748B' },
        line: '#E5EAF1',
        canvas: '#F7F9FC',
      },
      fontFamily: {
        sans: ['Inter', 'Cairo', 'system-ui', '-apple-system', 'Segoe UI', 'Tahoma', 'sans-serif'],
        ar: ['Cairo', 'Tajawal', 'system-ui', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,32,51,.04), 0 8px 24px -12px rgba(23,32,51,.12)',
        lift: '0 12px 32px -16px rgba(21,154,131,.35)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'none' } },
        pop: { '0%': { transform: 'scale(.94)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      animation: { 'fade-up': 'fade-up .35s ease-out both', pop: 'pop .22s ease-out both' },
    },
  },
  plugins: [],
}
