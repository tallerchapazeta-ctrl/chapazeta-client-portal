/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'chapa-blue': '#003B7A',
        'chapa-blue-light': '#0056A8',
        'chapa-blue-dark': '#002855',
        'chapa-yellow': '#FFD700',
        'chapa-yellow-dark': '#E6C200',
        'chapa-gray': '#F5F5F5',
        'chapa-dark': '#1A1A1A',
        'success': '#10B981',
        'warning': '#F59E0B',
        'danger': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}