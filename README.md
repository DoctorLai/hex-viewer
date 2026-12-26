# Hex Viewer App

[![CI](https://github.com/DoctorLai/hex-viewer/actions/workflows/ci.yaml/badge.svg)](https://github.com/DoctorLai/hex-viewer/actions/workflows/ci.yaml)
[![Coverage](https://github.com/DoctorLai/hex-viewer/actions/workflows/coverage.yaml/badge.svg)](https://github.com/DoctorLai/hex-viewer/actions/workflows/coverage.yaml)
[![Deploy](https://github.com/DoctorLai/hex-viewer/actions/workflows/deploy-pages.yaml/badge.svg)](https://github.com/DoctorLai/hex-viewer/actions/workflows/deploy-pages.yaml)
[![License: MIT](https://img.shields.io/github/license/DoctorLai/hex-viewer)](./LICENSE)
[![Node.js](https://img.shields.io/badge/node-%5E22.22.2%20%7C%7C%20%5E24.15.0%20%7C%7C%20%3E%3D26.0.0-brightgreen?logo=node.js&logoColor=white)](https://nodejs.org)
[![Code style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?logo=prettier&logoColor=white)](https://prettier.io)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

<details>
<summary>Repository activity and languages</summary>

[![JavaScript](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FDoctorLai%2Fhex-viewer%2Fbadges%2F.github%2Fbadges%2Fjavascript.json)](https://github.com/DoctorLai/hex-viewer/search?l=javascript)
[![Top Language](https://img.shields.io/github/languages/top/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer)
[![Repo Size](https://img.shields.io/github/repo-size/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer)
[![Last Commit](https://img.shields.io/github/last-commit/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/commits/main)
[![Commit Activity](https://img.shields.io/github/commit-activity/m/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/pulse)
[![Open Issues](https://img.shields.io/github/issues/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/issues)
[![Open PRs](https://img.shields.io/github/issues-pr/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/pulls)
[![Stars](https://img.shields.io/github/stars/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/stargazers)
[![Forks](https://img.shields.io/github/forks/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/network/members)
[![Watchers](https://img.shields.io/github/watchers/DoctorLai/hex-viewer)](https://github.com/DoctorLai/hex-viewer/watchers)

</details>

Open a file or drop it into Hex Viewer to see its contents in **hexadecimal and ASCII**. The viewer reads files locally in your browser and supports **26 languages** and **dark mode**.

<img width="1028" height="786" alt="Hex Viewer showing the bytes of hello.txt in hexadecimal and ASCII" src="https://github.com/user-attachments/assets/3cacd4ea-1236-4112-8115-eca506717d34" />

## Features

- **Hex Viewer**: Displays the hex bytes of a file alongside their ASCII representation, 16 bytes per row.
- **Drag & Drop or Upload**: Easily load files via file input or drag & drop.
- **Search / Filter**: Instantly filter rows by hex (spaces optional), ASCII text, or offset.
- **Copy & Download**: Copy the formatted hex dump to your clipboard or download it as a `.txt` file.
- **26 Languages**: Fully internationalized UI with an in-app language selector and automatic browser-language detection (including Traditional Chinese and right-to-left support for Arabic and Urdu).
- **Dark Mode**: Toggle between light and dark modes for better readability.
- **Privacy-first**: Files are parsed entirely in your browser — they are never uploaded. See [PRIVACY.md](./PRIVACY.md).
- **Clean and Intuitive UI**: Hex and ASCII columns are styled for clarity.
- **Responsive Design**: Works well on desktop and tablet screens.

## Live Demo

The live demo is deployed here:

- [GitHub Pages: Hex Viewer](https://doctorlai.github.io/hex-viewer/)
- [Tutorial: How to Read a Hex Dump](https://doctorlai.github.io/hex-viewer/docs/)

The [Deploy workflow](./.github/workflows/deploy-pages.yaml) publishes both
automatically after CI passes on `main`. To redeploy by hand, run that workflow
from the Actions tab.

## Installation

To run the app locally, use Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`:

1. Clone the repository:

```bash
git clone https://github.com/doctorlai/hex-viewer.git
cd hex-viewer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Run tests:

```bash
npm run test        # Run once
npm run coverage    # Run with coverage (enforces minimum thresholds)
```

5. Lint & format code:

```bash
npm run lint        # Check for lint errors
npm run lint:fix    # Auto-fix lint errors
npm run format      # Check formatting
npm run format:fix  # Automatically fix formatting
```

6. Run everything at once (format, lint, coverage, build):

```bash
npm run check
```

7. Open [http://localhost:5173/hex-viewer/](http://localhost:5173/hex-viewer/) in your browser.

## Available Scripts

| Script                     | Description                                             |
| -------------------------- | ------------------------------------------------------- |
| `npm run dev`              | Start the Vite development server.                      |
| `npm run build`            | Build the production bundle into `dist/`.               |
| `npm run preview`          | Preview the production build locally.                   |
| `npm run test`             | Run the test suite once.                                |
| `npm run test:watch`       | Run tests in watch mode.                                |
| `npm run coverage`         | Run tests with coverage and enforce minimum thresholds. |
| `npm run lint`             | Lint the codebase with ESLint.                          |
| `npm run lint:fix`         | Lint and auto-fix issues.                               |
| `npm run format`           | Check formatting with Prettier.                         |
| `npm run format:fix`       | Auto-format the codebase.                               |
| `npm run check`            | Run format, lint, coverage, and build together.         |
| `npm run locales:generate` | Regenerate `src/locales/*.json` translation files.      |

## Usage

1. Upload a file or drag & drop it into the app.
2. View the file’s **hexadecimal bytes** and **ASCII representation** side by side.
3. Use the **search box** to filter rows by hex (e.g. `48 65` or `4865`), ASCII text, or offset.
4. **Copy** 📋 the hex dump to your clipboard or **download** 💾 it as a `.txt` file.
5. Change the **language** 🌐 from the selector in the top toolbar.
6. Toggle **Light/Dark Mode** using the 🌞/🌙 button.
7. Press 🗑️ **Clear** to reset and load another file.

## Internationalization

`npm run build` writes English HTML to `dist/index.html` and a page for each
other language, such as `dist/zh/index.html` for [Simplified Chinese](https://doctorlai.github.io/hex-viewer/zh/).
View Page Source shows the translated interface, title, description, keywords,
canonical URL and `hreflang` links before JavaScript runs. The build also
includes the tutorial from [`docs/index.html`](./docs/index.html) and a
`sitemap.xml` that lists every page.

A language-specific URL takes precedence over the saved preference. At the
site root, the app uses the saved language or detects the browser language.
Switching languages updates the URL without reloading the file.

Translation strings live in [`src/locales/`](./src/locales) and are generated from a single
source of truth in [`scripts/generate-locales.mjs`](./scripts/generate-locales.mjs).
To add or update a translation, edit the generator and run:

```bash
npm run locales:generate
```

See [CONTRIBUTING.md](./CONTRIBUTING.md#adding-or-updating-translations) for details.

## Analytics and ads

Production builds add two Google scripts to the `<head>` of each page: the
[shared Google Analytics script](https://doctorlai.github.io/ga.js) for
`doctorlai.github.io` and the Google AdSense loader. The deployed site and
`npm run preview` include them; `npm run dev` does not. Configure them in
[`site.config.json`](./site.config.json):

| Key                      | Purpose                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------- |
| `googleAnalyticsEnabled` | Load the shared Google Analytics script.                                                       |
| `adsenseEnabled`         | Load Google AdSense.                                                                           |
| `adsenseClient`          | AdSense client ID (`ca-pub-` followed by 16 digits); required when `adsenseEnabled` is `true`. |

Set a switch to `false` to remove that script; the two are independent. The
build fails if a switch is not `true` or `false`, or if AdSense is enabled
without a valid client ID. Changes take effect on the next deployment. See
[PRIVACY.md](./PRIVACY.md) for what these services may collect and how to opt
out of personalized ads.

## Contributing

Contributions are welcome! Please read the [Contributing Guide](./CONTRIBUTING.md)
and our [Code of Conduct](./CODE_OF_CONDUCT.md) before getting started.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature-branch
```

3. Make your changes and ensure `npm run check` passes.
4. Commit your changes:

```bash
git commit -am 'Add new feature'
```

5. Push to your fork:

```bash
git push origin feature-branch
```

6. Open a Pull Request.

## Documentation & Policies

- 📘 [Contributing Guide](./CONTRIBUTING.md)
- 🛟 [Support](./SUPPORT.md)
- 🔒 [Security Policy](./SECURITY.md)
- 🕵️ [Privacy Policy](./PRIVACY.md)
- 🤝 [Code of Conduct](./CODE_OF_CONDUCT.md)
- 📝 [Changelog](./CHANGELOG.md)
- 🤖 [AI-generated docs (DeepWiki)](https://deepwiki.com/DoctorLai/hex-viewer)

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Acknowledgments

- Built with ❤️ by [@justyy](https://github.com/doctorlai)
- Initial boilerplate provided by ChatGPT.
- If you found this tool useful, consider buying me a [coffee](https://buymeacoffee.com/y0btg5r) ☕ Thank you!
