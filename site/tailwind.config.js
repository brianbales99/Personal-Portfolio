/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#0b1016",
        card: "#121922",
        ink: "#e7eef6",
        muted: "#9aabbd",
        rule: "#2a3848",
        green: {
          DEFAULT: "#3ee0c4",
          deep: "#1bb89f",
          wash: "#16332e",
        },
        "on-green": {
          DEFAULT: "#041410",
          muted: "#1a3d36",
        },
        flag: {
          DEFAULT: "#f4c534",
          deep: "#e5b320",
        },
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        wrap: "1240px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
};
