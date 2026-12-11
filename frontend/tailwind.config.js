/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080d12",
          900: "#0d141a",
          800: "#131d24",
          700: "#1a2930",
        },
        line: "#25353a",
        accent: {
          DEFAULT: "#62d8b8",
          dim: "#215b50",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 0 0 1px rgba(36,48,68,0.9), 0 18px 40px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
