/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ml: {
          yellow: '#ffe600',
          'yellow-dark': '#e6cf00',
          'yellow-light': '#fff566',
          blue: '#3483fa',
          'blue-dark': '#2968c8',
          'blue-light': '#5a9cff',
        },
        dark: {
          950: '#06060a',
          900: '#0a0a10',
          850: '#0e0e16',
          800: '#12121c',
          750: '#161622',
          700: '#1a1a28',
          650: '#1e1e2e',
          600: '#252538',
          500: '#2d2d42',
          400: '#3a3a55',
          300: '#4a4a68',
          200: '#6a6a8a',
          100: '#9a9ab5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.3s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'border-flow': 'borderFlow 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 230, 0, 0.1)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 230, 0, 0.25)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      boxShadow: {
        'glow-yellow': '0 0 30px rgba(255, 230, 0, 0.15)',
        'glow-blue': '0 0 30px rgba(52, 131, 250, 0.15)',
        'glow-yellow-lg': '0 0 60px rgba(255, 230, 0, 0.2)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'card-hover': '0 8px 40px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
