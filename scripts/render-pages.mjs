import { JSDOM } from "jsdom";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "../src/App.jsx";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  languageDirectory,
  languageFromPath,
  languageUrl,
  setPageLanguage,
  siteUrl,
} from "../src/i18n.js";

// Lists every language page and the tutorial (docs/index.html).
export function renderSitemap() {
  const urls = LANGUAGES.map(({ code }) => languageUrl(code).href);
  urls.push(new URL("docs/", siteUrl).href);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
}

export function renderPages(template, pathname) {
  const dom = new JSDOM(template);
  const { document } = dom.window;
  const root = document.getElementById("root");

  for (const { code } of [...LANGUAGES, { code: "x-default" }]) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = code;
    link.href = languageUrl(
      code === "x-default" ? DEFAULT_LANGUAGE : code,
    ).href;
    document.head.append(link, "\n");
  }

  const languages = pathname
    ? [{ code: languageFromPath(pathname) || DEFAULT_LANGUAGE }]
    : LANGUAGES;
  return languages.map(({ code }) => {
    setPageLanguage(document, code);
    root.innerHTML = renderToString(
      createElement(App, { initialLanguage: code }),
    );
    return {
      fileName: `${languageDirectory(code)}index.html`,
      source: dom.serialize(),
    };
  });
}
