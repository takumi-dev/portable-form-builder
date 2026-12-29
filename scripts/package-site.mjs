import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { zipSync } from "../vendor/zip/browser.js";
import { createHash } from "node:crypto";

// The editor and guides are public. Never stage an entire test workspace.
const files = [
  "index.html",
  "collection.html",
  "gallery.html",
  "install.html",
  "mail-guide.html",
  "setup-preview.html",
  "template-agent.md",
  ...["ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"].map(code => `template-agent-${code}.md`),
  "template-example.json",
  "THIRD-PARTY.txt",
  "LICENSE",
];
const dir = ".tmp/public-site";
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const entries = {};
for (const name of files) {
  const data = readFileSync(name === "LICENSE" ? name : "dist/" + name);
  if (!data.length) throw Error("Empty file: " + name);
  writeFileSync(dir + "/" + name, data);
  entries[name] = new Uint8Array(data);
}
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const file = "portable-form-builder-" + version + ".zip";
const zip = zipSync(entries, { level: 6, mtime: new Date(2026, 0, 1) });
const hash = createHash("sha256").update(zip).digest("hex");
writeFileSync(".tmp/" + file, zip);
writeFileSync(".tmp/" + file + ".sha256", hash + "  " + file + "\n");
// Stable browser-download URL, independent of the local versioned artifact.
const download = "portable-form-builder.zip";
writeFileSync(dir + "/" + download, zip);
writeFileSync(dir + "/" + download + ".sha256", hash + "  " + download + "\n");
console.log(file, hash);
