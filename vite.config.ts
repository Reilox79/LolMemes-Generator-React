import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// relative base so it works on GH Pages, build goes to docs/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "docs" },
});
