export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#111111", light: "#facc15", soft: "#fefce8", line: "#fde68a" } },
      fontFamily: { sans: ["Quicksand", "sans-serif"], display: ['"Baloo 2"', "sans-serif"] },
    },
  },
  plugins: [],
};