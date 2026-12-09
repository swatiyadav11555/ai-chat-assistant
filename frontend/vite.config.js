import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Any request to /api goes to the Express backend
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
