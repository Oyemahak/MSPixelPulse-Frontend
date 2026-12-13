// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";
import blogDataPlugin from "./scripts/vite-blog-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => ({
  // The blog reaches the browser as a listing index plus one chunk per article.
  plugins: [react(), blogDataPlugin({ root: __dirname })],
  base: "/",
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: {
    host: true,
    port: 5173,
    open: true,
    // Dev-only proxy so localhost can call your Vercel Serverless Functions
    proxy: {
      // Any request to /vercel-api/* will be proxied to the production contact functions.
      "/vercel-api": {
        target: "https://mspixelpulse.com",
        changeOrigin: true,
        secure: true,
        rewrite: (pathStr) => pathStr.replace(/^\/vercel-api/, "/api"),
      },
    },
  },
  preview: { port: 4173 },
  build: {
    outDir: "dist",
    manifest: true,
    target: "es2020",
    // CSS needs real browser targets: with only "es2020" the minifier assumes
    // every browser supports unprefixed properties and strips the
    // -webkit-backdrop-filter that Safari before 18 needs for the glass UI.
    cssTarget: ["chrome107", "edge107", "firefox104", "safari15", "ios15"],
    sourcemap: mode !== "production",
    assetsInlineLimit: 0,
  },
  define: { "process.env": {} },
}));
