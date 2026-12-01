/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#FAF2FF',
          100: '#F3E0FF',
          200: '#E5B8FF',
          300: '#D48FFF',
          400: '#A507FA',
          ethereal: '#FAF2FF',
          soft: '#E9D5FF',
          muted: '#9333EA',
          glow: 'rgba(139, 9, 205, 0.22)',
        },
        teal: {
          floral: '#C084FC',
          luminous: '#A507FA',
          accent: '#8B09CD',
          deep: '#5B21B6',
        },
        primary: {
          DEFAULT: '#8B09CD',
          purple: '#8B09CD',
          electric: '#A507FA',
          hover: '#7405AD',
          dark: '#5B21B6',
          deep: '#12021E',
          midnight: '#1A032A',
          light: '#FAF2FF',
          tint: '#F3E0FF',
          border: '#D48FFF',
        },
        brand: {
          purple: '#8B09CD',
          electric: '#A507FA',
          darkPurple: '#5B21B6',
          deep: '#12021E',
          light: '#FAF2FF',
          white: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#5B21B6',
          purple: '#A507FA',
          gold: '#F59E0B',
          light: '#F3E0FF',
        },
        surface: {
          DEFAULT: '#FAF2FF',
          container: '#F3E0FF',
          high: '#E9D5FF',
          dark: '#12021E',
          card: '#1A032A',
        },
        carbon: '#12021E',
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'var(--font-plus-jakarta)', 'Montserrat', 'Plus Jakarta Sans', 'sans-serif'],
        serif: ['var(--font-playfair)', 'var(--font-manrope)', 'Playfair Display', 'Manrope', 'serif'],
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        body: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0px 4px 20px rgba(139,9,205,0.08)',
        'premium-hover': '0px 12px 30px rgba(139,9,205,0.16)',
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
}
