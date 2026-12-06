import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://timothy-bailey4-10.github.io/is117-portfolio-build/
// (Vite docs, "Deploying a Static Site → GitHub Pages": base must be '/<REPO>/')
export default defineConfig({
  base: "/is117-portfolio-build/",
  plugins: [react()],
});
