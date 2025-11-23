/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest': '#1B4332',
        'earth': '#7A4A3A',
        'golden': '#D4A574',
        'sage': '#52796F',
        'cream': '#F8F5F0',
        'charcoal': '#2D3748'
      },
      fontFamily: {
        'tiempos': ['Tiempos Headline', 'serif'],
        'inter': ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}