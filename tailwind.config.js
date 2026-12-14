/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: { sans: ['"Schibsted Grotesk"', "system-ui", "sans-serif"] },
      colors: { ink: "#12263A", teal: "#0E7C86", mist: "#EAF2F4", sun: "#F2B134" },
    },
  },
  plugins: [],
};
