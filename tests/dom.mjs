import { JSDOM, VirtualConsole } from "jsdom";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  rmSync,
  readdirSync,
} from "node:fs";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "../vendor/zip/browser.js";
import { japanese } from "../src/japan.ts";
import { templates, template, originalCount } from "../src/templates.ts";
import { types, field } from "../src/model.ts";
import { render } from "../src/render.ts";
import { relative, join } from "node:path";
import { execFileSync } from "node:child_process";
import test from "node:test";
import axe from "axe-core";
mkdirSync(".tmp", { recursive: true });
const errors = [],
  downloads = [];
function windowFor(html, url = "https://editor.invalid/") {
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  return new JSDOM(html, {
    url,
    runScripts: "dangerously",
    virtualConsole: vc,
    beforeParse(w) {
      Object.assign(w, { TextEncoder, TextDecoder, structuredClone, Blob });
      Object.defineProperty(w.crypto, "subtle", { value: crypto.subtle });
      w.URL.createObjectURL = (blob) => {
        downloads.push(blob);
        return "blob:test";
      };
      w.URL.revokeObjectURL = () => {};
      // jsdom has no drawing surface. Signature pixel and pointer tests require a real browser.
      w.HTMLCanvasElement.prototype.getContext = () => ({});
      w.HTMLAnchorElement.prototype.click = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
      };
      w.HTMLDialogElement.prototype.close = function () {
        this.open = false;
      };
    },
  }).window;
}
const w = windowFor(readFileSync("dist/index.html", "utf8")),
  d = w.document;
const q = (s) => {
  const el = d.querySelector(s);
  assert.ok(el, s + " missing " + errors);
  return el;
};
const click = (a) => q('[data-act="' + a + '"]').click();
const set = (s, v) => {
  const el = q(s);
  el.value = v;
  el.dispatchEvent(new w.Event("change", { bubbles: true }));
};
function use(i) {
  click("menu");
  q("dialog [data-act=templates]").click();
  assert.equal(d.querySelectorAll(".thumb").length, 12);
  if (!d.querySelector('[data-sample="' + i + '"]'))
    inputEvent("#find-template", templates[i].name);
  q('[data-sample="' + i + '"]').click();
  q("#apply-template").click();
}
const submit = () =>
  q("#mount form").dispatchEvent(new w.Event("submit", { cancelable: true }));
test("editor add, multi-select, duplicate, delete and undo", () => {
  assert.equal(d.querySelectorAll(".pf-item").length, 4);
  click("add:email");
  q(".pf-item").dispatchEvent(
    new w.MouseEvent("click", { bubbles: true, shiftKey: true }),
  );
  click("duplicate");
  assert.equal(d.querySelectorAll(".pf-item").length, 7);
  click("delete");
  assert.equal(d.querySelectorAll(".pf-item").length, 5);
  click("undo");
  assert.equal(d.querySelectorAll(".pf-item").length, 7);
  click("redo");
  assert.equal(d.querySelectorAll(".pf-item").length, 5);
});
test("custom styles and breakpoints", () => {
  click("variant:Underlined");
  click("mobile");
  q(".pf-item").click();
  set('[data-key="f.mobile.size"]', "21");
  assert.match(q("#formstyle").textContent, /font-size:21px/);
  click("desktop");
});
test("gallery keeps sample controls outside the template buttons across pages", () => {
  click("menu");
  q("dialog [data-act=templates]").click();
  const seen = new Set();
  do {
    const buttons = d.querySelectorAll(".template-card > button");
    assert.ok(buttons.length > 0 && buttons.length <= 12);
    buttons.forEach((button) => {
      const i = Number(button.dataset.sample);
      assert.ok(!seen.has(i));
      seen.add(i);
      assert.equal(
        button.textContent,
        japanese[i - originalCount]?.en ?? templates[i].name,
      );
      assert.equal(button.childElementCount, 0);
      assert.ok(button.previousElementSibling.matches(".thumb[inert]"));
      assert.ok(button.previousElementSibling.querySelector(".pf-card"));
    });
    if (q("#next-page").disabled) break;
    q("#next-page").click();
  } while (seen.size <= templates.length);
  assert.equal(seen.size, templates.length);
  q("dialog [data-act=close]").click();
});
const saved = () => JSON.parse(w.localStorage.getItem("portable-v1"));
test("header locale is directly selectable, persisted and separate from form language", () => {
  const original = w.localStorage.getItem("portable-v1");
  const projectTitle = q("#mount .pf-title").textContent;
  const options = [...q("#ui-language").options];
  assert.deepEqual(options.map((option) => option.value), [
    "en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR",
  ]);
  assert.ok(options.every((option) => option.lang === option.value));
  for (const [locale, label] of [
    ["ja", "テンプレート"],
    ["zh-Hans", "模板"],
    ["zh-Hant", "範本"],
    ["ko", "템플릿"],
    ["es", "Plantillas"],
    ["fr", "Modèles"],
    ["de", "Vorlagen"],
    ["pt-BR", "Modelos"],
    ["en", "Templates"],
  ]) {
    set("#ui-language", locale);
    assert.equal(d.documentElement.lang, locale);
    assert.equal(w.localStorage.getItem("pf-ui"), locale);
    assert.equal(d.activeElement.id, "ui-language");
    assert.equal(q("#left [data-act=templates]").textContent, label);
    assert.equal(q("#mount .pf-title").textContent, projectTitle);
    assert.equal(w.localStorage.getItem("portable-v1"), original);
  }
  click("Settings");
  assert.deepEqual([...q('[data-key="p.lang"]').options].map((option) => option.value), options.map((o) => o.value));
  assert.equal(q('[data-key="p.lang"]').value, JSON.parse(original).lang);
  click("Design");
});
test("validated UI language deep links preserve current form and update only the locale query on switching", () => {
  const html = readFileSync("dist/index.html", "utf8");
  const linked = windowFor(html, "https://editor.invalid/?ui=zh-Hans&foo=bar#top");
  try {
    const doc = linked.document;
    assert.equal(doc.documentElement.lang, "zh-Hans");
    assert.equal(doc.querySelector("#mount .pf-title").textContent, templates[0].title);
    assert.equal(linked.localStorage.getItem("portable-v1"), null);
    const select = doc.querySelector("#ui-language");
    select.value = "ko";
    select.dispatchEvent(new linked.Event("change", { bubbles: true }));
    assert.equal(doc.documentElement.lang, "ko");
    assert.equal(linked.localStorage.getItem("pf-ui"), "ko");
    assert.equal(linked.localStorage.getItem("portable-v1"), null);
    assert.equal(linked.location.search, "?ui=ko&foo=bar");
    assert.equal(linked.location.hash, "#top");
    assert.equal(doc.querySelector("#mount .pf-title").textContent, templates[0].title);
  } finally { linked.close(); }
  const invalid = windowFor(html, "https://editor.invalid/?ui=not-a-locale");
  try {
    assert.equal(invalid.document.documentElement.lang, "en");
    assert.equal(invalid.document.querySelector("#ui-language").value, "en");
  } finally { invalid.close(); }
});

const inputEvent = (selector, value) => {
  const el = q(selector);
  el.value = value;
  el.dispatchEvent(new w.Event("input", { bubbles: true }));
};
test("filter templates in both languages and restore focus without editing", () => {
  const before = saved();
  click("templates");
  set("#language", "ja");
  set("#industry", "beauty");
  assert.equal(d.querySelectorAll(".thumb").length, 4);
  set("#industry", "");
  set("#language", "en");
  q('[data-group="2"]').click();
  assert.equal(q("#result-count").textContent, "4 / " + templates.length);
  inputEvent("#find-template", "ホテル");
  assert.equal(q("#result-count").textContent, "1 / " + templates.length);
  inputEvent("#find-template", " ＨＯＴＥＬ  ");
  q('[data-sample="4"]').click();
  assert.equal(q("#sample-form .pf-title").textContent, "Stay with us");
  q("#phone-view").click();
  assert.equal(q("#sample-form").style.maxWidth, "375px");
  q("#return-list").click();
  assert.equal(d.activeElement.dataset.sample, "4");
  assert.equal(q("#result-count").textContent, "1 / " + templates.length);
  inputEvent("#find-template", "zz-no-such-match");
  assert.equal(q("#no-results").hidden, false);
  q("#clear-search").click();
  assert.equal(
    q("#result-count").textContent,
    templates.length + " / " + templates.length,
  );
  click("close");
  assert.deepEqual(saved(), before);
});
test("try a theme on current fields with no changes until Apply and one undo step", () => {
  use(11);
  const before = saved();
  click("templates");
  inputEvent("#find-template", templates[14].name);
  q('[data-sample="14"]').click();
  q("#theme-only").click();
  assert.equal(q("#sample-form .pf-title").textContent, before.title);
  assert.match(q("#sample-css").textContent, /#171626/);
  inputEvent("#sample-form input[type=number]", "9");
  assert.equal(q("#sample-form input[readonly]").value, "720");
  assert.deepEqual(saved(), before);
  q("#apply-template").click();
  assert.deepEqual(saved(), { ...before, theme: templates[14].theme });
  click("undo");
  assert.deepEqual(saved(), before);
  click("redo");
  assert.equal(saved().theme.bg, "#171626");
  click("undo");
});
test("copy style without spans and batch change widths without overwriting labels", () => {
  use(0);
  q("#mount .pf-item").click();
  set('[data-key="f.desktop.font"]', "Georgia");
  set('[data-key="f.desktop.labelWeight"]', "700");
  set('[data-key="f.desktop.inset"]', "14");
  click("copyStyle");
  q("#mount .pf-item:nth-child(3)").click();
  click("pasteStyle");
  assert.deepEqual(saved().fields[2].desktop, {
    font: "Georgia",
    width: 12,
    labelWeight: 700,
    inset: 14,
  });
  q("#mount .pf-item").dispatchEvent(
    new w.MouseEvent("click", { bubbles: true, shiftKey: true }),
  );
  assert.equal(d.querySelector('[data-key="f.label"]'), null);
  click("span:4");
  assert.deepEqual(
    saved().fields.map((x) => x.desktop.width),
    [4, 6, 4, 12],
  );
  assert.deepEqual(
    saved().fields.map((x) => x.label),
    templates[0].fields.map((x) => x.label),
  );
  click("resetStyle");
  assert.deepEqual(saved().fields[0].desktop, { width: 4 });
  click("mobile");
  click("span:6");
  assert.deepEqual(saved().fields[2].mobile, { width: 6 });
  assert.equal(saved().fields[2].desktop.width, 4);
  click("desktop");
});
test("draft CSS changes live, commits once and rejects malformed color values", () => {
  use(0);
  const before = saved();
  const hex = '[data-key="t.titleColor"] + .hex';
  inputEvent(hex, "abc123");
  assert.match(q("#formstyle").textContent, /color:#abc123/);
  assert.deepEqual(saved(), before);
  set(hex, "abc123");
  assert.equal(saved().theme.titleColor, "#abc123");
  set(hex, "#zzz");
  assert.equal(q(hex).value, "#ABC123");
  assert.equal(saved().theme.titleColor, "#abc123");
  click("undo");
  assert.deepEqual(saved(), before);
});
test("duplicated groups bind calculations and conditions to copied inputs", () => {
  use(11);
  const list = [...d.querySelectorAll("#mount .pf-item")];
  list[0].click();
  for (let i = 2; i <= 4; i++)
    q("#mount .pf-item:nth-child(" + i + ")").dispatchEvent(
      new w.MouseEvent("click", { bubbles: true, shiftKey: true }),
    );
  click("duplicate");
  const copy = saved().fields.slice(4, 8);
  assert.equal(copy[1].source, copy[0].id);
  assert.equal(copy[3].conditions[0].id, copy[2].id);
  click("undo");
  assert.equal(saved().fields.length, 5);
});
test("field search survives editing, layer titles update and keyboard moves respect order", () => {
  use(0);
  inputEvent("#search", "phone");
  click("add:tel");
  assert.equal(q("#search").value, "phone");
  assert.ok(q('[data-act="add:text"]').hidden);
  inputEvent("#search", "");
  click("Layers");
  set('[data-key="f.label"]', "Desk");
  assert.equal(q(".layer.chosen span").textContent, "Desk");
  d.body.dispatchEvent(
    new w.KeyboardEvent("keydown", {
      key: "ArrowUp",
      altKey: true,
      bubbles: true,
    }),
  );
  assert.equal(saved().fields[3].label, "Desk");
  click("Fields");
});
test("heading and button clicks reveal the correct design controls; draft text is inert", () => {
  use(0);
  q("#mount .pf-title").click();
  assert.ok(q('[data-key="p.title"]').closest("details").open);
  inputEvent('[data-key="p.title"]', "<em>Demo</em>");
  assert.equal(q("#mount .pf-title").textContent, "<em>Demo</em>");
  assert.equal(q("#mount .pf-title").childElementCount, 0);
  q("#mount .pf-btn").click();
  assert.ok(q('[data-key="p.button"]').closest("details").open);
  inputEvent('[data-key="p.button"]', "Confirm");
  assert.equal(q("#mount .pf-btn").firstChild.textContent, "Confirm ");
});
test("drop markers and insertion order reflect the upper or lower half of the target", () => {
  use(0);
  for (const after of [false, true]) {
    const node = q("#mount .pf-item");
    node.getBoundingClientRect = () => ({ top: 100, height: 60 });
    const e = { target: node, preventDefault() {}, clientY: after ? 150 : 110 };
    d.ondragstart({
      target: q('[data-act="add:tel"]'),
      dataTransfer: { setData() {} },
    });
    d.ondragover(e);
    assert.ok(node.classList.contains(after ? "drop-after" : "drop"));
    d.ondrop(e);
    assert.equal(saved().fields[after ? 1 : 0].type, "tel");
    click("undo");
  }
});
test("template preview supports navigation without storing a draft or transmitting input", () => {
  use(0);
  const before = saved();
  click("templates");
  inputEvent("#find-template", templates[15].name);
  q('[data-sample="15"]').click();
  inputEvent("#sample-form .pf-item input[type=text]", "Example");
  q("#sample-form .pf-btn").click();
  assert.equal(q("#sample-form progress").value, 2);
  q("#theme-only").click();
  q("#whole").click();
  assert.equal(q("#sample-form progress").value, 1);
  assert.deepEqual(saved(), before);
  assert.equal(w.sessionStorage.length, 0);
  q("#return-list").click();
  click("close");
});
test("new typography, label styles and button geometry survive a real ZIP export", async () => {
  use(0);
  set('[data-key="t.titleFont"]', "Georgia");
  set('[data-key="t.titleWeight"]', "500");
  set('[data-key="t.buttonRadius"]', "45");
  set('[data-key="t.buttonAlign"]', "right");
  set('[data-key="t.buttonHeight"]', "56");
  set('[data-key="t.gradientAngle"]', "65");
  q('[data-key="t.gradient"]').click();
  q("#mount .pf-item").click();
  set('[data-key="f.desktop.labelSize"]', "18");
  const files = await zip(true);
  const css = strFromU8(files["form.css"]);
  for (const token of [
    "font-family:Georgia,serif;font-weight:500",
    "border-radius:45px",
    "justify-content:flex-end",
    "min-height:56px",
    "linear-gradient(65deg",
    "--pf-label-size:18px",
  ])
    assert.ok(css.includes(token), token);
});
test("template gallery, conditional field and total", () => {
  use(11);
  click("preview");
  const x = q("input[type=number]");
  x.value = "12";
  x.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.equal(q("input[readonly]").value, "960");
  assert.ok(q("textarea").parentElement.hidden);
  const s = q(".pf-grid select");
  s.value = "Other";
  s.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.ok(!q("textarea").parentElement.hidden);
  click("preview");
});
test("steps, validation and no live preview delivery", () => {
  use(15);
  click("preview");
  submit();
  assert.equal(q("progress").value, 1);
  q(".pf-item input").value = "Sample";
  submit();
  assert.equal(q("progress").value, 2);
  q("input[type=email]").value = "qa@example.org";
  d.querySelectorAll(".pf-item input[type=text]").forEach(
    (x) => (x.value = "Demo"),
  );
  submit();
  assert.equal(q("progress").value, 3);
  q(".pf-add").click();
  assert.equal(d.querySelectorAll("#mount .pf-repeat").length, 2);
  submit();
  assert.match(q(".pf-status").textContent, /Nothing was sent/);
  click("preview");
});
test("all input types and hostile text are inert", () => {
  const p = template();
  p.fields = Object.keys(types).map((t) =>
    field(t, "<img src=x onerror=alert(1)>"),
  );
  const root = d.createElement("div");
  render(root, p, "all", true);
  assert.equal(
    root.querySelectorAll(".pf-item").length,
    Object.keys(types).length,
  );
  assert.equal(root.querySelectorAll("[onerror]").length, 0);
});
test("review, previous and completion", () => {
  const p = template();
  p.confirm = true;
  const root = d.createElement("div");
  render(root, p, "review");
  root.querySelectorAll("input").forEach((x) => {
    if (x.name !== "website_check") x.value = "sample@example.org";
  });
  const send = () =>
    root
      .querySelector("form")
      .dispatchEvent(new w.Event("submit", { cancelable: true }));
  send();
  assert.match(root.querySelector(".pf-panel").textContent, /Review/);
  root.querySelector(".pf-back").click();
  assert.ok(!root.querySelector(".pf-grid").hidden);
  send();
  send();
  assert.match(root.querySelector(".pf-panel").textContent, /Thank you/);
});
test("300 fields render", () => {
  const p = template();
  p.fields = Array.from({ length: 300 }, () => field("email"));
  const el = d.createElement("div"),
    start = performance.now();
  render(el, p, "big");
  console.log("300 fields, jsdom ms", performance.now() - start);
  assert.equal(el.querySelectorAll(".pf-item").length, 300);
});
async function zip(api = false) {
  click("export");
  if (api) {
    set("#package", "api");
    set("#url", "https://example.org/submit");
  }
  const n = downloads.length;
  click("zip");
  for (let i = 0; i < 100 && n === downloads.length; i++)
    await new Promise((r) => setTimeout(r, 20));
  assert.equal(
    downloads.length,
    n + 1,
    d.querySelector("#toast")?.textContent || "no zip",
  );
  const data = new Uint8Array(await downloads.at(-1).arrayBuffer());
  const file = ".tmp/" + (api ? "api" : "php") + ".zip";
  writeFileSync(file, data);
  execFileSync("unzip", ["-t", file]);
  const target = file.slice(0, -4);
  // An earlier export must not mask an asset missing from the current ZIP.
  rmSync(target, { recursive: true, force: true });
  execFileSync("unzip", ["-oq", file, "-d", target]);
  const files = unzipSync(data);
  assert.equal(
    strFromU8(files["LICENSE.txt"]),
    readFileSync("LICENSE", "utf8"),
  );
  assert.match(strFromU8(files["LICENSE.txt"]), /^MIT License/);
  if (!api)
    assert.equal(
      strFromU8(files["mail/LICENSE"]),
      readFileSync("vendor/mail/LICENSE", "utf8"),
    );
  const extracted = readdirSync(target, {
    recursive: true,
    withFileTypes: true,
  })
    .filter((f) => f.isFile())
    .map((f) =>
      relative(target, join(f.parentPath, f.name)).replaceAll("\\", "/"),
    );
  assert.deepEqual(extracted.sort(), Object.keys(files).sort());
  for (const [, url] of strFromU8(files["form.css"]).matchAll(
    /url\("([^"]+)"\)/g,
  )) {
    if (!url.startsWith("data:"))
      assert.ok(Object.hasOwn(files, url), url.slice(0, 60));
  }
  if (!api) {
    const key = q("#setup input").value;
    assert.equal(key.length, 32);
    assert.ok(
      Object.values(files).every((bytes) => !Buffer.from(bytes).includes(key)),
    );
    writeFileSync(".tmp/setup-key", key, { mode: 0o600 });
  }
  click("close");
  return files;
}
test("exported ZIP follows the selected form locale rather than the editor locale", async () => {
  const original = saved();
  set("#ui-language", "fr");
  click("Settings");
  set('[data-key="p.lang"]', "ko");
  assert.equal(d.documentElement.lang, "fr");
  assert.equal(saved().lang, "ko");
  const files = await zip(true);
  const zipWindow = new JSDOM(strFromU8(files["index.html"])).window;
  try {
    const doc = zipWindow.document;
    assert.equal(doc.documentElement.lang, "ko");
    assert.equal(doc.querySelector(".pf-title").textContent, original.title);
    assert.equal(doc.querySelector(".pf-back").textContent, "뒤로");
    assert.match(strFromU8(files["form.js"]), /"lang":"ko"/);
    assert.ok(original.fields.every((field, i) => saved().fields[i].label === field.label));
  } finally {
    zipWindow.close();
    set('[data-key="p.lang"]', original.lang);
    click("Design");
    set("#ui-language", "en");
  }
});
test("Portable Form shows the installation path first and keeps embed settings optional", async () => {
  assert.equal(q(".brand span").textContent, "Portable Form");
  set("#ui-language", "ja");
  click("export");
  assert.ok(!q("#embed-options").open);
  assert.equal(q("#steps").children.length, 3);
  assert.equal(q(".install-link").getAttribute("href"), "install.html?ui=ja");
  assert.ok(q("#endpoint").hidden);
  set("#mode", "php");
  set("#package", "api");
  assert.equal(q("#mode").value, "namespace");
  assert.equal(q("#endpoint").hidden, false);
  assert.equal(q(".install-link").getAttribute("href"), "install.html?ui=ja#api");
  const n = downloads.length;
  set("#url", "http://example.org/test");
  click("zip");
  assert.equal(downloads.length, n);
  assert.equal(q("#zip-error").hidden, false);
  set("#package", "php");
  set("#path", "bad path");
  click("zip");
  assert.equal(q("#embed-options").open, true);
  assert.equal(q("#copy-code").disabled, true);
  assert.equal(downloads.length, n);
  click("close");
  set("#ui-language", "en");
});
test("repeated clicks produce one archive and re-download preserves the exact ZIP and key", async () => {
  const n = downloads.length;
  click("export");
  click("zip");
  click("zip");
  for (let i = 0; i < 200 && downloads.length === n; i++)
    await new Promise((r) => setTimeout(r, 25));
  assert.equal(downloads.length, n + 1);
  const key = q("#setup-key");
  assert.equal(key.type, "password");
  assert.equal(key.value.length, 32);
  q("#reveal").click();
  assert.equal(key.type, "text");
  q("#again").click();
  assert.equal(downloads.length, n + 2);
  assert.ok(
    Buffer.from(await downloads[n].arrayBuffer()).equals(
      Buffer.from(await downloads[n + 1].arrayBuffer()),
    ),
  );
  assert.ok(!w.localStorage.getItem("portable-v1").includes(key.value));
  click("close");
});
test("all templates hydrate after export including step navigation", async () => {
  const retain = process.env.PORTABLE_KEEP_TEMPLATE_FIXTURES === "1";
  if (retain) rmSync(".tmp/templates-static", { recursive: true, force: true });
  for (let i = 0; i < templates.length; i++) {
    use(i);
    click("preview");
    const previewCss = q("#formstyle")
      .textContent.replaceAll(".editing", ".FORM")
      .replace(/data:image\/jpeg;base64,[A-Za-z0-9+/]+=*/g, "hills.jpg")
      .replace(/data:image\/webp;base64,[A-Za-z0-9+/]+=*/g, "cover.webp");
    click("preview");
    const files = await zip(true);
    if (retain) {
      const folder = join(".tmp/templates-static", String(i));
      mkdirSync(folder, { recursive: true });
      for (const [name, content] of Object.entries(files)) {
        assert.match(name, /^[a-zA-Z0-9_.-]+$/);
        assert.notEqual(name, "..");
        assert.notEqual(name, ".");
        writeFileSync(join(folder, name), content);
      }
    }
    const external = windowFor(
      strFromU8(files["index.html"]),
      "https://host.invalid/sub/",
    );
    const doc = external.document;
    const s = doc.querySelector("script");
    Object.defineProperty(doc, "currentScript", { value: s });
    external.eval(strFromU8(files["form.js"]));
    const scope = doc.querySelector("[data-portable]").dataset.portable;
    assert.equal(
      strFromU8(files["form.css"]).replaceAll("." + scope, ".FORM"),
      previewCss,
      "Preview / ZIP CSS: " + templates[i].name,
    );
    const p = templates[i];
    if (p.theme.image.startsWith("data:")) {
      assert.deepEqual(
        Object.keys(files).filter((f) => f.startsWith("cover.")),
        ["cover.webp"],
      );
      assert.equal(
        Buffer.from(files["cover.webp"]).toString("base64"),
        p.theme.image.split(",")[1],
      );
      assert.ok(strFromU8(files["form.css"]).includes('url("cover.webp")'));
      for (const file of ["index.html", "form.css", "form.js"])
        assert.ok(!strFromU8(files[file]).includes("data:image/webp"));
      assert.equal(doc.querySelectorAll(".pf-cover").length, 1);
      assert.equal(doc.querySelector(".pf-eyebrow").textContent, p.eyebrow);
    }
    assert.equal(doc.querySelectorAll(".pf-item").length, p.fields.length);
    assert.equal(doc.querySelector(".pf-title").textContent, p.title);
    if (i === 15) {
      assert.equal(doc.querySelector("progress").max, 3);
      doc.querySelector(".pf-item input").value = "Example";
      doc
        .querySelector("form")
        .dispatchEvent(new external.Event("submit", { cancelable: true }));
      assert.equal(doc.querySelector("progress").value, 2);
    }
    external.close();
  }
});
test("photo positioning, editable captions, removal and undo survive a PHP export", async () => {
  use(20);
  const label = "<em>Salon</em>";
  set('[data-key="p.eyebrow"]', label);
  assert.equal(q("#mount .pf-eyebrow").textContent, label);
  assert.equal(q("#mount .pf-eyebrow").childElementCount, 0);
  set('[data-key="t.presentation"]', "spotlight");
  set('[data-key="t.coverX"]', "25");
  set('[data-key="t.coverY"]', "67");
  assert.match(q("#formstyle").textContent, /25% 67%\/cover/);
  click("clear:t.image");
  assert.equal(saved().theme.image, "");
  click("undo");
  assert.ok(saved().theme.image.startsWith("data:image/webp;"));
  const files = await zip();
  assert.equal(
    Buffer.from(files["cover.webp"]).toString("base64"),
    templates[20].theme.image.split(",")[1],
  );
  assert.ok(
    strFromU8(files["form.css"]).includes('url("cover.webp") 25% 67%/cover'),
  );
  assert.ok(!files["hills.jpg"]);
});
test("choose a photo by keyword with or without its layout, then undo", () => {
  use(20);
  const original = saved();
  click("photos");
  assert.equal(d.querySelectorAll(".photo-grid button").length, 80);
  inputEvent("#search-photos", "ＲＹＯＫＡＮ");
  assert.equal(q("#photo-status").textContent, "1 / 80");
  q(".photo-grid button:not([hidden])").click();
  assert.equal(saved().theme.image, templates[32].theme.image);
  assert.equal(saved().theme.presentation, "side");
  assert.equal(saved().theme.accent, original.theme.accent);
  assert.deepEqual(saved().fields, original.fields);
  click("undo");
  assert.deepEqual(saved(), original);
  click("photos");
  inputEvent("#search-photos", "温泉旅館");
  q("#fit-photo").click();
  q(".photo-grid button:not([hidden])").click();
  assert.equal(saved().theme.presentation, "spotlight");
  assert.equal(saved().theme.image, templates[32].theme.image);
  click("undo");
  assert.deepEqual(saved(), original);
});
test("shared artwork ships once and resolves against the script folder in Shadow DOM", async () => {
  const p = template(32);
  p.theme.logo = p.theme.image;
  const extra = templates[33].theme.image;
  p.fields.push(
    { ...field("image"), image: extra },
    { ...field("image"), image: extra },
  );
  const input = q("#import");
  Object.defineProperty(input, "files", {
    configurable: true,
    value: [{ size: 1000, text: async () => JSON.stringify(p) }],
  });
  input.dispatchEvent(new w.Event("change", { bubbles: true }));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(saved().fields.length, p.fields.length);
  const files = await zip(true);
  const second = p.fields.at(-2).id + ".webp";
  assert.deepEqual(
    Object.keys(files)
      .filter((x) => x.endsWith(".webp"))
      .sort(),
    ["cover.webp", second],
  );
  assert.equal(
    Buffer.from(files[second]).toString("base64"),
    extra.split(",")[1],
  );
  for (const name of ["form.js", "index.html", "form.css"])
    assert.ok(!strFromU8(files[name]).includes("data:image/webp"));
  const view = windowFor(
    "<body><script src='/forms/sub/form.js' data-mode='shadow'></script>",
    "https://host.invalid/article/",
  );
  const script = view.document.querySelector("script");
  Object.defineProperty(view.document, "currentScript", { value: script });
  view.eval(strFromU8(files["form.js"]));
  const root = script.previousSibling.shadowRoot;
  assert.equal(
    root.querySelector(".pf-logo").src,
    "https://host.invalid/forms/sub/cover.webp",
  );
  for (const img of root.querySelectorAll(".pf-image"))
    assert.equal(img.src, "https://host.invalid/forms/sub/" + second);
  view.close();
});
test("real PHP ZIP + independent extraction", async () => {
  use(0);
  const files = await zip();
  for (const name of [
    "install.html",
    "mail/PHPMailer.php",
    "mail/LICENSE",
    "definition.php",
    "embed.php",
    "common.php",
    "validate.php",
    "submit.php",
    "setup.php",
    "form.js",
    "index.html",
    "hills.jpg",
    "form.css",
  ])
    assert.ok(files[name], name);
  assert.match(strFromU8(files["form.css"]), /hills.jpg/);
});
test("static ZIP + standalone mount twice + shadow", async () => {
  const files = await zip(true);
  assert.ok(!Object.keys(files).some((x) => x.endsWith(".php")));
  assert.match(strFromU8(files["install.html"]), /外部API版/);
  assert.doesNotMatch(
    // The offline guide uses a shared localized script; only API instructions may be present in its markup.
    strFromU8(files["install.html"]).replace(/<script[\s\S]*?<\/script>/gi, ""),
    /setup\.php|mail-guide\.html/,
  );
  const external = windowFor(
    "<!doctype html><body></body>",
    "https://host.invalid/demo/",
  );
  const doc = external.document;
  for (const mode of ["namespace", "namespace", "shadow"]) {
    const s = doc.createElement("script");
    s.src = "./sub/form.js";
    s.dataset.mode = mode;
    doc.body.append(s);
    Object.defineProperty(doc, "currentScript", {
      value: s,
      configurable: true,
    });
    external.eval(strFromU8(files["form.js"]));
  }
  assert.equal(doc.querySelectorAll("form").length, 2);
  assert.equal(
    doc
      .querySelectorAll("script")[2]
      .previousSibling.shadowRoot.querySelectorAll("form").length,
    1,
  );
  const ids = [...doc.querySelectorAll("[id]")].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(
    doc.querySelector("link").href,
    "https://host.invalid/demo/sub/form.css",
  );
  let payload;
  external.fetch = async (url, init) => {
    payload = init.body;
    assert.equal(url, "https://example.org/submit");
    return { ok: true };
  };
  doc
    .querySelectorAll("form:first-of-type .pf-item input")
    .forEach((x) => (x.value = "demo@example.org"));
  doc
    .querySelector("form")
    .dispatchEvent(new external.Event("submit", { cancelable: true }));
  await new Promise((r) => setTimeout(r, 1));
  assert.ok(payload);
  assert.match(doc.querySelector(".pf-panel").textContent, /Thank you/);
  external.close();
});
test("standalone HTML initializes existing controls exactly once", () => {
  const html = readFileSync(".tmp/api/index.html", "utf8");
  const external = windowFor(html, "https://host.invalid/sub/");
  const doc = external.document;
  assert.equal(doc.querySelectorAll("form").length, 1);
  assert.ok(doc.querySelector("[inert]"));
  const s = doc.querySelector("script");
  Object.defineProperty(doc, "currentScript", { value: s });
  external.eval(readFileSync(".tmp/api/form.js", "utf8"));
  assert.equal(doc.querySelector("[data-portable]").inert, false);
  assert.equal(doc.querySelectorAll("form").length, 1);
  assert.equal(doc.querySelectorAll(".pf-item").length, 4);
  external.close();
});
test("postal mapping and kana input", () => {
  const p = template();
  p.fields = ["postal", "address", "kana"].map((t) => field(t));
  p.addresses = "0000000 Example District";
  const el = d.createElement("div");
  render(el, p, "postal");
  const [postal, address, kana] = el.querySelectorAll(".pf-item input");
  postal.value = "0000000";
  postal.dispatchEvent(new w.Event("input", { bubbles: true }));
  assert.equal(address.value, "Example District");
  kana.value = "カタカナ";
  assert.ok(kana.checkValidity());
  kana.value = "123";
  assert.ok(!kana.checkValidity());
});
function openAdd() {
  click("templates");
  q("#add-template").click();
  assert.ok(q(".catalog-head").hidden);
}
async function loadFile(text, size = new TextEncoder().encode(text).length) {
  const file = q("#template-file");
  Object.defineProperty(file, "files", {
    configurable: true,
    value: [{ size, text: async () => text }],
  });
  await file.onchange();
}
test("downloadable agent brief and example contain exactly the bundled public data", async () => {
  use(11);
  const original = saved();
  openAdd();
  q("#agent-brief").click();
  const brief = await downloads.pop().text();
  assert.equal(brief, readFileSync("dist/template-agent.md", "utf8"));
  q("#example-json").click();
  const example = await downloads.pop().text();
  assert.equal(example, readFileSync("docs/template-example.json", "utf8"));
  const blocks = [...brief.matchAll(/~~~json\n([\s\S]+?)\n~~~/g)];
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0][1] + "\n", example);
  assert.deepEqual(
    JSON.parse(blocks[1][1]),
    JSON.parse(readFileSync("src/schema.json", "utf8")),
  );
  assert.ok(!brief.includes(original.fields[0].id));
  await q("#copy-brief").onclick();
  assert.match(q("#brief-status").textContent, /Save the brief/);
  let copied = "";
  Object.defineProperty(w.navigator, "clipboard", {
    configurable: true,
    value: {
      writeText: async (value) => {
        copied = value;
      },
    },
  });
  await q("#copy-brief").onclick();
  assert.equal(copied, brief);
  delete w.navigator.clipboard;
  q("#cancel-add").click();
  assert.equal(d.activeElement.id, "add-template");
  click("close");
  assert.deepEqual(saved(), original);
});
test("save a snapshot, find by industry, back up, avoid duplicates and cancel deletion", async () => {
  const original = saved();
  openAdd();
  const title = "Test <b>sample</b>";
  set("#template-name", title);
  set("#template-industry", "digital");
  q("#save-template").click();
  assert.equal(q("#my-templates").getAttribute("aria-pressed"), "true");
  assert.equal(q(".template-card > button").textContent, title);
  assert.equal(q(".template-card > button").childElementCount, 0);
  assert.deepEqual(saved(), original);
  q("#add-template").click();
  set("#template-name", "Ｔest <b>sample</b> ");
  q("#save-template").click();
  assert.match(q("#library-error").textContent, /already/);
  q("#cancel-add").click();
  click("close");
  click("templates");
  q("#my-templates").click();
  set("#industry", "beauty");
  assert.equal(q("#no-results").hidden, false);
  set("#industry", "digital");
  q(".template-card > button").click();
  q("#backup").click();
  assert.deepEqual(JSON.parse(await downloads.pop().text()), {
    ...original,
    name: title,
  });
  w.confirm = () => false;
  q("#remove-template").click();
  assert.equal(q(".sample-detail").hidden, false);
  w.confirm = () => true;
  q("#remove-template").click();
  assert.equal(q("#no-results").hidden, false);
  click("close");
  assert.deepEqual(saved(), original);
});
test("import staging rejects oversized, malformed and unsafe data without replacing the editor", async () => {
  const original = saved();
  openAdd();
  q("#use-file").click();
  const example = readFileSync("docs/template-example.json", "utf8");
  for (const [text, size] of [
    [example, 6000001],
    ["{"],
    [JSON.stringify({ ...original, html: "<script>" })],
    [
      JSON.stringify({
        ...original,
        fields: [{ ...original.fields[0], attrs: "onclick=x" }],
      }),
    ],
  ]) {
    await loadFile(text, size);
    assert.ok(q("#save-template").disabled);
    assert.ok(q("#library-error").textContent);
  }
  const pending = loadFile(example);
  q("#use-project").click();
  await pending;
  assert.equal(q("#template-name").value, original.name);
  q("#use-file").click();
  await loadFile(example);
  assert.equal(q("#template-name").value, JSON.parse(example).name);
  set("#template-industry", "beauty");
  set("#template-purpose", "2");
  q("#save-template").click();
  q('[data-group="2"]').click();
  set("#language", "ja");
  set("#industry", "beauty");
  q(".template-card > button").click();
  assert.deepEqual(saved(), original);
  q("#apply-template").click();
  assert.deepEqual(saved(), JSON.parse(example));
  click("undo");
  assert.deepEqual(saved(), original);
  click("templates");
  q("#my-templates").click();
  q(".template-card > button").click();
  q("#remove-template").click();
  click("close");
});
test("editor autosave failures retain a downloadable copy and warn before exit until recovery", async () => {
  const view = windowFor(readFileSync("dist/index.html", "utf8"));
  const get = (s) => view.document.querySelector(s);
  const original = view.Storage.prototype.setItem;
  view.Storage.prototype.setItem = () => {
    throw Error("quota");
  };
  get('[data-act="add:tel"]').click();
  const close = () =>
    view.dispatchEvent(new view.Event("beforeunload", { cancelable: true }));
  assert.equal(get("#recovery").hidden, false);
  assert.equal(close(), false);
  get("#rescue-download").click();
  const restored = JSON.parse(await downloads.pop().text());
  assert.equal(restored.fields.length, 5);
  view.Storage.prototype.setItem = original;
  get("#retry-save").click();
  assert.equal(get("#recovery").hidden, true);
  assert.equal(close(), true);
  assert.deepEqual(
    JSON.parse(view.localStorage.getItem("portable-v1")),
    restored,
  );
  view.close();
});
test("a newer project in another tab cannot be overwritten by a stale editor", async () => {
  const view = windowFor(readFileSync("dist/index.html", "utf8"));
  const other = JSON.stringify(template(11));
  view.localStorage.setItem("portable-v1", other);
  view.document.querySelector('[data-act="add:tel"]').click();
  assert.equal(view.localStorage.getItem("portable-v1"), other);
  assert.equal(view.document.querySelector("#recovery").hidden, false);
  assert.ok(view.document.querySelector("#retry-save").hidden);
  view.document.querySelector("#rescue-download").click();
  const current = JSON.parse(await downloads.pop().text());
  assert.ok(current.fields.some((f) => f.type === "tel"));
  view.close();
});
test("malformed stored entries are skipped, storage errors keep the candidate available", () => {
  const original = saved();
  const key = "portable-template-v1:bad";
  w.localStorage.setItem(key, "{");
  openAdd();
  assert.match(q("#library-note").textContent, /could not/);
  const originalSet = w.Storage.prototype.setItem;
  w.Storage.prototype.setItem = () => {
    throw new Error("quota");
  };
  try {
    q("#save-template").click();
    assert.match(q("#library-error").textContent, /storage/);
    assert.equal(q("#template-name").value, original.name);
  } finally {
    w.Storage.prototype.setItem = originalSet;
    w.localStorage.removeItem(key);
  }
  q("#cancel-add").click();
  click("close");
  assert.deepEqual(saved(), original);
});

test("offline photo collection cycles through every form without storing data", () => {
  const view = windowFor(readFileSync("dist/collection.html", "utf8"));
  try {
    const el = (s) => view.document.querySelector(s);
    const jump = el("#jump");
    assert.equal(jump.options.length, 80);
    assert.equal(el("#example .pf-title").textContent, templates[20].title);
    el("#featured button:nth-child(2)").click();
    assert.equal(el("#example .pf-title").textContent, templates[32].title);
    assert.equal(
      el("#edit").getAttribute("href"),
      "index.html?template=ryokan-stay&ui=ja",
    );
    const first = el("#example input[type=date]");
    first.value = "2030-01-01";
    el("#phone").click();
    el("#lang").value = "en";
    el("#lang").dispatchEvent(new view.Event("change"));
    assert.ok(el("#preview").classList.contains("phone"));
    assert.equal(first.value, "2030-01-01");
    const seen = new Set();
    for (let i = 0; i < 80; i++) {
      assert.ok(el("#sheet").textContent.includes("data:image/webp;base64,"));
      assert.equal(
        el("#example .pf-eyebrow").textContent,
        jump.options[jump.selectedIndex].textContent,
      );
      seen.add(el("#edit").getAttribute("href"));
      el("#next").click();
    }
    assert.equal(seen.size, 80);
    assert.equal(el("#example input[type=date]").value, "");
    assert.equal(view.localStorage.length, 0);
    assert.equal(view.sessionStorage.length, 0);
  } finally {
    view.close();
  }
});
test("photo links enter a reversible preview rather than overwriting the active form", () => {
  const view = windowFor(
    readFileSync("dist/index.html", "utf8"),
    "https://editor.invalid/index.html?template=ryokan-stay",
  );
  try {
    const el = (s) => view.document.querySelector(s);
    assert.equal(el("#sample-form .pf-title").textContent, templates[32].title);
    assert.equal(el("#mount .pf-title").textContent, templates[0].title);
    el("#return-list").click();
    assert.equal(view.document.activeElement.dataset.sample, "32");
    el('[data-sample="32"]').click();
    el("#apply-template").click();
    assert.equal(el("#mount .pf-title").textContent, templates[32].title);
    el('[data-act="undo"]').click();
    assert.equal(el("#mount .pf-title").textContent, templates[0].title);
  } finally {
    view.close();
  }
});

test("axe structural checks · default preview", async () => {
  click("preview");
  w.eval(axe.source);
  const result = await w.axe.run(q("#mount"), {
    runOnly: {
      type: "rule",
      values: [
        "label",
        "button-name",
        "aria-valid-attr",
        "select-name",
        "image-alt",
        "duplicate-id",
        "aria-required-attr",
      ],
    },
  });
  assert.deepEqual(
    Array.from(result.violations, (v) => v.id),
    [],
  );
  assert.deepEqual(errors, []);
  w.close();
});
