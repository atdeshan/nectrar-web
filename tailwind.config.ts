import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#000000",
          light: "#f3f0e9",
          feature: "#0a0908",
        },
        fg: {
          DEFAULT: "#f0ece2",
          dark: "#14130f",
          muted: "#6c6963",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      maxWidth: {
        "site": "1500px",
        "site-wide": "1600px",
        "site-wider": "1700px",
      },
    },
  },
  plugins: [],
} satisfies Config;
