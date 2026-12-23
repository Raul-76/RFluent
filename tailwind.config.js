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
        studio: {
          paper: '#FAF6EE',
          paperAlt: '#F2EBE0',
          ink: '#0F172E',
          inkMuted: '#475569',
          inkSoft: '#64748B',
          console: '#0A0F29',
          consoleLift: '#141D47',
          night: '#080C1D',
          nightCard: '#131B3B',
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
          ruby: '#E12D39',
          rubyEdge: '#9B141E',
        },
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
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
          '50%': { transform: 'translateY(-4px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.28' },
          '50%': { opacity: '1' },
        },
        'torch-flicker': {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.16)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.28s cubic-bezier(0.2, 0.7, 0.2, 1) forwards',
        'pop-in': 'pop-in 0.2s cubic-bezier(0.2, 0.7, 0.2, 1) forwards',
        shake: 'shake 0.26s steps(4)',
        'pixel-bob': 'pixel-bob 1.8s steps(4) infinite',
        twinkle: 'twinkle 2.4s steps(2) infinite',
        'torch-flicker': 'torch-flicker 0.9s steps(2) infinite',
      },
    },
  },
  plugins: [],
};
