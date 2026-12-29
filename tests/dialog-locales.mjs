import { readFileSync } from "node:fs";
import ts from "typescript";
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM, VirtualConsole } from "jsdom";
import { UI_LOCALES } from "../src/ui-locales.ts";
import { dialogText, hasDialogTranslation } from "../src/dialog-locales.ts";
import { categories } from "../src/template-library.ts";
import { industries } from "../src/japan.ts";

const extras = UI_LOCALES.filter(({code}) => !["en", "ja"].includes(code));
test("all gallery, export and personal-library chrome has seven additional locale entries", () => {
  const pairs = Object.values(industries).concat(categories, [
    ["Fields only (no outer frame)", "入力欄だけ（外枠なし・おすすめ）"],
    ["Keep the full form design", "フォーム全体のデザインを維持"],
    ["Use site typography", "サイトの文字設定に合わせる"],
    ["Isolate styles with Shadow DOM", "ページのCSSの影響を抑える（Shadow DOM）"],
    ["Display in an iframe", "別のページとして表示（iframe）"],
    ["Include from PHP", "PHPから読み込む（include）"],
  ]);
  for (const file of ["gallery.ts", "export-panel.ts", "template-library.ts"]) {
    const source = ts.createSourceFile(file, readFileSync("src/" + file, "utf8"), ts.ScriptTarget.Latest, true);
    function inspect(n) {
      if (ts.isCallExpression(n) && n.expression.getText(source) === "t" && n.arguments.length === 2 && n.arguments.every(x => ts.isStringLiteral(x))) {
        const raw = n.arguments.map(x => x.text);
        pairs.push(file === "gallery.ts" ? raw : raw.reverse());
      }
      ts.forEachChild(n, inspect);
    }
    inspect(source);
  }
  for (const [en, jp] of pairs) {
    assert.equal(dialogText("en", en, jp), en);
    assert.equal(dialogText("ja", en, jp), jp);
    for (const {code} of extras) {
      const localized = dialogText(code, en, jp);
      assert.ok(hasDialogTranslation(code, en), code + ": missing " + en);
      assert.ok(localized.trim());
    }
  }
});
const html = readFileSync("dist/index.html", "utf8");
for (const {code} of UI_LOCALES) {
  test(`gallery, personal templates and export open in ${code}`, () => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", e => errors.push(e.message));
    const w = new JSDOM(html, {
      url: "https://editor.invalid/?ui=" + code,
      runScripts: "dangerously",
      virtualConsole: vc,
      beforeParse(w) {
        Object.assign(w, {TextEncoder, TextDecoder, structuredClone, Blob});
        Object.defineProperty(w.crypto, "subtle", {value: crypto.subtle});
        w.URL.createObjectURL = () => "blob:local";
        w.URL.revokeObjectURL = () => {};
        w.HTMLCanvasElement.prototype.getContext = () => ({});
        w.HTMLAnchorElement.prototype.click = () => {};
        w.HTMLElement.prototype.scrollIntoView = () => {};
        w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
        w.HTMLDialogElement.prototype.close = function () { this.open = false; };
      },
    }).window;
    try {
      const d = w.document;
      const q = s => {
        const el = d.querySelector(s);
        assert.ok(el, s + " missing: " + errors);
        return el;
      };
      const tr = (en,jp) => dialogText(code,en,jp);
      const click = s => q(s).click();
      const initialTitle = q("#mount .pf-title").textContent;
      click('[data-act="templates"]');
      assert.equal(q("#catalog-title").textContent, tr("Templates", "テンプレート"));
      assert.equal(q("#language").getAttribute("aria-label"), tr("Form language","フォーム言語"));
      assert.equal(q("#industry option").textContent,tr("All industries","すべての業種"));
      click("#add-template");
      assert.equal(q("#add-title").textContent,tr("Add to My templates","マイテンプレートに追加"));
      click("#save-template");
      assert.equal(q("#my-templates").getAttribute("aria-pressed"),"true");
      click(".template-card > button");
      assert.equal(q("#apply-template").textContent,tr("Replace form","フォームを置き換え"));
      assert.equal(q("#sample-form .pf-title").textContent,initialTitle);
      click("#theme-only");
      assert.equal(q("#apply-template").textContent,tr("Apply design","デザインだけ反映"));
      click(".sample-tools [data-act=close]");
      assert.equal(q("#mount .pf-title").textContent,initialTitle);
      click('[data-act="export"]');
      assert.equal(q("#download").textContent.trim(),tr("Download ZIP","設置用ZIPを保存"));
      assert.equal(q("#mode option").textContent,tr("Fields only (no outer frame)","入力欄だけ（外枠なし・おすすめ）"));
      const pack = q("#package"); pack.value = "api"; pack.dispatchEvent(new w.Event("change",{bubbles:true}));
      q("#url").value = "http://invalid.example";
      click("#download");
      assert.equal(q("#zip-error").textContent,tr("Enter an HTTPS URL without login details or a fragment.","回答を受け取る https:// から始まるURLを入力してください。ログイン情報や # は使えません。"));
      assert.equal(q("#zip-error").hidden,false);
      assert.deepEqual(errors,[]);
    } finally { w.close(); }
  });
}
