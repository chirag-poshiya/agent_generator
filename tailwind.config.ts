import type { Config } from "tailwindcss";

const config: Config = {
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
      },
      boxShadow: {
        subtle: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      },
      screens: {
        xs: "320px",
        xsm: "375px",
        sm: "475px",
        "2sm": "600px",
        md: "768px",
        "2md": "980px",
        lg: "1025px",
        "2lg": "1290px",
        "3lg": "1360px",
        xl: "1442px",
        "2xl": "1560px",
        "3xl": "1650px",
        "4xl": "1750px",
      },
    },
  },
  plugins: [],
};
export default config;

