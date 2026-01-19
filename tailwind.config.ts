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
        // Monochrome Green (Default phosphor)
        phosphor: {
          DEFAULT: "#00ff41",
          dim: "#004d14",
          glow: "rgba(0, 255, 65, 0.3)",
          dark: "#001a08",
        },
        // Alternative Amber theme
        amber: {
          DEFAULT: "#ffb000",
          dim: "#4d3500",
          glow: "rgba(255, 176, 0, 0.3)",
          dark: "#1a0f00",
        },
        // Background
        crt: {
          black: "#0a0a0a",
          dark: "#0f0f0f",
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', "monospace"],
        terminal: ["VT323", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      animation: {
        flicker: "flicker 0.15s infinite",
        scanline: "scanline 8s linear infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.98" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        glow: {
          "0%": { textShadow: "0 0 2px currentColor, 0 0 4px currentColor" },
          "100%": { textShadow: "0 0 4px currentColor, 0 0 8px currentColor, 0 0 12px currentColor" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      boxShadow: {
        crt: "inset 0 0 60px rgba(0, 0, 0, 0.8), inset 0 0 3px rgba(0, 255, 65, 0.1)",
        "crt-amber": "inset 0 0 60px rgba(0, 0, 0, 0.8), inset 0 0 3px rgba(255, 176, 0, 0.1)",
        glow: "0 0 10px rgba(0, 255, 65, 0.5), 0 0 20px rgba(0, 255, 65, 0.3)",
        "glow-amber": "0 0 10px rgba(255, 176, 0, 0.5), 0 0 20px rgba(255, 176, 0, 0.3)",
      },
      backgroundImage: {
        scanlines: "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0, 0, 0, 0.3) 1px, rgba(0, 0, 0, 0.3) 2px)",
      },
    },
  },
  plugins: [],
};

export default config;
