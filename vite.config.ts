import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Puerto 8000: es el origen que el Worker del asistente permite hoy (ALLOWED_ORIGINS).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 8000, strictPort: true },
  preview: { port: 8000, strictPort: true },
});
