/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Manrope",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#14120f",
        graphite: "#27231d",
        paper: "#f7f3ea",
        bone: "#fffaf1",
        sea: "#0f766e",
        mint: "#99f6e4",
        amberline: "#d79a36",
      },
      boxShadow: {
        studio: "0 28px 80px rgba(20, 18, 15, 0.18)",
        fine: "0 18px 50px rgba(20, 18, 15, 0.10)",
      },
    },
  },
  plugins: [],
};
