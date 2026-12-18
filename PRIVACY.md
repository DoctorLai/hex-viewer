# Privacy Policy

_Last updated: 2026-12-18_

**Hex Viewer** is designed with privacy as a first principle.

## The short version

**Your files never leave your device.** Hex Viewer is a static, client-side web
application. When you open or drag & drop a file, it is read and parsed entirely
in your browser using the standard [`FileReader`](https://developer.mozilla.org/docs/Web/API/FileReader)
API. No file contents, file names, or metadata are ever uploaded to any server.

The live site also loads Google Analytics and Google AdSense — see
[Analytics and advertising](#analytics-and-advertising).

## What we store

Hex Viewer uses your browser's `localStorage` **only** to remember your
preferences between visits:

| Key        | Purpose                                |
| ---------- | -------------------------------------- |
| `darkMode` | Whether light or dark mode is enabled. |
| `language` | Your selected interface language.      |

This data stays on your device and can be cleared at any time by clearing your
browser's site data. There is no account system, and these preferences are never
transmitted.

## Analytics and advertising

The live site loads two Google services. Each can be turned off in
[`site.config.json`](./site.config.json):

- **Google Analytics** measures visits. The [shared script](https://doctorlai.github.io/ga.js)
  from `doctorlai.github.io` loads Google Tag Manager from
  `www.googletagmanager.com` on HTTPS pages.
- **Google AdSense** shows ads using Google's script from
  `pagead2.googlesyndication.com`.

Google may receive your IP address, browser and device details, and the page
URL. It may use cookies or similar technologies to measure visits and to
deliver, measure, and personalize ads, subject to applicable consent choices.
Hex Viewer does not pass the files you open, or their names or contents, to
these services. See
[how Google uses information from sites or apps that use its services](https://policies.google.com/technologies/partner-sites),
[Google's advertising privacy information](https://policies.google.com/technologies/ads),
and the [Google Privacy Policy](https://policies.google.com/privacy).

## What we do **not** do

- ❌ No file uploads or network transmission of your files.
- ❌ No accounts, and Hex Viewer's own code collects no personal data.

## Hosting

The live demo is hosted on **GitHub Pages**. As with any website, the hosting
provider (GitHub) may collect standard technical information such as IP
addresses in its server logs. This is governed by
[GitHub's Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Changes

This policy may be updated over time. Material changes will be noted in
[CHANGELOG.md](./CHANGELOG.md).

## Contact

Questions about privacy? Reach out via [https://justyy.com](https://justyy.com)
or open an issue.
