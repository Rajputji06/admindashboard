/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gdark: "#f3f4f6", /* base page background */
        panel: "#ffffff",
        accent: "#2b6cb0",
        warn: "#f59e0b"
      }
    }
  },
  plugins: []
};
