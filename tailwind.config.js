/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', '"Silkscreen"', 'monospace'],
        pixelUi: ['"Silkscreen"', '"Press Start 2P"', 'monospace'],
        retro: ['"Pixelify Sans"', '"JetBrains Mono"', 'monospace'],
        study: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        terraria: {
          navy: '#1b264f',
          indigo: '#283b7a',
          slot: '#22336b',
          deep: '#111938',
          outline: '#0a0f24',
          bevel: '#5876cf',
          gold: '#f4c542',
          goldDark: '#b8860b',
          grass: '#4caf50',
          grassDark: '#2e7d32',
          wood: '#6b4423',
          woodDark: '#472b14',
          ruby: '#e53935',
          rubyDark: '#9b1c1c',
          cavern: '#38bdf8',
          jungle: '#84cc16',
          hallow: '#e879f9',
        },
      },
      keyframes: {
        'slide-up': {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.94)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '50%': { transform: 'translateX(6px)' },
          '75%': { transform: 'translateX(-4px)' },
        },
        'pixel-bob': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'cloud-drift': {
          '0%': { transform: 'translateX(-12%)' },
          '100%': { transform: 'translateX(112%)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.2s steps(6) forwards',
        'pop-in': 'pop-in 0.18s steps(5) forwards',
        shake: 'shake 0.28s steps(4)',
        'pixel-bob': 'pixel-bob 1.6s steps(4) infinite',
        'cloud-drift': 'cloud-drift 75s linear infinite',
        twinkle: 'twinkle 2.6s steps(2) infinite',
      },
    },
  },
  plugins: [],
};
