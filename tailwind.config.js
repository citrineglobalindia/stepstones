/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#05080f', 900: '#080c16', 850: '#0b1120', 800: '#0f172a', 700: '#1a2335', 600: '#263047' },
        amber: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59f0a', 600: '#ea7c0c' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shine: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        spinslow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        shine: 'shine 6s linear infinite',
        float: 'float 6s ease-in-out infinite',
        spinslow: 'spinslow 12s linear infinite',
      },
    },
  },
  plugins: [],
}
