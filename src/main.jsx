import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./App.css";
import { getInitialLanguage } from "./i18n";

const root = document.getElementById("root");
const language = getInitialLanguage();
const darkMode = localStorage.getItem("darkMode") === "true";
const app = (
  <React.StrictMode>
    <App initialLanguage={language} initialDarkMode={darkMode} />
  </React.StrictMode>
);

// Stored preferences can differ from the light, localized HTML on disk.
if (
  root.hasChildNodes() &&
  document.documentElement.lang === language &&
  !darkMode
) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
