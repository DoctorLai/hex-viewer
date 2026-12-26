import { defineConfig, runnerImport } from "vite";
import react from "@vitejs/plugin-react";
import siteConfig from "./site.config.json" with { type: "json" };
import { siteTags } from "./src/siteTags.js";

export default defineConfig(() => ({
  base: "/hex-viewer/",
  plugins: [
    react(),
    {
      // Production builds only, so local development is not tracked or served ads.
      name: "site-tags",
      apply: "build",
      transformIndexHtml: () => siteTags(siteConfig),
    },
    {
      name: "localized-pages",
      enforce: "post",
      async transformIndexHtml(html, { server, originalUrl, path }) {
        if (!server || path !== "/index.html") return;
        const { renderPages } = await server.ssrLoadModule(
          "/scripts/render-pages.mjs",
        );
        const pathname = new URL(originalUrl, "http://localhost").pathname;
        return renderPages(html, pathname)[0].source;
      },
      async generateBundle(_, bundle) {
        // Start from Vite's finished HTML so every page shares the same assets and site tags.
        const { module } = await runnerImport("./scripts/render-pages.mjs");
        const index = bundle["index.html"];
        for (const page of module.renderPages(index.source)) {
          if (page.fileName === "index.html") index.source = page.source;
          else this.emitFile({ type: "asset", ...page });
        }
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: module.renderSitemap(),
        });
      },
    },
  ],
  build: {
    outDir: "dist",
    // List new pages in the sitemap too (see scripts/render-pages.mjs).
    rolldownOptions: { input: ["index.html", "docs/index.html"] },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./tests/test.setup.js",
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      include: ["src/**/*.{js,jsx}"],
      exclude: ["src/main.jsx", "src/locales/**"],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
  define: {
    "process.env": {},
  },
}));
