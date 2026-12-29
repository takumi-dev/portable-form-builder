// Build disposable hosting fixtures through the actual offline editor.
// No upload, delivery or account credentials are involved in this step.
import { JSDOM } from "jsdom";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes, createHash } from "node:crypto";
import assert from "node:assert/strict";
import { unzipSync, strFromU8 } from "../vendor/zip/browser.js";

process.umask(0o077);
const run = randomBytes(6).toString("hex");
const folder = ".tmp/acceptance/" + run;
mkdirSync(folder, { recursive: true });
for (const method of ["local", "smtp"]) {
  const id = "PF-" + method + "-" + run;
  const project = JSON.parse(
    readFileSync("docs/template-example.json", "utf8"),
  );
  const field = (id, type, label) => ({
    id,
    type,
    label,
    hint: "",
    desktop: { width: 12 },
    required: true,
  });
  Object.assign(project, {
    name: id,
    title: "メール配送試験",
    button: "試験送信",
    intro: "検証担当者専用です。実際の申込や個人情報を入力しないでください。",
    fields: [
      field("faddress", "email", "指定の試験用メールアドレス"),
      {
        ...field("fcheck", "radio", "試験項目"),
        options: ["日本語の表示", "受信の確認"],
      },
    ],
    draft: false,
    confirm: true,
    limit: 1,
    subject: "【配送試験】" + id,
    mail: "管理者通知 " + id + "\n日本語の確認 ① ￥1,234\n{{answers}}",
    reply: "自動返信 " + id + "\n日本語の確認 ① ￥1,234",
  });
  Object.assign(project.success, {
    title: "試験受付完了",
    body: "受信箱と迷惑メールフォルダを確認してください。",
  });
  project.replyDesign.title = "メール配送試験";
  let capture;
  const { window: w } = new JSDOM(readFileSync("dist/index.html", "utf8"), {
    url: "https://editor.invalid/",
    runScripts: "dangerously",
    beforeParse(win) {
      Object.assign(win, { TextEncoder, TextDecoder, structuredClone, Blob });
      Object.defineProperty(win.crypto, "subtle", { value: crypto.subtle });
      win.localStorage.setItem("portable-v1", JSON.stringify(project));
      win.localStorage.setItem("pf-ui", "ja");
      win.HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
      };
      win.HTMLAnchorElement.prototype.click = () => {};
      win.URL.createObjectURL = (blob) => {
        capture = blob;
        return "blob:test";
      };
    },
  });
  try {
    const q = (s) => w.document.querySelector(s);
    q('[data-act="export"]').click();
    q('[data-act="zip"]').click();
    for (let i = 0; !capture && i < 200; i++)
      await new Promise((resolve) => setTimeout(resolve, 25));
    assert.ok(capture, "Editor ZIP export failed");
    const zip = Buffer.from(await capture.arrayBuffer());
    const files = unzipSync(zip);
    const key = q("#setup input").value;
    assert.ok(/^[0-9a-f]{32}$/.test(key));
    assert.ok(
      Object.values(files).every((value) => !Buffer.from(value).includes(key)),
    );
    const data = strFromU8(files["definition.php"]).match(
      /base64_decode\('([^']+)'\)/,
    )[1];
    const definition = JSON.parse(Buffer.from(data, "base64").toString());
    assert.equal(definition.subject, project.subject);
    assert.equal(definition.limit, 1);
    assert.ok(
      definition.digest === createHash("sha256").update(key).digest("hex"),
    );
    assert.ok(
      files["mail/PHPMailer.php"] && files["setup.php"] && files["submit.php"],
    );
    writeFileSync(folder + "/" + method + ".zip", zip, { flag: "wx" });
    writeFileSync(folder + "/" + method + ".key", key, { flag: "wx" });
    console.log(method, id, "ZIP and separate key checked");
  } finally {
    w.close();
  }
}
console.log(
  "Keep this private. Only extract the ZIP for each isolated installation:",
  folder,
);
