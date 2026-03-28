/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#8B5CF6',
          pink: '#EC4899',
          gold: '#F59E0B',
          dark: '#1E1028',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 20s linear infinite',
        'bounce-in': 'bounceIn 0.5s ease-out',
        'confetti': 'confetti 1s ease-out forwards',
        'pulse-green': 'pulseGreen 0.5s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(400px) rotate(720deg)', opacity: '0' },
        },
        pulseGreen: {
          '0%, 100%': { color: '#10B981' },
          '50%': { color: '#34D399', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
