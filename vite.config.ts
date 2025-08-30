import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(fileURLToPath(new URL("./client/src", import.meta.url))),
      "@shared": path.resolve(fileURLToPath(new URL("./shared", import.meta.url))),
      "@assets": path.resolve(fileURLToPath(new URL("./attached_assets", import.meta.url))),
    },
  },
  root: path.resolve(fileURLToPath(new URL("./client", import.meta.url))),
  build: {
    outDir: path.resolve(fileURLToPath(new URL("./dist/public", import.meta.url))),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
