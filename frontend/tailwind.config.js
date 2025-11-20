module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'askit-red': '#D9534F',
        'askit-cream': '#FAF7F2',
        'askit-dark-cream': '#F0EAE2',
        'askit-text': '#2B2B2B',
        'askit-light-text': '#6B6B6B',
      },
      borderRadius: {
        xl: '1rem', // More rounded corners
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        subtle: '0 2px 4px rgba(0, 0, 0, 0.05)', // Minimal shadow
        md: '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Friendly typography
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
};
