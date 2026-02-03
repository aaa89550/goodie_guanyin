/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: {
          light: "#D4E7F2",
          DEFAULT: "#A3C9DD",
          deep: "#6B9AC4",
        },
        cloud: "#FAFBFC",
        paper: "#F5F2ED",
        grass: "#8B9E87",
        deepgrass: "#5A6B56",
        warm: "#C9B8A3",
        brown: "#7A6554",
        accent: "#D4A574",
        charcoal: "#2C2C2C",
        softblack: "#3A3A3A",
      },
      fontFamily: {
        handwritten: ['"Zen Kurenaido"', '"Noto Sans TC"', 'sans-serif'],
        casual: ['"Klee One"', '"Noto Sans TC"', 'sans-serif'],
        magic: ['"Yusei Magic"', '"Noto Sans TC"', 'sans-serif'],
      },
      boxShadow: {
        'paper': '3px 4px 0 rgba(0,0,0,0.15)',
        'paper-lg': '5px 6px 0 rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
