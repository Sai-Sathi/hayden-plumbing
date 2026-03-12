import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1B3A6B',
          50:  '#E8EEF7',
          100: '#C5D4EA',
          200: '#9DB5D9',
          300: '#6E90C4',
          400: '#3F6BAE',
          500: '#1B3A6B',
          600: '#163060',
          700: '#102346',
          800: '#0B172E',
          900: '#060C17',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: '#2AA8C4',
          50:  '#E8F7FB',
          100: '#C4EAF3',
          200: '#97D9E9',
          300: '#6AC7DE',
          400: '#3DB6D4',
          500: '#2AA8C4',
          600: '#218DA8',
          700: '#186980',
          800: '#0F4558',
          900: '#062030',
          foreground: '#FFFFFF',
        },
        navy: '#1B3A6B',
        teal:  '#2AA8C4',
        slate: '#64748B',
        background: '#FAFBFC',
        foreground: '#111827',
        muted: {
          DEFAULT: '#F1F5F9',
          foreground: '#64748B',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#111827',
        },
        border: '#E2E8F0',
        ring: '#2AA8C4',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0B172E 0%, #1B3A6B 50%, #163060 100%)',
        'section-gradient': 'linear-gradient(180deg, #FAFBFC 0%, #EEF3FA 100%)',
        'cta-gradient': 'linear-gradient(135deg, #1B3A6B 0%, #2AA8C4 100%)',
        'water-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232AA8C4' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.7s ease-out forwards',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'navbar-slide-down': 'navbarSlideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        navbarSlideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(27,58,107,0.08)',
        'card-hover': '0 12px 40px rgba(27,58,107,0.16)',
        'cta': '0 8px 32px rgba(42,168,196,0.35)',
      },
    },
  },
  plugins: [],
}
export default config
