/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Warm, editorial outdoor palette
        bone: '#F5F0E8',      // warm paper background
        sand: '#E8DFD2',      // soft sand
        clay: '#C8A98A',      // warm clay accent
        umber: '#7A5C43',     // deep warm brown
        moss: '#5A6250',      // muted field green
        ink: '#2B2621',       // warm near-black text
        ember: '#B4703E',     // warm ember (CTA)
      },
      letterSpacing: {
        luxe: '0.22em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        'scroll-cue': {
          '0%,100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
      },
      animation: {
        'slow-zoom': 'slow-zoom 12s ease-out forwards',
        'scroll-cue': 'scroll-cue 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
