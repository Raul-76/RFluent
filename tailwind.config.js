/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        study: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        tm: {
          obsidian: '#0A0A0A',
          surface: '#101010',
          raised: '#171717',
          bone: '#F2F2EC',
          boneBody: '#D8D8D2',
          muted: '#9A9A95',
          rule: '#5A5A56',
          ruleSubtle: '#292927',
          crimson: '#B11226',
          crimsonBright: '#EF4960',
          crimsonSoft: '#FF7E8C',
        },
      },
      transitionDuration: {
        120: '120ms',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '50%': { transform: 'translateX(4px)' },
          '75%': { transform: 'translateX(-2px)' },
        },
        'tm-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        'tm-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(28px, -20px, 0) scale(1.08)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.2s ease-out forwards',
        'pop-in': 'pop-in 0.16s ease-out forwards',
        shake: 'shake 0.22s steps(4)',
        'tm-pulse': 'tm-pulse 1.8s ease-in-out infinite',
        'tm-drift': 'tm-drift 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
