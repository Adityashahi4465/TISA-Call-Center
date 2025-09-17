/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        default: "#1E1B1E",
        primary: "#7D4996",
        "primary-light": "#505050",
        secondary: "#1E1B1E",
        "dark-green": "#013E3A",
        orange: "#FF7604",
        "blue-light": "#495F96",
        "gray-light": "#858585",
        violet: "#8079C8",
        "light-green": "#3ABDB5",
        green: "#8CB56C",
        "sky-blue": "#3883C8",
        teal: "#189C82",
        azure: "#3883C8",
      },
      fontFamily: {
        krona: ["Krona One", "sans-serif"],
        satoshi: ["Satoshi", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      fontWeight: {
        400: 400,
        500: 500,
        700: 700,
        900: 900,
      },
      letterSpacing: {
        normal: "-0.05em",
      },
      screens: {
        xss: "360px",
        xs: "420px",
        sm: "740px",
        md: "958px",
        lg: "1024px",
        xl: "1280px",
      },
      flex: {
        2: "2 2 0%",
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
