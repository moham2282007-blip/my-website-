/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        water: {
          50: '#f0fbff',
          100: '#e0f5ff',
          200: '#baebff',
          300: '#7ddcff',
          400: '#3cc4ff',
          500: '#0aa8ee',
          600: '#0086c4',
          700: '#006a9e',
          800: '#055883',
          900: '#0a4a6e',
        },
        deep: {
          50: '#eefbfd',
          100: '#d4f4fb',
          200: '#a8e8f6',
          300: '#6dd5ee',
          400: '#36bcd9',
          500: '#1a9fc0',
          600: '#127ea0',
          700: '#136483',
          800: '#14536d',
          900: '#13465b',
          950: '#0a2e3f',
        },
        foam: {
          50: '#f7fdff',
          100: '#eefaff',
          200: '#d8f5ff',
          300: '#b8edff',
          400: '#7fdfff',
          500: '#3fcaff',
        },
      },
      fontFamily: {
        sans: ['Tajawal', 'system-ui', 'sans-serif'],
        display: ['Tajawal', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-mid': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'bubble-rise': 'bubbleRise 15s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-up': 'fadeUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        bubbleRise: {
          '0%': { transform: 'translateY(100vh) scale(0.5)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-10vh) scale(1.2)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
