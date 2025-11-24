/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all React files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1C3D5A",    // Deep Blue - main branding color
        secondary: "#2563EB",  // Brighter Blue - accents/buttons
        accent: "#FBBF24",     // Gold/Yellow - highlights
        neutral: "#F3F4F6",    // Light gray - backgrounds
        dark: "#111827",       // Dark text/footers
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
