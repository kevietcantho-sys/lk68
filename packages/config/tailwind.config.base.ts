import type { Config } from "tailwindcss";

const config: Partial<Config> = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        heading: ["var(--font-exo)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-proto-mono)", "monospace"],
      },
      animation: {
        "spinner-ease-spin": "spinner-spin 0.8s ease infinite",
        "fade-in": "fade-in 0.2s ease-out",
        "slide-up": "slide-up 0.3s ease-out",
      },
      keyframes: {
        "spinner-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
};

export default config;
