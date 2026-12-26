// functions.js

// localStorage throws when the browser blocks site data or storage is full. The
// app works without saved preferences, so carry on instead of crashing.
export function loadPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not remembered for the next visit.
  }
}

export function parseHexData(arrayBuffer) {
  const buffer = new Uint8Array(arrayBuffer);
  const rows = [];

  for (let i = 0; i < buffer.length; i += 16) {
    const slice = buffer.slice(i, i + 16);
    const hexPart = Array.from(slice)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(" ");
    const asciiPart = Array.from(slice)
      .map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : "."))
      .join("");
    rows.push({
      offset: i.toString(16).padStart(8, "0"),
      hex: hexPart,
      ascii: asciiPart,
    });
  }
  return rows;
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Render parsed rows as a classic, copy/paste-friendly hex dump:
//   00000000  48 65 6c 6c 6f                                    |Hello|
export function formatHexDump(rows) {
  return rows
    .map((row) => `${row.offset}  ${row.hex.padEnd(47, " ")}  |${row.ascii}|`)
    .join("\n");
}

// True if `needle` occurs in `hex` (two digits per byte, no spaces) starting
// on a byte boundary.
function includesAtByteBoundary(hex, needle) {
  for (let i = hex.indexOf(needle); i !== -1; i = hex.indexOf(needle, i + 1)) {
    if (i % 2 === 0) return true;
  }
  return false;
}

// Filter rows by a free-text query. Hex is matched on byte boundaries, ignoring
// spaces/case (so "48656c" matches "48 65 6c", but "56" does not match "05 6c"),
// while ASCII and offset are matched as typed.
export function filterRows(rows, query) {
  const raw = (query || "").trim().toLowerCase();
  if (!raw) return rows;
  const hexQuery = raw.replace(/\s+/g, "");
  return rows.filter((row) => {
    const hexNormalized = row.hex.replace(/\s+/g, "").toLowerCase();
    return (
      includesAtByteBoundary(hexNormalized, hexQuery) ||
      row.ascii.toLowerCase().includes(raw) ||
      row.offset.toLowerCase().includes(raw)
    );
  });
}
