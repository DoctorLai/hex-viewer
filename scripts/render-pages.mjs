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
} from "../src/i18n.js";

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
