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
    environment: "jsdom",
    // Un seul environnement jsdom par processus, chaque fichier reste isolé.
    pool: "vmThreads",
    setupFiles: ["src/test/setup.js"],
    css: false,
    // Rapport lisible dans le terminal et résumé JUnit pour GitHub Actions.
    reporters: process.env.CI ? ["default", "junit"] : ["default"],
    outputFile: { junit: "reports/junit.xml" },
  },
});
