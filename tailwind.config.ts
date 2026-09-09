import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'cb-white': '#FFFFFF',
        'cb-cream': '#F5F0E8',
        'cb-yellow': '#FFDE00',
        'cb-lavender-light': '#F5F0E8',
        'cb-lavender-med': '#FFDE00',
        'cb-purple': '#7B2FBE',
        'cb-navy': '#5A1F8C',
        'cb-dark': '#0D0D0D',
        'cb-black': '#0D0D0D',
      },
      fontFamily: {
        arsenica: ['var(--font-poppins)', 'sans-serif'],
        sans: ['var(--font-poppins)', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translateX(-10%) scale(1)' },
          '50%': { transform: 'translateX(10%) scale(1.1)' },
        },
        'aurora-reverse': {
          '0%, 100%': { transform: 'translateX(10%) scale(1.1)' },
          '50%': { transform: 'translateX(-10%) scale(1)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'float-fast': 'float 4.5s ease-in-out infinite',
        aurora: 'aurora 25s ease-in-out infinite',
        'aurora-reverse': 'aurora-reverse 30s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;
