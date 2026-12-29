import { parse, type Project } from "./model.ts";
import { FORM_LOCALES } from "./runtime-locales.ts";
import { styles } from "./style.ts";
import { esc, render } from "./render.ts";
// @ts-expect-error Vendored browser-only ESM
import { zipSync } from "../vendor/zip/browser.js";
declare const ASSETS: Record<string, string>, HILLS: string;
const bytes = (s: string) => new TextEncoder().encode(s);
export function save(data: Uint8Array, name: string) {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(new Blob([new Uint8Array(data)]));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function snippet(path: string, mode: string, api: boolean) {
  if (
    path.startsWith("//") ||
    (!/^(?:https:\/\/[A-Za-z0-9.:-]+\/|\/?|\.\.?\/)[a-zA-Z0-9_./-]*\/$/.test(
      path,
    ) &&
      path !== "/")
  )
    throw Error("Invalid folder");
  if (mode === "php") {
    if (api || path.includes(":") || path.startsWith("/"))
      throw Error("Use relative PHP path");
    return "<?php include __DIR__ . '/" + path + "embed.php'; ?>";
  }
  if (mode === "iframe")
    return (
      '<iframe title="Contact" src="' +
      path +
      'index.html" style="width:100%;height:860px;border:0"></iframe>'
    );
  return '<script src="' + path + 'form.js" data-mode="' + mode + '"></script>';
}
export async function buildZip(
  project: Project,
  api: string | null,
  mode: string,
  setupLang: Project["lang"] = project.lang,
) {
  const p = parse(JSON.stringify(project));
  const guideLocale = FORM_LOCALES.includes(setupLang) ? setupLang : p.lang;
  const localizedGuide = (html: string) => html.replace('<html lang="ja">', '<html lang="ja" data-default-ui="' + guideLocale + '">');
  if (
    api !== null &&
    (!/^https:\/\//.test(api) ||
      new URL(api).username ||
      new URL(api).password ||
      new URL(api).hash)
  )
    throw Error("Use a public HTTPS URL without credentials");
  const key = "pf" + crypto.randomUUID().replaceAll("-", "").slice(0, 16);
  const files: Record<string, Uint8Array> = {};
  const put = (file: string, s: string) => (files[file] = bytes(s));
  // Share a single file for repeated artwork across CSS, HTML and script mounts.
  const media = new Map<string, string>();
  function asset(image: string, name: string) {
    if (!image) return "";
    const prior = media.get(image);
    if (prior) return prior;
    const url = image === "hills" ? HILLS : image;
    const file =
      image === "hills"
        ? "hills.jpg"
        : name + "." + url.slice(11, url.indexOf(";"));
    files[file] = Uint8Array.from(atob(url.split(",")[1]), (c) =>
      c.charCodeAt(0),
    );
    media.set(image, file);
    return file;
  }
  const cover = asset(p.theme.image, "cover");
  const publicProject = {
    ...p,
    theme: { ...p.theme, image: "", logo: asset(p.theme.logo, "logo") },
    fields: p.fields.map(({ image, ...f }) =>
      f.type === "image" ? { ...f, image: asset(image || "hills", f.id) } : f,
    ),
    mail: "",
    reply: "",
    replyDesign: { title: "", body: "", bg: "#ffffff", color: "#000000" },
    subject: "",
    start: "",
    end: "",
    limit: 0,
  };
  const html = document.createElement("div");
  render(html, publicProject, key, true, "", false, "hills.jpg");
  html.setAttribute("data-portable", key);
  html.setAttribute("inert", "");
  const embed =
    '<link rel="stylesheet" href="form.css">' +
    html.outerHTML +
    snippet("./", "namespace", false);
  put(
    "index.html",
    `<!doctype html><html lang="${p.lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title)}</title><style>body{margin:0;padding:clamp(12px,4vw,48px);background:#f3f5fa}</style><body>${embed}<noscript>JavaScript required.</noscript></body></html>`,
  );
  const css = styles(
    p.theme.image === "hills"
      ? p
      : { ...p, theme: { ...p.theme, image: cover } },
    key,
    "hills.jpg",
    mode === "inherit",
  );
  put("form.css", css);
  put(
    "form.js",
    "(()=>{const CONFIG=" +
      JSON.stringify({ project: publicProject, scope: key, api, mode }) +
      ";" +
      ASSETS.runtime +
      "})();",
  );
  put("LICENSE.txt", ASSETS.license);
  put("install.html", localizedGuide(ASSETS[api ? "api-guide.html" : "install.html"]));
  let secret = "";
  if (!api) {
    secret = crypto.randomUUID().replaceAll("-", "");
    const digest = Array.from(
      new Uint8Array(await crypto.subtle.digest("SHA-256", bytes(secret))),
      (b) => b.toString(16).padStart(2, "0"),
    ).join("");
    put(
      "definition.php",
      "<?php\nreturn json_decode(base64_decode('" +
        btoa(
          Array.from(
            bytes(
              JSON.stringify({
                ...p,
                theme: undefined,
                fields: p.fields.map(({ image, ...f }) => f),
                setupLang: guideLocale,
                digest,
                key,
              }),
            ),
            (b) => String.fromCharCode(b),
          ).join(""),
        ) +
        "'), true);",
    );
    for (const [k, v] of Object.entries(ASSETS))
      if (
        k.endsWith(".php") ||
        k === "mail-guide.html" ||
        k.startsWith("mail/")
      )
        put(k, k === "mail-guide.html" ? localizedGuide(v) : v);
  }
  return { bytes: zipSync(files, { level: 6 }) as Uint8Array, secret };
}
