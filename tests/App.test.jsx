import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, test, it, expect, vi, beforeEach, afterEach } from "vitest";
import template from "../index.html?raw";
import App from "../src/App";
import { formatHexDump, parseHexData } from "../src/functions";
import { getInitialLanguage } from "../src/i18n";

// "Hello" -> 48 65 6c 6c 6f
const HELLO_BYTES = new Uint8Array([72, 101, 108, 108, 111]);

function makeFile(bytes = HELLO_BYTES, name = "hello.bin") {
  return new File([bytes], name, { lastModified: 0 });
}

async function uploadFile(file = makeFile()) {
  const input = screen.getByLabelText("File");
  fireEvent.change(input, { target: { files: [file] } });
  // The FileReader resolves asynchronously.
  await screen.findByText("48 65 6c 6c 6f");
}

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, "", "/hex-viewer/");
  document.head.innerHTML = new DOMParser().parseFromString(
    template,
    "text/html",
  ).head.innerHTML;
});

test("renders Hex Viewer UI", () => {
  render(<App />);
  const linkElement = screen.getByText(/Simple Hex Viewer/i);
  expect(linkElement).to.exist;
});

test("renders the date-based version in the footer", () => {
  render(<App />);
  expect(screen.getByText("Version: 2026-12-26")).toBeInTheDocument();
});

describe("file loading", () => {
  it("renders hex, ascii and file info after upload", async () => {
    render(<App />);
    await uploadFile();

    expect(screen.getByText("48 65 6c 6c 6f")).toBeInTheDocument();
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(screen.getByText(/hello\.bin/)).toBeInTheDocument();
  });

  it("loads a file dropped onto the app", async () => {
    const { container } = render(<App />);
    const app = container.querySelector(".app");

    fireEvent.drop(app, { dataTransfer: { files: [makeFile()] } });
    expect(await screen.findByText("48 65 6c 6c 6f")).toBeInTheDocument();
  });
});

describe("dark mode", () => {
  it("toggles theme and persists the choice", () => {
    const { container } = render(<App />);
    const app = container.querySelector(".app");
    expect(app).not.toHaveClass("dark");

    fireEvent.click(screen.getByRole("button", { name: /Dark Mode/ }));

    expect(app).toHaveClass("dark");
    expect(localStorage.getItem("darkMode")).toBe("true");
  });
});

describe("language selection", () => {
  it("switches the UI language and persists it", () => {
    render(<App />);
    expect(document.documentElement.lang).toBe("en");
    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "es" },
    });

    expect(screen.getByText(/Visor Hexadecimal Simple/)).toBeInTheDocument();
    expect(localStorage.getItem("language")).toBe("es");
    expect(document.documentElement.lang).toBe("es");
  });

  it("updates the URL and metadata without clearing an open file or search", async () => {
    history.replaceState(null, "", "/hex-viewer/?ref=demo#viewer");
    render(<App />);
    await uploadFile();
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Hello" },
    });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh" } });

    expect(location.href).toBe(
      `${location.origin}/hex-viewer/zh/?ref=demo#viewer`,
    );
    expect(document.title).toBe("简易十六进制查看器");
    expect(
      document.querySelector('meta[name="description"]').content,
    ).toContain("本地文件");
    expect(document.querySelector('meta[name="keywords"]').content).toContain(
      "十六进制查看器",
    );
    expect(document.querySelector('link[rel="canonical"]').href).toBe(
      "https://doctorlai.github.io/hex-viewer/zh/",
    );
    expect(screen.getByRole("searchbox")).toHaveValue("Hello");
    expect(screen.getByText("48 65 6c 6c 6f")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("combobox"), { target: { value: "en" } });
    expect(location.pathname).toBe("/hex-viewer/");
  });

  it("keeps bytes and file names in order in right-to-left languages", async () => {
    const { container } = render(<App />);
    await uploadFile();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "ar" } });

    expect(container.querySelector(".app").dir).toBe("rtl");
    expect(screen.getByRole("table").closest("[dir]").dir).toBe("ltr");
    expect(screen.getByText("hello.bin").tagName).toBe("BDI");
  });
});

describe("blocked browser storage", () => {
  beforeEach(() => {
    for (const method of ["getItem", "setItem"]) {
      vi.spyOn(Storage.prototype, method).mockImplementation(() => {
        throw new DOMException("Access is denied", "SecurityError");
      });
    }
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("still opens files", async () => {
    render(<App initialLanguage={getInitialLanguage()} />);
    await uploadFile();
  });
});

describe("search / filter", () => {
  it("filters rows and shows a no-matches message", async () => {
    render(<App />);
    await uploadFile();

    const search = screen.getByRole("searchbox");

    fireEvent.change(search, { target: { value: "Hello" } });
    expect(screen.getByText("48 65 6c 6c 6f")).toBeInTheDocument();

    fireEvent.change(search, { target: { value: "zzzz" } });
    expect(screen.getByText("No matches")).toBeInTheDocument();
    expect(screen.queryByText("48 65 6c 6c 6f")).not.toBeInTheDocument();
  });
});

describe("copy", () => {
  let writeText;

  beforeEach(() => {
    writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("copies the hex dump to the clipboard", async () => {
    render(<App />);
    await uploadFile();

    fireEvent.click(screen.getByRole("button", { name: /Copy Hex Dump/ }));

    const expected = formatHexDump(parseHexData(HELLO_BYTES.buffer));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(expected));
    expect(
      await screen.findByRole("button", { name: /Copied!/ }),
    ).toBeInTheDocument();
  });

  it("does not throw when the clipboard API is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    render(<App />);
    await uploadFile();

    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: /Copy Hex Dump/ })),
    ).not.toThrow();
  });
});

describe("download", () => {
  it("creates a downloadable blob of the hex dump", async () => {
    const createObjectURL = vi.fn(() => "blob:mock");
    const revokeObjectURL = vi.fn();
    URL.createObjectURL = createObjectURL;
    URL.revokeObjectURL = revokeObjectURL;
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    render(<App />);
    await uploadFile();

    fireEvent.click(screen.getByRole("button", { name: /Download/ }));

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:mock");

    clickSpy.mockRestore();
  });
});

describe("clear", () => {
  it("removes the loaded file and hex table", async () => {
    render(<App />);
    await uploadFile();
    expect(screen.getByText(/hello\.bin/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Clear/ }));

    expect(screen.queryByText(/hello\.bin/)).not.toBeInTheDocument();
    expect(screen.queryByText("48 65 6c 6c 6f")).not.toBeInTheDocument();
  });
});

describe("opening the same file again", () => {
  // Chrome does not report a change while the input still holds that file.
  it.each([
    ["choosing a file", (input) => fireEvent.click(input)],
    [
      "dropping a file",
      (input) =>
        fireEvent.drop(input, { dataTransfer: { files: [makeFile()] } }),
    ],
    [
      "clearing",
      () => fireEvent.click(screen.getByRole("button", { name: /Clear/ })),
    ],
  ])("resets the file input when %s", async (_, action) => {
    render(<App />);
    await uploadFile();
    const input = screen.getByLabelText("File");
    // jsdom does not set this for the simulated upload.
    Object.defineProperty(input, "value", {
      value: "C:\\fakepath\\hello.bin",
      writable: true,
    });

    action(input);

    expect(input.value).toBe("");
  });
});
