export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0B1421',
          900: '#0F1B2D',
          800: '#1A2A42',
          700: '#243654',
          ink: '#101820',
          body: '#2B3542',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          card: '#FFFFFF',
          alt: '#FDFBF7',
          deep: '#F4EFE6',
        },
        hairline: '#E4DACB',
        muted: {
          warm: '#9A8F7E',
          slate: '#8A93A3',
          slateLight: '#B8C2D0',
        },
        status: {
          safe: '#2F9E63',
          safeText: '#1F7A4D',
          mid: '#D99A2B',
          breathing: '#E07A2C',
          fainting: '#D14E2E',
          critical: '#C0453A',
          death: '#9E2A2A',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        micro: '0.14em',
      },
      borderRadius: {
        card: '10px',
      },
    },
  },
}
