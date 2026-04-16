/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forge: {
          50:  '#FFF8EC',
          100: '#FFEDCB',
          200: '#FFD78A',
          300: '#FFB749',
          400: '#FF9A1E',
          500: '#F57C00',
          600: '#CC5E00',
          700: '#A34300',
          800: '#6B2D00',
          900: '#3A1900',
        },
        steel: {
          50:  '#F4F6F8',
          100: '#E5E9EE',
          200: '#C8D0D9',
          300: '#9AA7B5',
          400: '#6B7A8A',
          500: '#475463',
          600: '#2F3945',
          700: '#1E2733',
          800: '#131A23',
          850: '#0D131B',
          900: '#070B11',
        },
      },
      fontFamily: {
        display: ['ui-sans-serif', 'system-ui', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'grid-steel': "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        'radial-forge': 'radial-gradient(ellipse at top, rgba(245,124,0,0.18), transparent 60%)',
      },
      boxShadow: {
        'forge': '0 10px 40px -12px rgba(245,124,0,0.45)',
        'panel': '0 1px 0 rgba(255,255,255,0.04) inset, 0 10px 30px -10px rgba(0,0,0,0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'rise': 'rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        rise: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
