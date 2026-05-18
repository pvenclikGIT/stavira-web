import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FDFCF9",
          100: "#F9F6F0",
          200: "#F5F0E8",
          300: "#EDE3D3",
          400: "#DDD0BC",
          500: "#C8B89E",
        },
        ink: {
          DEFAULT: "#1C1A16",
          soft: "#3D3930",
          muted: "#7A7569",
          subtle: "#A89F93",
        },
        accent: {
          DEFAULT: "#C4521A",
          light: "#F0D5C4",
          muted: "#E8A882",
          dark: "#9B3D10",
          darker: "#7A2E0A",
        },
      },
      fontFamily: {
        serif: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3rem,6vw,5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.5rem,5vw,4rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem,4vw,3rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.5rem,3vw,2.25rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        section: "clamp(5rem,10vw,9rem)",
        "section-sm": "clamp(3rem,6vw,5rem)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        noise:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        soft: "0 2px 8px rgba(28,26,22,0.06), 0 1px 2px rgba(28,26,22,0.04)",
        card: "0 4px 24px rgba(28,26,22,0.08), 0 1px 4px rgba(28,26,22,0.04)",
        "card-hover": "0 8px 40px rgba(28,26,22,0.12), 0 2px 8px rgba(28,26,22,0.06)",
        glow: "0 0 40px rgba(196,82,26,0.15)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
