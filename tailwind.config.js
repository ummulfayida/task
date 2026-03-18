export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        cardEntry: "cardEntry 0.7s ease-out forwards",
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        cardEntry: {
          "0%": {
            opacity: 0,
            transform: "scale(0.9) translateY(30px)",
            filter: "blur(10px)",
          },
          "100%": {
            opacity: 1,
            transform: "scale(1) translateY(0)",
            filter: "blur(0px)",
          },
        },
        fadeUp: {
          "0%": {
            opacity: 0,
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
      },
    },
  },
  plugins: [],
};