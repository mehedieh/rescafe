import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-sf)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      colors: {
        ink: "#11131A",
        mist: "#F6F8FB",
        aurora: "#B8F2E6",
        coral: "#FF7A7A",
        saffron: "#FFD166",
        fern: "#3AC47D"
      },
      boxShadow: {
        glass: "0 24px 80px rgba(15, 23, 42, 0.16)",
        glow: "0 0 60px rgba(184, 242, 230, 0.38)"
      },
      backdropBlur: {
        glass: "28px"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        shimmer: "shimmer 2s linear infinite",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
