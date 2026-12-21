/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF7EE',
          100: '#F6ECD6',
          200: '#ECD9AC',
          300: '#E0C078',
          400: '#D4A851',
          500: '#C89B3C',
          600: '#B08232',
          700: '#8C6428',
          800: '#6B4D22',
          900: '#4D3819',
        },
        navy: {
          50: '#E6E8EB',
          100: '#C1C6CE',
          200: '#9AA3B0',
          300: '#6E7A8C',
          400: '#4A5568',
          500: '#2D3748',
          600: '#1E293B',
          700: '#172033',
          800: '#111827',
          900: '#0A0F1C',
          950: '#05080F',
        },
        accent: {
          500: '#F59E0B',
          600: '#D98E0A',
        },
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        btn: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        luxury: '0 20px 60px -15px rgba(17, 24, 39, 0.25)',
        'luxury-lg': '0 30px 80px -20px rgba(17, 24, 39, 0.35)',
        gold: '0 10px 40px -10px rgba(200, 155, 60, 0.45)',
        'soft': '0 8px 30px -10px rgba(17, 24, 39, 0.12)',
      },
      keyframes: {
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(12px)' },
        },
        'scroll-indicator': {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(12px)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'slow-zoom': 'slow-zoom 20s ease-in-out infinite alternate',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 7s ease-in-out infinite',
        'scroll-indicator': 'scroll-indicator 1.8s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C89B3C 0%, #F59E0B 100%)',
        'gold-gradient-soft': 'linear-gradient(135deg, #E0C078 0%, #C89B3C 100%)',
        'navy-gradient': 'linear-gradient(180deg, #111827 0%, #05080F 100%)',
      },
    },
  },
  plugins: [],
};
