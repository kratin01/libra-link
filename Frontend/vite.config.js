import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// https://vitejs.dev/config/
export default defineConfig(
  {
    server: { proxy: { "/api": {
      target: process.env.DEV_API_TARGET || "http://127.0.0.1:3000",
      changeOrigin: true,
      rewrite: path => path.replace(/^\/api/, "")
    } } },
    plugins: [react()],
  },);
