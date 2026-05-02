/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050608',
        surface: '#0D1117',
        border: '#1C2333',
        primary: '#38BDF8',
        secondary: '#F59E0B',
        text: '#E6EDF3',
        muted: '#7D8590'
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.15)',
        'glow-lg': '0 0 80px rgba(56, 189, 248, 0.25)'
      }
    }
  },
  plugins: []
}
