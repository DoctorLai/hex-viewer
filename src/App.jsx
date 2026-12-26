import { useState, useEffect, useMemo, useRef } from "react";
import {
  parseHexData,
  formatFileSize,
  formatHexDump,
  filterRows,
  savePreference,
} from "./functions";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  getDirection,
  languageUrl,
  setPageLanguage,
  siteUrl,
  translate,
} from "./i18n";

export default function App({
  initialLanguage = DEFAULT_LANGUAGE,
  initialDarkMode = false,
}) {
  const appDate = "2026-12-26";
  const [darkMode, setDarkMode] = useState(initialDarkMode);
  const [lang, setLang] = useState(initialLanguage);
  const [hexData, setHexData] = useState([]);
  const [fileInfo, setFileInfo] = useState(null);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInput = useRef(null);

  const t = (key) => translate(lang, key);

  useEffect(() => {
    savePreference("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    savePreference("language", lang);
    setPageLanguage(document, lang);
    const { pathname } = languageUrl(lang);
    if (location.pathname !== pathname) {
      // Keep the open file and search state when switching languages.
      history.replaceState(
        history.state,
        "",
        pathname + location.search + location.hash,
      );
    }
  }, [lang]);

  const filteredData = useMemo(
    () => filterRows(hexData, query),
    [hexData, query],
  );

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setHexData(parseHexData(e.target.result));
      setFileInfo({
        name: file.name,
        size: formatFileSize(file.size),
        sizeInBytes: file.size,
        lastModified: new Date(file.lastModified).toLocaleString(),
      });
      setQuery("");
    };
    reader.readAsArrayBuffer(file);
  };

  // Chrome ignores choosing the file that the input already holds, even if the
  // file has changed since.
  const resetFileInput = () => {
    fileInput.current.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
      resetFileInput();
    }
  };

  const handleUpload = (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleCopy = async () => {
    const text = formatHexDump(hexData);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be unavailable (e.g. insecure context); ignore.
    }
  };

  const handleDownload = () => {
    const text = formatHexDump(hexData);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileInfo?.name ?? "hexdump"}.hex.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setHexData([]);
    setFileInfo(null);
    setQuery("");
    resetFileInput();
  };

  const hasData = hexData.length > 0;

  return (
    <div
      className={darkMode ? "app dark" : "app"}
      dir={getDirection(lang)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="toolbar">
        <label className="lang-select">
          🌐{" "}
          <select
            aria-label={t("language")}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-pressed={darkMode}
        >
          {darkMode ? `🌞 ${t("lightMode")}` : `🌙 ${t("darkMode")}`}
        </button>
      </div>

      <h1>📂 {t("appTitle")}</h1>

      <input
        ref={fileInput}
        type="file"
        aria-label={t("file")}
        onClick={resetFileInput}
        onChange={handleUpload}
      />

      <div>{t("uploadPrompt")}</div>

      {fileInfo && (
        <div className="file-info">
          <p>
            <strong>{t("file")}:</strong> <bdi>{fileInfo.name}</bdi> <br />
            <strong>{t("size")}:</strong> {fileInfo.size} <br />
            <strong>{t("size")} (B):</strong> {fileInfo.sizeInBytes} <br />
            <strong>{t("size")} (KB):</strong>{" "}
            {(fileInfo.sizeInBytes / 1024).toFixed(3)} <br />
            <strong>{t("size")} (MB):</strong>{" "}
            {(fileInfo.sizeInBytes / 1024 / 1024).toFixed(3)} <br />
            <strong>{t("lastModified")}:</strong> {fileInfo.lastModified}
          </p>
        </div>
      )}

      {hasData && (
        <div className="actions">
          <input
            type="search"
            className="search"
            placeholder={t("search")}
            aria-label={t("search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={handleCopy}>
            📋 {copied ? t("copied") : t("copy")}
          </button>
          <button type="button" onClick={handleDownload}>
            💾 {t("download")}
          </button>
          <button type="button" onClick={handleClear}>
            🗑️ {t("clear")}
          </button>
        </div>
      )}

      {/* Right-to-left text order would rearrange the bytes in each row. */}
      {hasData && (
        <div className="hex-viewer" dir="ltr">
          {filteredData.length === 0 ? (
            <p className="no-matches" dir="auto">
              {t("noMatches")}
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>{t("offset")}</th>
                  <th>Hex</th>
                  <th>ASCII</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row) => (
                  <tr key={row.offset}>
                    <td className="offset">{row.offset}</td>
                    <td className="hex">{row.hex}</td>
                    <td className="ascii">{row.ascii}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <footer>
        <div className="footer">
          <p>
            {t("madeWith")}{" "}
            <a
              href="https://github.com/doctorlai"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
            >
              @justyy
            </a>
            <br />
            {t("openSource")}{" "}
            <a
              href="https://github.com/doctorlai/hex-viewer"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <br />
            {t("foundUseful")}{" "}
            <a
              href="https://buymeacoffee.com/y0btg5r"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("buyCoffee")}
            </a>
            <br />
            <a
              href={`${siteUrl.pathname}docs/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("tutorial")}
            </a>{" "}
            |{" "}
            <a
              href="https://github.com/DoctorLai/hex-viewer/blob/main/PRIVACY.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("privacyPolicy")}
            </a>
            <br />
            <small className="app-version">Version: {appDate}</small>
          </p>
        </div>
      </footer>
    </div>
  );
}
