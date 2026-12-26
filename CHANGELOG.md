# Changelog

All notable changes to this project are documented in this file.

This project does not maintain numbered releases. Changelog entries are grouped
by date instead.

## 2026-12-26

### Added

- A [tutorial](https://doctorlai.github.io/hex-viewer/docs/) on reading a hex
  dump, linked from the footer, and a `sitemap.xml` that lists every page.
- A privacy policy link in the footer, and instructions in `PRIVACY.md` for
  opting out of personalized ads.

### Changed

- The README folds its activity and language badges.

### Fixed

- Bytes are now shown in the right order when the interface is in Arabic or
  Urdu. `48 65 6c 6c 6f` was displayed as `6c 6c 6f 65 48`. File names that
  start with a digit were affected too.
- The app now works when the browser blocks cookies. Before, opening a file did
  nothing.
- Opening the same file again now reloads it. Before, nothing happened, even
  after **Clear** or if the file had changed.
- A file can be dropped anywhere in the window. Dropping one below the footer
  used to open it in the browser instead. Dark mode now fills the window too.
- Browsers set to Chinese for Hong Kong or Macau, or to `zh-Hant`, now get
  Traditional Chinese instead of Simplified.

## 2026-12-21

### Added

- Static HTML for all 26 languages, with localized titles, descriptions,
  keywords, canonical URLs and links to the other languages.
- Language-specific URLs that can be shared or reloaded. Switching languages
  keeps the current file and search in place.

### Fixed

- Removed the broken Ask DeepWiki badge from the README. The documentation
  section still links to DeepWiki.

## 2026-12-18

### Added

- Google Analytics, through the shared `doctorlai.github.io/ga.js` script, and
  Google AdSense in production builds. Each can be switched on or off in
  `site.config.json`, which also sets the AdSense client ID.

### Changed

- `PRIVACY.md` now describes the Google Analytics and AdSense scripts on the
  live site.

### Fixed

- Hex search now matches on byte boundaries, so searching `56` no longer finds
  the bytes `05 6c`.
- The page's `lang` attribute now follows the selected interface language
  instead of always being English, so screen readers use the right language.

### Removed

- The `deploy` script and its `gh-pages` dependency. The script pushed to a
  `gh-pages` branch that the site does not use; the Deploy workflow publishes
  the site after CI passes on `main`.

## 2026-07-09

### Added

- 🌐 **Internationalization (i18n)** with 26 UI languages, including Traditional
  Chinese, and an in-app language selector. Locale files live in `src/locales/`
  and are generated from `scripts/generate-locales.mjs`.
- 📋 **Copy Hex Dump** button to copy a formatted dump to the clipboard.
- 💾 **Download** button to save the hex dump as a `.txt` file.
- 🔍 **Search / filter** box to find bytes by hex, ASCII, or offset.
- 🗑️ **Clear** button to reset the viewer.
- Right-to-left (RTL) layout support for Arabic and Urdu.
- ESLint (flat config) with React plugins and a `lint` / `lint:fix` script.
- Test coverage reporting via `@vitest/coverage-v8` with enforced minimum
  thresholds and a `coverage` script.
- A `check` script that runs format, lint, coverage, and build together.
- Community & project health files: `CONTRIBUTING.md`, `SECURITY.md`,
  `SUPPORT.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`,
  `.gitattributes`, a pull request template, and Dependabot configuration.
- Many new unit and component tests (functions, i18n, and the App UI).
- Numerous status badges in the README.

### Changed

- Refactored `App.jsx` to use the i18n layer and new toolbar/actions UI.
- CI workflow now also runs linting and coverage.

### Fixed

- Test setup no longer crashes on Node.js 20+ where `globalThis.crypto` is a
  read-only getter (the Web Crypto polyfill is now applied defensively).
- Corrected the `homepage` field in `package.json` (was pointing at an
  unrelated project).
- Removed an unused parameter in `vite.config.js`.
- Removed project version metadata and release-number-based changelog entries.

## 2025

### Added

- Initial release: upload or drag & drop a file to view its contents in
  hexadecimal and ASCII, 16 bytes per row.
- Light/dark mode with persistence.
- Vitest test suite and GitHub Pages deployment.
