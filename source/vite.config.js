// Configurazione di Vite: "base: './'" fa funzionare il sito anche in una sottocartella
// (per esempio https://nome.github.io/wwg/).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  // Il sito compilato va nella cartella principale del repository (accanto a "source"),
  // così GitHub Pages lo pubblica senza altre impostazioni. emptyOutDir:false evita di cancellare il resto.
  build: { outDir: "..", emptyOutDir: false },
});
