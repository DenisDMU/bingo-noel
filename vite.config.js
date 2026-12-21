import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { serviceWorker } from "./build/service-worker-plugin.js";

// Chemins relatifs : l'app marche aussi bien à la racine (en local)
// que sous /bingo-noel/ sur GitHub Pages.
export default defineConfig({
  base: "./",
  plugins: [react(), serviceWorker({ template: "src/service-worker.js" })],
  build: {
    target: "es2020",
  },
  test: {
    environment: "node",
  },
});
