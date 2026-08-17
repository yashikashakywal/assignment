/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        voltage: "#00D67D",
        "voltage-dark": "#00A863",
        "circuit-navy": "#0A1628",
        "circuit-navy-light": "#122236",
        porcelain: "#F7F9F8",
        ink: "#14212B",
        "ink-soft": "#4A5C67",
        mist: "#E7EFEC",
        amber: "#FFB020",
        coral: "#E5484D",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "charge-route":
          "repeating-linear-gradient(90deg, #00D67D 0 10px, transparent 10px 18px)",
      },
    },
  },
  plugins: [],
};
