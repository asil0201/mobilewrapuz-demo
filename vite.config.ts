import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" - sayt istalgan papkada ishlashi uchun (GitHub Pages, Netlify, ...)
export default defineConfig({ base: "./", plugins: [react()], build: { minify: false, assetsInlineLimit: 0 } });
