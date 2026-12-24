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
        /* Semantic compatibility aliases */
        pixel: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        pixelUi: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        retro: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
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
        studio: {
          paper: '#F2F2EC',
          paperAlt: '#E9E9E1',
          ink: '#0A0A0A',
          inkMuted: '#5A5A56',
          inkSoft: '#6E6E68',
          console: '#0A0F29',
          consoleLift: '#141D47',
          night: '#0A0A0A',
          nightCard: '#101010',
          gold: '#FFC421',
          goldEdge: '#C48208',
          emerald: '#22A046',
          emeraldEdge: '#12632A',
          sapphire: '#1C84D6',
          sapphireEdge: '#0E518A',
          jade: '#65A30D',
          jadeEdge: '#3F6907',
          amethyst: '#8B3DFF',
          amethystEdge: '#591EB3',
          ruby: '#B11226',
          rubyEdge: '#7D0B1A',
        },
      },
      transitionDuration: {
        120: '120ms',
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.98)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '50%': { transform: 'translateX(5px)' },
          '75%': { transform: 'translateX(-3px)' },
        },
        'pixel-bob': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.28' },
          '50%': { opacity: '1' },
        },
        'torch-flicker': {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.16)' },
        },
        'tm-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.85)' },
        },
        'tm-drift': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(24px, -18px, 0) scale(1.06)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.22s ease-out forwards',
        'pop-in': 'pop-in 0.16s ease-out forwards',
        shake: 'shake 0.24s steps(4)',
        'pixel-bob': 'pixel-bob 1.8s steps(4) infinite',
        twinkle: 'twinkle 2.4s steps(2) infinite',
        'torch-flicker': 'torch-flicker 0.9s steps(2) infinite',
        'tm-pulse': 'tm-pulse 1.8s ease-in-out infinite',
        'tm-drift': 'tm-drift 22s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
