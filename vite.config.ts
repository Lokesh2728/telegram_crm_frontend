import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const API_URL = "https://telegram-crm-backend-pxrp.onrender.com";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
    proxy: {
      "/api": {
        target: API_URL,
        changeOrigin: true,
        secure: false,
      },
      "/health": {
        target: API_URL,
        changeOrigin: true,
        secure: false,
      },
    },
  },
});

