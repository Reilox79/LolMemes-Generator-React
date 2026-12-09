import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// relative base so it works on GH Pages
export default defineConfig({
  base: "./",
  plugins: [react()],
});
