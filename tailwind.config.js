/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        customBlue: "#2563EB",
        customPurple: "#BF2EF0",
        canvas: "#0B1220",
        panel: "#101A2E",
        "panel-raised": "#16223A",
        hairline: "#223252",
        muted: "#8C9BBF",
        accent: {
          teal: "#22D3AE",
          amber: "#F0B429",
          coral: "#FF6B6B",
          violet: "#A78BFA",
          sky: "#38BDF8",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
