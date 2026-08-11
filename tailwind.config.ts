import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ILU Brand Bible
        cream: "#FAF4EA", // Background (70%) — clean, breathable skin
        ink: "#2E2622", // Typography & ink (20%) — deep espresso brown (never pure black)
        amber: "#E8912D", // Accents & highlights (10%) — warm sunset amber
        sage: "#7A9B8E", // Support — medical-grade / trust sections
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
        tajawal: ["var(--font-tajawal)", "sans-serif"],
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(46, 38, 34, 0.18)",
        card: "0 8px 30px -10px rgba(46, 38, 34, 0.15)",
      },
      keyframes: {
        "pulse-amber": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(232, 145, 45, 0.55)" },
          "50%": { boxShadow: "0 0 0 12px rgba(232, 145, 45, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "pulse-amber": "pulse-amber 2s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
