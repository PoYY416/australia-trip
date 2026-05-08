/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        auroraGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(52, 211, 153, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(52, 211, 153, 0.6)' },
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out',
        auroraGlow: 'auroraGlow 2s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
