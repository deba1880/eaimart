import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          50:     "rgb(var(--b-50)  / <alpha-value>)",
          100:    "rgb(var(--b-100) / <alpha-value>)",
          500:    "rgb(var(--b-500) / <alpha-value>)",
          600:    "rgb(var(--b-600) / <alpha-value>)",
          700:    "rgb(var(--b-700) / <alpha-value>)",
          purple: "rgb(var(--b-accent) / <alpha-value>)",
          cyan:   "rgb(var(--b-cyan)   / <alpha-value>)",
          pink:   "rgb(var(--b-pink)   / <alpha-value>)",
        },
        dark: {
          900: "rgb(var(--d-900) / <alpha-value>)",
          800: "rgb(var(--d-800) / <alpha-value>)",
          700: "rgb(var(--d-700) / <alpha-value>)",
          600: "rgb(var(--d-600) / <alpha-value>)",
          500: "rgb(var(--d-500) / <alpha-value>)",
          400: "rgb(var(--d-400) / <alpha-value>)",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse at 20% 50%, rgb(var(--b-500) / 0.2) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgb(var(--b-accent) / 0.15) 0%, transparent 50%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        "brand-gradient": "linear-gradient(135deg, rgb(var(--b-500)) 0%, rgb(var(--b-accent)) 100%)",
        "cyan-gradient":  "linear-gradient(135deg, rgb(var(--b-cyan)) 0%, rgb(var(--b-500)) 100%)",
        "glow-brand":
          "radial-gradient(ellipse at center, rgb(var(--b-500) / 0.3) 0%, transparent 70%)",
      },
      animation: {
        float:        "float 6s ease-in-out infinite",
        glow:         "glow 2s ease-in-out infinite alternate",
        "slide-up":   "slideUp 0.5s ease-out",
        ticker:       "ticker 40s linear infinite",
        "fade-in":    "fadeIn 0.6s ease-out",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer:      "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        glow: {
          "0%":   { boxShadow: "0 0 20px rgb(var(--b-500) / 0.3)" },
          "100%": { boxShadow: "0 0 40px rgb(var(--b-accent) / 0.5)" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ticker: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: { xs: "2px" },
      boxShadow: {
        "glow-sm":     "0 0 15px rgb(var(--b-500) / 0.3)",
        "glow-md":     "0 0 30px rgb(var(--b-500) / 0.4)",
        "glow-lg":     "0 0 50px rgb(var(--b-500) / 0.5)",
        "glow-purple": "0 0 30px rgb(var(--b-accent) / 0.4)",
        "card-dark":   "0 4px 24px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.05) inset",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
