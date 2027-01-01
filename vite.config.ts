import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
export default defineConfig(({ mode }) => ({
  base: mode === "portable" ? "./" : "/Portfolio-FE/",
  plugins: [
    react(),
    tailwind(),
    ...(mode === "portable" ? [viteSingleFile()] : []),
  ],
  build: { outDir: mode === "portable" ? "portable" : "dist" },
}));
