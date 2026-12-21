import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const frontendPort = Number(process.env.FRONTEND_PORT) || 5173;

export default defineConfig({
  base: "/",

  plugins: [react()],
  server: {
    port: frontendPort,
    strictPort: true,
    host: true,
    origin: `http://0.0.0.0:${frontendPort}`,
    mimeTypes: {
      '.js': 'application/javascript'
    },
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_INTERNAL_URL || 'http://backend:8000',
        changeOrigin: true,
      },
    },
  },
});
