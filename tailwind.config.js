/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // 👈 modo oscuro con clase "dark"
  theme: {
    extend: {
      colors: {
        // 🎨 Tema Light
        light: {
          background: "#fafafa",
          surface: "#ffffff",
          text: "#1e1e1e",
          primary: "#f97316", // naranja vibrante
          secondary: "#6b7280",
          accent: "#fb923c", // naranja más claro para hover
        },
        // 🌑 Tema Dark
        dark: {
          background: "#0f0f0f",
          surface: "#1a1a1a",
          text: "#f5f5f5",
          primary: "#fb923c", // naranja más cálido para destacar en dark
          secondary: "#9ca3af",
          accent: "#f97316",
        },
      },
      boxShadow: {
        "brand": "0 4px 12px rgba(249, 115, 22, 0.25)", // sombra naranja sutil
      },
    },
  },
  plugins: [],
}
