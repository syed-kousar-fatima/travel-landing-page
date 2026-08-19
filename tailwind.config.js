
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class', 
  theme: {
    extend: {
      fontFamily: {
        heading: ['Merriweather', 'serif'],
        body: ['Manrope', 'sans-serif'],
        para: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#0D9488',
          secondary: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
}
