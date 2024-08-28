/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'black-text-color': 'var(--black-text-color)',
        'white-text-color': 'var(--white-text-color)',
        'orange': 'var(--orange)',
        'gray': 'var(--gray)',
        'dark-gray': 'var(--dark-gray)',
        'gray-text': 'var(--gray-text)',
        'green': 'var(--green)',
        'dark-blue': 'var(--dark-blue)',
        'sky-blue': 'var(--sky-blue)',
        'sky-blue-low-shade': 'var(--sky-blue-low-shade)',
      },
    },
  },
  plugins: [],
}
