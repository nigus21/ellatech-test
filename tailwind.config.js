/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5', // Indigo 600
        background: '#f8fafc', // Slate 50
        surface: '#ffffff', // White
        txt: '#0f172a', // Slate 900
        'txt-muted': '#64748b', // Slate 500
        accent: '#f1f5f9', // Slate 100
      },
    },
  },
  plugins: [],
}
