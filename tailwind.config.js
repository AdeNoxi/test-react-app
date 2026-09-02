/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        sans:["SF Arabic", "SF Pro", system-ui, -apple-system],
      },
    },
  },
  plugins: [],
}
