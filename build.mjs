import { build } from "esbuild";
import {
  readFileSync as read,
  writeFileSync as write,
  readdirSync as ls,
  mkdirSync,
} from "node:fs";
import photos from "./src/photo-data.mjs";
import schema from "./src/schema.mjs";
if (
  JSON.stringify(schema) !== JSON.stringify(JSON.parse(read("src/schema.json")))
)
  throw Error("Update schema.json");
const bundle = async (name, define = {}) =>
  (
    await build({
      entryPoints: ["src/" + name + ".ts"],
      bundle: true,
      write: false,
      format: "iife",
      target: "es2022",
      minify: true,
      plugins: [
        {
          name: "embed-photo-catalog",
          setup(builder) {
            builder.onLoad({ filter: /[/\\]photo-data[.]mjs$/ }, () => ({
              loader: "json",
              contents: JSON.stringify(photos),
            }));
          },
        },
      ],
      define,
    })
  ).outputFiles[0].text;
const assets = {
  runtime: await bundle("embed"),
  license: read("LICENSE", "utf8"),
};
assets.example = read("docs/template-example.json", "utf8");
const briefLanguages = [
  ["en", "Example", "JSON Schema"], ["ja", "見本", "JSONスキーマ"],
  ["zh-Hans", "示例", "JSON Schema"], ["zh-Hant", "範例", "JSON Schema"],
  ["ko", "예시", "JSON 스키마"], ["es", "Ejemplo", "Esquema JSON"],
  ["fr", "Exemple", "Schéma JSON"], ["de", "Beispiel", "JSON-Schema"],
  ["pt-BR", "Exemplo", "Esquema JSON"],
];
const briefFile = (code) => code === "en" ? "template-agent.md" : `template-agent-${code}.md`;
for (const [code, exampleTitle, schemaTitle] of briefLanguages) {
  const source = code === "en" ? "docs/TEMPLATE-AGENT.md" : `docs/TEMPLATE-AGENT.${code}.md`;
  let body = read(source, "utf8");
  for (const [other] of briefLanguages) {
    const target = other === "en" ? "TEMPLATE-AGENT.md" : `TEMPLATE-AGENT.${other}.md`;
    body = body.replaceAll(`(${target})`, `(${briefFile(other)})`);
  }
  assets[`brief-${code}`] = body + "\n## " + exampleTitle + "\n\n~~~json\n" + assets.example +
    "~~~\n\n## " + schemaTitle + "\n\n~~~json\n" + JSON.stringify(schema) + "\n~~~\n";
}
for (const file of ls("php")) assets[file] = read("php/" + file, "utf8");
const setup = read("src/setup.html", "utf8").replace("/* SETUP_SCRIPT */", () =>
  read("src/setup.js", "utf8").replace("/* SETUP_LOCALES */ {}", () => JSON.stringify(JSON.parse(read("src/setup-locales.json", "utf8")))),
);
assets["setup.php"] = assets["setup.php"].replace(
  "<!-- SETUP_VIEW -->",
  () => setup,
);
for (const name of ["mail-guide.html", "install.html", "api-guide.html"]) {
  assets[name] = read("src/" + name, "utf8")
    .replace(
      '<link rel="stylesheet" href="guide.css">',
      () => "<style>" + read("src/guide.css", "utf8") + "</style>",
    )
    .replace(
      '<script src="guide.js"></script>',
      () => "<script>" + read("src/guide.js", "utf8") + "</script>",
    );
}
for (const file of ls("vendor/mail"))
  assets["mail/" + file] = read("vendor/mail/" + file, "utf8");
const js =
  "(()=>{const ASSETS=" +
  JSON.stringify(assets) +
  ",HILLS=" +
  JSON.stringify(
    "data:image/jpeg;base64," + read("src/hills.jpg").toString("base64"),
  ) +
  ";" +
  (await bundle("editor")) +
  "})();";
mkdirSync("dist", { recursive: true });
for (const [code] of briefLanguages) write("dist/" + briefFile(code), assets[`brief-${code}`]);
write("dist/template-example.json", assets.example);
write(
  "dist/setup-preview.html",
  setup
    .replace("__LANG__", "ja")
    .replace("__CSRF__", "")
    .replace("__NONCE__", "")
    .replace(
      "<head>",
      `<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; form-action 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">`,
    ),
);
write("dist/mail-guide.html", assets["mail-guide.html"]);
write("dist/install.html", assets["install.html"]);
write(
  "dist/index.html",
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portable Form · Form Builder</title><style>' +
    read("src/editor.css") +
    "</style><body><script>" +
    js.replace(/<\/script/gi, "<\\/script") +
    "</script></body></html>",
);
write(
  "dist/THIRD-PARTY.txt",
  [
    "vendor/zip/LICENSE",
    "vendor/mail/LICENSE",
    "node_modules/ajv/LICENSE",
    "node_modules/fast-deep-equal/LICENSE",
    "node_modules/json-schema-traverse/LICENSE",
    "node_modules/fast-uri/LICENSE",
    "node_modules/require-from-string/license",
  ]
    .map((f) => f + "\n" + read(f, "utf8"))
    .join("\n"),
);
const lookbook = await bundle("lookbook");
write(
  "dist/collection.html",
  read("src/collection.html", "utf8").replace("/* COLLECTION */", () =>
    lookbook.replace(/<\/script/gi, "<\\/script"),
  ),
);
// A read-only tour uses the real build in sandboxed frames with synthetic defaults.
const galleryData = {
  editor: read("dist/index.html", "utf8").replace(
    "<html ",
    "<html data-portable-tour ",
  ),
  setup: read("dist/setup-preview.html", "utf8"),
  help: read("dist/mail-guide.html", "utf8"),
  install: assets["install.html"],
};
write(
  "dist/gallery.html",
  read("src/gallery.html", "utf8").replace("__GALLERY_DATA__", () =>
    JSON.stringify(galleryData).replaceAll("<", "\\u003c"),
  ),
);
