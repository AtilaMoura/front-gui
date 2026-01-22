import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}", // Caminho específico para a sua estrutura
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E10600',
          black: '#0F0F0F',
          gray: '#8E8E8E',
        },
      },
      fontFamily: {
        title: ['var(--font-orbitron)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  
  plugins: [],
};

export default config;