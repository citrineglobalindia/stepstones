/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#030712', 900: '#060c1a', 850: '#0a1224', 800: '#0d182f', 700: '#16223d', 600: '#22304f' },
        // From the StepStones logo: deep blue -> sky -> teal
        brand: { 300: '#5ff0d2', 400: '#2ee6c0', 500: '#0ea5e9', 600: '#2453ff', 700: '#1a3fd6' },
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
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
