/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3b82f6',
          600: '#2563eb', 
          700: '#1d4ed8'
        },
        market: {
          500: '#3b82f6',
          600: '#2563eb'
        },
        innovation: {
          500: '#8b5cf6',
          600: '#7c3aed'
        },
        vitality: {
          500: '#10b981',
          600: '#059669'
        },
        risk: {
          500: '#f59e0b',
          600: '#d97706'
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}