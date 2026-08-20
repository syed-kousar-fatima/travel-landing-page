/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#16A34A",
          dark: "#22C55E",
        },
        secondary: {
          light: "#22C55E",
          dark: "#4ADE80",
        },
        accent: {
          light: "#0EA5E9",
          dark: "#38BDF8",
        },
        background: {
          light: "#F8FAFC",
          dark: "#0F172A",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#1E293B",
        },
        text: {
          light: "#0F172A",
          dark: "#F8FAFC",
        },
        muted: {
          light: "#64748B",
          dark: "#94A3B8",
        },
        border: {
          light: "#E2E8F0",
          dark: "#334155",
        }
      },
    },
  },
  plugins: [],
}
