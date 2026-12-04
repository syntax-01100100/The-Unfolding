/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        chalk: '#F1EDE3',
        charcoal: '#191B20',
        vermilion: '#B95743',
        indigo: '#424B70',
        botanical: '#78816A',
        pigment: '#B18C61',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      tracking: {
        caps: '0.14em',
      },
    },
  },
  plugins: [],
};
