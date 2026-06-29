import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        andys: {
          black: "#101312",
          charcoal: "#202623",
          green: "#4d8b3a",
          lime: "#b9d540",
          yellow: "#f2c230",
          cream: "#f7f3e8",
          emergency: "#e24224",
          calm: "#236b8e"
        }
      },
      boxShadow: {
        emergency: "0 0 0 4px rgba(226, 66, 36, 0.16), 0 16px 42px rgba(226, 66, 36, 0.38)",
        panel: "0 22px 70px rgba(16, 19, 18, 0.16)"
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
