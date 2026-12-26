# Privacy Policy

_Last updated: 2026-12-26_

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

Clear your browser's site data to remove these preferences. There is no account
system. The page URL identifies the interface language (for example,
`/hex-viewer/zh/` for Simplified Chinese), so the host and Google services
may see that language when they receive the URL.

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

### Advertising cookies and how to opt out

Third-party vendors, including Google, use cookies to serve ads based on your
prior visits to this website or other websites. Google's use of advertising
cookies enables it and its partners to serve ads to you based on your visits to
this site and other sites on the Internet.

- **Personalized Google ads:** turn them off in
  [Ads Settings](https://adssettings.google.com/).
- **Personalized ads from other vendors:** opt out at
  [aboutads.info](https://www.aboutads.info/choices/) or, in Europe,
  [youronlinechoices.eu](https://www.youronlinechoices.eu/).
- **Google Analytics:** install the
  [opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).

You can also block or delete cookies in your browser settings. Hex Viewer still
works without them, but it may not remember your language and theme.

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
