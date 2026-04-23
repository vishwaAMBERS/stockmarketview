/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html,}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0f172a',
        surface: '#1e293b',
        card: 'rgba(30, 41, 59, 0.7)',
        main: '#f1f5f9',
        muted: '#94a3b8',
        'accent-primary': '#38bdf8',
        'accent-secondary': '#818cf8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(56, 189, 248, 0.2)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
}
