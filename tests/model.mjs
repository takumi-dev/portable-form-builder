import test from "node:test";
import assert from "node:assert/strict";
import { parse, projectJSON, field, types } from "../src/model.ts";
import { template, templates } from "../src/templates.ts";
import { visible, calculate, esc } from "../src/render.ts";
import { styles } from "../src/style.ts";
import { snippet } from "../src/export.ts";
for (const p of templates)
  test("Round trip · " + p.name, () => {
    assert.deepEqual(parse(JSON.stringify(p)), p);
    const css = styles(p, "pfTest", "hills.jpg");
    assert.match(css, /\.pfTest \.pf-item/);
    // Valid binary image payloads can incidentally contain the substring "NaN".
    assert.doesNotMatch(
      css.replace(/data:image\/webp;base64,[A-Za-z0-9+/]+=*/g, ""),
      /undefined|NaN|@import/,
    );
  });
const cases = [
  ["invalid composition", (p) => (p.theme.presentation = "url()")],
  ["off-canvas photo", (p) => (p.theme.coverX = 101)],
  ["negative crop", (p) => (p.theme.coverY = -1)],
  ["overline limit", (p) => (p.eyebrow = "X".repeat(81))],
  ["off-list font", (p) => (p.theme.titleFont = "url(example)")],
  ["label weight", (p) => (p.fields[0].mobile = { labelWeight: 999 })],
  ["button text color", (p) => (p.theme.buttonText = "red;}")],
  ["button placement", (p) => (p.theme.buttonAlign = "fixed")],
  ["label inset", (p) => (p.fields[0].desktop.inset = -1)],
  ["gradient angle", (p) => (p.theme.gradientAngle = 361)],
  ["version", (p) => (p.version = 2)],
  ["untrusted markup", (p) => (p.html = "<script>")],
  ["unknown event attribute", (p) => (p.fields[0].attrs = "onclick=x")],
  ["reserved attribute", (p) => (p.fields[0].attrs = "data-key=f.__proto__.x")],
  ["multiline attribute", (p) => (p.fields[0].attrs = "title=X\nonfocus=test")],
  [
    "CSS URL",
    (p) => (p.theme.css = "background-color:url(https://example.org)"),
  ],
  ["style escape", (p) => (p.theme.css = "</style>")],
  ["arbitrary class", (p) => (p.fields[0].id = "f bad")],
  [
    "invalid image padding",
    (p) => (p.theme.image = "data:image/jpeg;base64,YQ==="),
  ],
  [
    "mislabeled logo",
    (p) => (p.theme.logo = "data:image/png;base64," + btoa("<svg/>")),
  ],
  [
    "truncated WebP field",
    (p) =>
      (p.fields[0].image =
        "data:image/webp;base64," + btoa("RIFF0000WEBPVP8 ")),
  ],
  [
    "multiline select option",
    (p) => {
      p.fields[0] = { ...field("select"), options: ["A\rB"] };
    },
  ],
  ["SVG image", (p) => (p.theme.image = "data:image/svg+xml;base64,a")],
  ["range", (p) => (p.fields[0].desktop.width = 13)],
  [
    "cross field",
    (p) =>
      (p.fields[0].conditions = [{ op: "=", id: p.fields[2].id, value: "" }]),
  ],
  ["reuse", (p) => p.fields.push(p.fields[0])],
  ["empty", (p) => (p.fields = [])],
  [
    "invalid dates",
    (p) => {
      p.start = "2026-04-03T12:00";
      p.end = "2026-04-01T12:00";
    },
  ],
  ["missing choices", (p) => p.fields.push({ ...field("radio"), options: [] })],
  ["empty step", (p) => p.fields.push(field("step"))],
  ["bad language", (p) => (p.lang = "abc")],
  ["limit", (p) => (p.limit = -1)],
  [
    "extreme count",
    (p) => (p.fields = Array.from({ length: 301 }, () => field("text"))),
  ],
  [
    "invalid custom property",
    (p) => (p.theme.css = "--pf-focus: red } body {"),
  ],
];
for (const [name, edit] of cases)
  test("Reject " + name, () => {
    const p = template();
    edit(p);
    assert.throws(() => parse(JSON.stringify(p)));
  });
test("CSS and title declarations", () => {
  const p = template();
  p.theme.css = "--pf-gap: 28px; line-height: 1.4;";
  p.fields[0].attrs = "title=Name\nautocomplete=given-name";
  parse(JSON.stringify(p));
  assert.equal(esc('<>"&'), "&lt;&gt;&quot;&amp;");
});
test("all / any / absent / Unicode", () => {
  const f = {
    conditions: [
      { op: ">", id: "fa", value: "10" },
      { op: "contains", id: "fb", value: "回" },
    ],
  };
  assert.ok(visible(f, { fa: "11", fb: "初回" }));
  assert.ok(!visible(f, { fa: "10", fb: "初回" }));
  assert.ok(!visible(f, { fa: "11" }));
  assert.ok(visible({ ...f, match: "any" }, { fa: "11" }));
  assert.ok(!visible({ ...f, match: "any" }, { fa: "", fb: "" }));
});
test("integer arithmetic bounds", () => {
  assert.equal(calculate({ factor: 80 }, "12"), "960");
  assert.equal(calculate({ factor: 0, add: -7 }, "0"), "-7");
  for (const input of ["", undefined, "NaN", "1.2", "9007199254740992"])
    assert.equal(calculate({}, input), "");
});
test("snippets", () => {
  assert.match(snippet("../forms/", "php", false), /__DIR__/);
  assert.match(snippet("/forms/", "shadow", false), /data-mode="shadow"/);
  assert.match(snippet("/forms/", "fields", false), /data-mode="fields"/);
  assert.match(snippet("https://example.org/x/", "iframe", false), /iframe/);
  assert.throws(() => snippet('foo"/', "namespace", false));
  assert.throws(() => snippet("./", "php", true));
});
test("300 fields", () => {
  const p = template();
  p.fields = Array.from({ length: 300 }, () => field("text"));
  const start = performance.now();
  const s = parse(JSON.stringify(p));
  styles(s, "perf", "");
  console.log("Model + CSS ms", performance.now() - start);
  assert.equal(s.fields.length, 300);
});

test("Japanese catalog groups have distinct field sets and visual treatments", async () => {
  const { japanese } = await import("../src/japan.ts");
  const industries = new Set(japanese.map((r) => r.industry));
  assert.ok(industries.size >= 16);
  assert.equal(new Set(templates.map((p) => p.name)).size, templates.length);
  for (const industry of industries) {
    const recipes = japanese.filter((r) => r.industry === industry);
    assert.ok(recipes.length >= 4);
    assert.ok(new Set(recipes.map((r) => r.skin)).size >= 3);
    assert.equal(
      new Set(
        recipes.map((r) =>
          r
            .fields()
            .map((f) => f.label)
            .join("|"),
        ),
      ).size,
      recipes.length,
    );
  }
});

test("80 unique WebP covers stay within budget and match their catalog entry", async () => {
  const { default: catalog } = await import("../src/photography.json", {
    with: { type: "json" },
  });
  const covers = templates.filter((p) => p.theme.image.startsWith("data:"));
  assert.equal(covers.length, 80);
  assert.equal(new Set(covers.map((p) => p.theme.image)).size, covers.length);
  assert.equal(covers.filter((p) => p.lang === "ja").length, 66);
  assert.equal(new Set(covers.map((p) => p.theme.presentation)).size, 7);
  for (const p of covers) {
    const bytes = Buffer.from(p.theme.image.split(",")[1], "base64");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert.ok(bytes.length < 160000, p.name);
    assert.equal(p.theme.presentation, catalog[p.name][1]);
    assert.ok(bytes.indexOf("EXIF") < 0 && bytes.indexOf("XMP ") < 0);
  }
});
test("built-in photo themes have legible base color pairs", () => {
  function luminance(color) {
    return color
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  }
  for (const p of templates.filter((p) => p.theme.image.startsWith("data:"))) {
    const t = p.theme;
    for (const [fg, bg] of [
      [t.ink, t.bg],
      [t.ink, t.field],
      [t.buttonText ?? "#ffffff", t.accent],
      [t.buttonText ?? "#ffffff", t.hover],
    ]) {
      const pair = [luminance(fg), luminance(bg)];
      assert.ok(
        (Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05) >= 4.5,
        p.name,
      );
    }
  }
});

test("the JSON saved near the size limit can be imported again", () => {
  const p = template();
  const body = "案".repeat(129);
  p.fields = Array.from({ length: 300 }, () => ({
    ...field("select"),
    options: Array.from({ length: 50 }, (_, i) => body + String(i)),
  }));
  const compact = JSON.stringify(p);
  assert.ok(Buffer.byteLength(compact) <= 6000000);
  assert.ok(Buffer.byteLength(JSON.stringify(p, null, 2)) > 6000000);
  assert.equal(projectJSON(p).length, compact.length);
  assert.equal(parse(projectJSON(p)).fields.length, 300);
  p.fields.forEach((f) => (f.options = f.options.map((v) => v + "作品候補")));
  assert.throws(() => parse(JSON.stringify(p)), /6 MB/);
});


test("all nine BCP 47 form locales survive canonical model and preserve user text", async () => {
  const { FORM_LOCALES } = await import("../src/runtime-locales.ts");
  const expected = ["en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"];
  assert.deepEqual([...FORM_LOCALES], expected);
  for (const lang of expected) {
    const p = template();
    p.lang = lang;
    p.title = "Custom title 日本語";
    p.fields[0].label = "임의 입력 / custom label";
    const copy = parse(projectJSON(p));
    assert.equal(copy.lang, lang);
    assert.equal(copy.title, p.title);
    assert.equal(copy.fields[0].label, p.fields[0].label);
    assert.equal(copy.review.title, p.review.title);
    assert.equal(copy.subject, p.subject);
  }
});
