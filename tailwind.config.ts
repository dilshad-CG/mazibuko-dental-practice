import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Brand design tokens — Royal Purple (primary)
        brand: {
          DEFAULT: "#5B2A86",
          50: "#f5f0fa",
          100: "#ebe0f5",
          200: "#d8c2ec",
          300: "#bd9bdd",
          400: "#9c6bc9",
          500: "#7e45b5",
          600: "#6a35a0",
          700: "#5B2A86", // Primary Purple
          800: "#4a226d",
          900: "#3a1a55",
          950: "#271038",
        },
        // Secondary accent — Gold / Yellow.
        // (Kept under the `teal` key so existing utility classes map to gold.)
        teal: {
          DEFAULT: "#F2B705",
          50: "#fef9e6",
          100: "#fdf0c0",
          200: "#fbe389",
          300: "#f9d34f",
          400: "#f6c425",
          500: "#F2B705", // Brand Gold
          600: "#d09604",
          700: "#a4710a",
          800: "#875a10",
          900: "#724a13",
        },
        ink: "#1F2937", // Dark Gray
        mist: "#F9F7FC", // Soft purple-tinted light
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(91, 42, 134, 0.14)",
        card: "0 12px 40px -12px rgba(91, 42, 134, 0.20)",
        glow: "0 0 0 1px rgba(242, 183, 5, 0.22), 0 18px 50px -16px rgba(242, 183, 5, 0.40)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
