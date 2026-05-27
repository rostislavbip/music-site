/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blood: '#8B0000',
        'blood-dark': '#5C0000',
        'blood-light': '#A52A2A',
        ink: '#1a1a1a',
        'wet-stone': '#2a2a2a',
        parchment: '#d4c5a9',
        fog: '#3a3a3a',
      },
      fontFamily: {
        gothic: ['"Playfair Display"', 'serif'],
        decay: ['"Cinzel Decorative"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'rain': 'rain 0.5s linear infinite',
        'drift': 'drift 6s ease-in-out infinite',
        'flicker': 'flicker 3s ease-in-out infinite',
      },
      keyframes: {
        rain: {
          '0%': { transform: 'translateY(-100vh)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        flicker: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
