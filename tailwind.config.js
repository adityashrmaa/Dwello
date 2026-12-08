
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Desert sand neutral palette
      colors: {
        gray: {
          50: "#FAF5EB",
          100: "#F2E7D3",
          200: "#E5D5B9",
          300: "#CDBA9B",
          400: "#A99578",
          500: "#81735F",
          600: "#665A4B",
          700: "#514638",
          800: "#3D352B",
          900: "#2B2722",
        },

        // Salmon pink palette (existing indigo classes)
        indigo: {
          50: "#FFF1EF",
          100: "#FFE2DD",
          200: "#FFC7BD",
          300: "#FFA99A",
          400: "#FA8F80",
          500: "#FA8072",
          600: "#E96F63",
          700: "#D85D53",
          800: "#B94A42",
          900: "#963B36",
        },

        // Teal green palette (existing purple classes)
        purple: {
          50: "#E8F7F5",
          100: "#D0EFEB",
          200: "#A5DED7",
          300: "#72C8BD",
          400: "#35AD9F",
          500: "#008F83",
          600: "#00796F",
          700: "#00665E",
          800: "#00534D",
          900: "#003F3B",
        },

        // Dwello brand palette
        dwello: {
          background: "#F2E3C6",
          surface: "#FFFAF2",
          sand: "#EAD8B1",
          salmon: "#FA8072",
          salmonDark: "#D85D53",
          teal: "#008F83",
          tealDark: "#00665E",
          text: "#2B2722",
          muted: "#81735F",
        },
      },
    },
  },
  plugins: [],
};
