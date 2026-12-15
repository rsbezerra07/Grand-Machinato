import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'machinato-black': '#08090B',
        graphite: '#111318',
        carbon: '#1A1D22',
        copper: '#C66A32',
        amber: '#F29A3F',
        gold: '#F5BC68',
        violet: '#8B4DFF',
        'soft-violet': '#B68CFF',
        warm: '#F3EFE8',
        muted: '#A8A5A0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        copper: '0 0 0 1px rgba(198,106,50,.35), 0 20px 80px rgba(0,0,0,.35)',
      },
      backgroundImage: {
        'brand-radial': 'radial-gradient(circle at 50% 0%, rgba(198,106,50,.18), transparent 48%)',
      },
    },
  },
  plugins: [],
} satisfies Config
