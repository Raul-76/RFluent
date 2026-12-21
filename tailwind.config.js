/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'ui-rounded', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        duo: {
          green: '#58CC02',
          greenDark: '#46A302',
          blue: '#1CB0F6',
          blueDark: '#1899D6',
          purple: '#A560E8',
          purpleDark: '#8549BA',
          gold: '#FFC800',
          goldDark: '#E5A800',
          red: '#FF4B4B',
          redDark: '#EA2B2B',
          orange: '#FF9600',
          orangeDark: '#E07B00',
          darkBg: '#131F24',
          darkCard: '#1D2B33',
          darkBorder: '#31444F',
        },
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.88)', opacity: '0' },
          '65%': { transform: 'scale(1.04)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pop-in': 'pop-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        shake: 'shake 0.35s ease-in-out',
        'float-slow': 'float-slow 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
