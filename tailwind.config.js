/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        mediumGray: '#6b7280',
        darkGray: '#1f2937',
        backgroundGray: '#f3f4f6',
        secondary: '#8b5cf6',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-20px) translateX(10px)' },
          '50%': { transform: 'translateY(-40px) translateX(-10px)' },
          '75%': { transform: 'translateY(-20px) translateX(5px)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      }
    }
  },
  plugins: [],
};