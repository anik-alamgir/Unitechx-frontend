/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // structured for future dark mode support
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#B915FF",
          50: "#F8EEFF",
          100: "#F0DBFF",
          200: "#E0B6FF",
          300: "#CE85FF",
          400: "#C24EFF",
          500: "#B915FF",
          600: "#9C0EDD",
          700: "#7B0CB0",
          800: "#5B0985",
          900: "#3D0659",
        },
        bg: {
          DEFAULT: "#FFFFFF",
          secondary: "#FAFAFA",
        },
        text: {
          primary: "#111111",
          secondary: "#6B7280",
        },
        border: {
          DEFAULT: "#E5E7EB",
        },
      },
      borderRadius: {
        xl2: "16px",
        xl3: "20px",
        xl4: "24px",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #FFFFFF 0%, #B915FF 100%)",
        "gradient-primary-soft": "linear-gradient(135deg, #FAFAFA 0%, #F0DBFF 100%)",
        "gradient-radial-primary": "radial-gradient(circle at 50% 0%, rgba(185,21,255,0.15), transparent 60%)",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(17,17,17,0.06)",
        "soft-lg": "0 12px 48px rgba(17,17,17,0.10)",
        glow: "0 0 40px rgba(185,21,255,0.25)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "gradient-move": "gradientMove 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        gradientMove: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
