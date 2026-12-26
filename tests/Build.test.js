// @vitest-environment node
import { expect, it } from "vitest";
import { build } from "vite";

const SITE = "https://doctorlai.github.io/hex-viewer/";

it("lists the canonical URL of every built page in the sitemap", async () => {
  const { output } = await build({
    logLevel: "silent",
    build: { write: false },
  });
  const pages = output.filter(({ fileName }) => fileName.endsWith(".html"));
  const urls = pages.map(
    ({ fileName }) => SITE + fileName.replace(/index\.html$/, ""),
  );
  const canonical = pages.map(
    ({ source }) => source.match(/rel="canonical"\s+href="([^"]+)"/)[1],
  );
  const sitemap = output.find(({ fileName }) => fileName === "sitemap.xml");
  const listed = Array.from(
    sitemap.source.matchAll(/<loc>(.+?)<\/loc>/g),
    ([, url]) => url,
  );

  expect(urls).toContain(`${SITE}docs/`);
  expect(canonical).toEqual(urls);
  expect(listed.sort()).toEqual(urls.sort());
}, 30_000);
