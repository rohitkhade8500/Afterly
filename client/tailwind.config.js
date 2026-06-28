/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#faf7f1",
        sand: "#f3ede3",
        ink: "#2c2a32",
        slate2: "#54515e",
        sage: {
          DEFAULT: "#4f7d6e",
          dark: "#3c6253",
          light: "#e9f1ec",
          50: "#f3f8f5",
        },
        gold: "#c79a5b",
        clay: "#b9745a",
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(44, 42, 50, 0.25)",
        card: "0 10px 30px -12px rgba(44, 42, 50, 0.18)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        fade: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
      },
      animation: {
        rise: "rise 0.6s cubic-bezier(.2,.7,.2,1) both",
        fade: "fade 0.4s ease both",
      },
    },
  },
  plugins: [],
};
