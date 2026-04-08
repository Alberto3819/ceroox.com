/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          vibrant: '#FF5722',
          deep: '#E64A19',
        }
      }
    },
  },
  plugins: [],
}
