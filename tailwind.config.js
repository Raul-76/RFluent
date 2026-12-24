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
          '20%': { transform: 'translateX(-5px)' },
          '40%': { transform: 'translateX(5px)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(3px)' },
        },
        'tm-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.25' },
        },
        'tm-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(28px, -20px, 0) scale(1.08)' },
        },
        'cursor-nudge': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(3px)' },
        },
        'float-xp': {
          '0%': { opacity: '0', transform: 'translateY(6px) scale(0.92)' },
          '20%': { opacity: '1', transform: 'translateY(-4px) scale(1.04)' },
          '100%': { opacity: '0', transform: 'translateY(-28px) scale(1)' },
        },
        'combo-pop': {
          '0%': { transform: 'scale(0.86)', opacity: '0.6' },
          '55%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'heart-break': {
          '0%': { transform: 'scale(1.25)', opacity: '1' },
          '45%': { transform: 'translateX(-3px) scale(0.9)', opacity: '0.65' },
          '100%': { transform: 'translateX(0) scale(1)', opacity: '1' },
        },
        'mission-pulse': {
          '0%, 100%': { boxShadow: 'inset 0 0 0 1px rgba(239, 73, 96, 0.35)' },
          '50%': { boxShadow: 'inset 0 0 0 1px rgba(239, 73, 96, 0.95)' },
        },
        'level-flash': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '60%': { opacity: '1', transform: 'scale(1.01)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.2s ease-out forwards',
        'pop-in': 'pop-in 0.16s ease-out forwards',
        shake: 'shake 0.24s steps(4)',
        'tm-pulse': 'tm-pulse 1.8s ease-in-out infinite',
        'tm-drift': 'tm-drift 22s ease-in-out infinite',
        'cursor-nudge': 'cursor-nudge 1.1s steps(2) infinite',
        'float-xp': 'float-xp 0.72s ease-out forwards',
        'combo-pop': 'combo-pop 0.22s ease-out forwards',
        'heart-break': 'heart-break 0.28s ease-out forwards',
        'mission-pulse': 'mission-pulse 2s ease-in-out infinite',
        'level-flash': 'level-flash 0.28s ease-out forwards',
      },
    },
  },
  plugins: [],
};
