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
        gs: {
          bg: {
            light: '#ffffff',
            dark: '#131314',
          },
          surface: {
            light: '#f5f5f5',
            dark: '#1e1f20',
          },
          hover: {
            light: '#e0e0e0',
            dark: '#2d2e31',
          },
          active: {
            light: '#d0d0d0',
            dark: '#333537',
          },
          border: {
            light: '#d0d0d0',
            dark: '#444746',
          },
          text: {
            light: '#333333',
            dark: '#e3e3e3',
          },
          dim: {
            light: '#808080',
            dark: '#c4c7c5',
          },
        },
        brand: {
          blue: '#8ab4f8',     // 品牌蓝
          hover: '#aecbfa',
        }
      }
    },
  },
  plugins: [],
}