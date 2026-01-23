import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // 🔴 OBRIGATÓRIO para toggle funcionar

  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // ajuste padrão
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          red: "#E10600",
          black: "#0F0F0F",
          gray: "#8E8E8E",
          white: "#F5F5F5",
        },
      },
      fontFamily: {
        title: ["var(--font-orbitron)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },

  plugins: [],
};

export default config;
