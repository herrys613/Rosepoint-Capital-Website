import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  // GitHub Pages project page: served from /<repo>/.
  // If you later move to a custom domain (e.g. rosepointcapital.com), change
  // this back to "/".
  base: "/Rosepoint-Capital-Website/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
