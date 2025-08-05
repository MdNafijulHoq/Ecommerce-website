import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/ecommerce/api": {
        target: "https://ecommerce-server-six-nu.vercel.app",
        // target: "http://localhost:5080",
      },
    },
  },
});
