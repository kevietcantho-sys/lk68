import type { Config } from "tailwindcss";
import baseConfig from "@lk68/config/tailwind.config.base";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      ...baseConfig.theme?.extend,
      colors: {
        background: "#15161B",
        surface: "#1E1F25",
        "surface-light": "#2A2B33",
        gold: {
          light: "#E6D495",
          DEFAULT: "#B47E42",
          dark: "#442E18",
        },
        meron: "#DC2626",
        wala: "#2563EB",
        bdd: "#16A34A",
        toast: {
          success: "#16A34A",
          error: "#DC2626",
          warning: "#F59E0B",
          info: "#3B82F6",
        },
        border: {
          DEFAULT: "#2A2B33",
          light: "#3A3B43",
          gold: "#B47E42",
        },
      },
    },
  },
  darkMode: "class",
  plugins: [],
};

export default config;
