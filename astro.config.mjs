// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nohan-v2.github.io",
  integrations: [sitemap()],
  // Une seule page : le CSS est inliné pour éviter une requête bloquant le rendu.
  build: {
    inlineStylesheets: "always",
  },
});
