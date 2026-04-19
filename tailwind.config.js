/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B0F1A',
          blue: '#2563eb',
          'blue-hover': '#3b82f6',
        }
      },
      fontFamily: {
        sans: ["Inter", "Hind Siliguri", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Hind Siliguri", "ui-serif", "Georgia", "serif"],
        noto: ["Noto Sans Bengali", "sans-serif"],
        tiro: ["Tiro Bangla", "serif"],
        mina: ["Mina", "sans-serif"],
      }
    },
  },
  plugins: [],
}
