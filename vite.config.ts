import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";

export default defineConfig({
  base: "/",
  server: { host: true },
  plugins: [react(), svgr()],
  build: {
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        // V2 改版預覽：/v2/（noindex，確認後再取代首頁）
        v2: path.resolve(__dirname, "v2/index.html"),
      },
    },
  },
  resolve: {
    alias: {
      "~assets": path.resolve(__dirname, "./src/assets"),
      "~utils": path.resolve(__dirname, "./src/utils"),
      "~pages": path.resolve(__dirname, "./src/pages"),
      "~components": path.resolve(__dirname, "./src/components"),
      "~hooks": path.resolve(__dirname, "./src/hooks"),
    },
  },
});
