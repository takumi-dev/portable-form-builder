import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
const server = readFileSync(".tmp/php/setup.php", "utf8");
const markup = server
  .split("<<<'PORTABLE_SETUP'\n")[1]
  .split("\nPORTABLE_SETUP;")[0];
function setup(preview = false, response = "sent", locale = "ja", query = "") {
  const html = preview
    ? readFileSync("dist/setup-preview.html", "utf8")
    : markup.replace("__CSRF__", "fixture").replace("__LANG__", locale);
  const calls = [];
  const w = new JSDOM(html, {
    url: "https://example.invalid/contact/setup.php" + query,
    runScripts: "dangerously",
    beforeParse(win) {
      win.fetch = async (url, options) => {
        calls.push({ url, body: Object.fromEntries(options.body), options });
        return {
          ok: ["sent", "locked"].includes(response),
          json: async () => ({ status: response }),
        };
      };
    },
  }).window;
  const $ = (id) => w.document.getElementById(id);
  const form = w.document.querySelector("form");
  const field = (name) => form.elements.namedItem(name);
  const set = (values) => {
    for (const [name, value] of Object.entries(values))
      field(name).value = value;
    form.dispatchEvent(new w.Event("change", { bubbles: true }));
  };
  return { w, form, field, calls, set, $ };
}
const tick = () => new Promise((r) => setTimeout(r, 0));
const fixture = {
  key: "fixture",
  to: "admin@example.org",
  from: "form@example.org",
};
test("PHP package contains the wizard and help. Static package has no setup scripts.", () => {
  assert.match(markup, /<script nonce="__NONCE__">/);
  assert.ok(!markup.includes("SETUP_SCRIPT"));
  const guide = readFileSync(".tmp/php/mail-guide.html", "utf8");
  assert.match(guide, /data-default-ui="(?:en|ja|zh-Hans|zh-Hant|ko|es|fr|de|pt-BR)"/);
  assert.equal(guide.replace(/ data-default-ui="[A-Za-z-]+"/, ""), readFileSync("dist/mail-guide.html", "utf8"));
  for (const word of [
    "SPF",
    "DKIM",
    "DMARC",
    "Reply-To",
    "v=spf1",
    "587",
    "465",
  ])
    assert.ok(guide.includes(word));
  assert.ok(!server.includes("<!-- SETUP_VIEW -->"));
});
test("preview cannot post or accept credentials", () => {
  const { w, set, $, field, calls } = setup(true);
  set({ transport: "smtp" });
  assert.equal($("smtp").hidden, false);
  assert.ok(field("password").readOnly);
  $("test").click();
  $("save").click();
  assert.equal(calls.length, 0);
  w.close();
});
test("switching between off, local and SMTP drops inactive credentials", () => {
  const { w, set, $, form } = setup();
  assert.ok($("mail").disabled);
  set({
    transport: "smtp",
    host: "smtp.example.org",
    user: "sender",
    password: "fixture",
  });
  assert.equal(new w.FormData(form).get("port"), "587");
  set({ port: "465" });
  assert.equal(new w.FormData(form).get("port"), "465");
  set({ transport: "local" });
  assert.equal($("smtp").hidden, true);
  assert.equal($("local").hidden, false);
  for (const k of ["user", "host", "port", "password"])
    assert.ok(!new w.FormData(form).has(k));
  set({ transport: "off" });
  for (const k of ["to", "from", "replyTo", "reply"])
    assert.ok(!new w.FormData(form).has(k));
  w.close();
});
test("test action sends only transport settings, preserves form values and blocks repeated clicks", async () => {
  const { w, set, $, calls, field } = setup();
  set({
    ...fixture,
    transport: "smtp",
    port: "465",
    host: "smtp.example.org",
    user: "sender",
    password: "fixture",
    secret: "ignored",
    storage: "mysql",
    dbpass: "ignored",
    webhook: "https://example.org/test",
  });
  $("test").click();
  $("test").click();
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "setup.php");
  assert.equal(calls[0].options.redirect, "error");
  assert.deepEqual(calls[0].body, {
    ...fixture,
    csrf: "fixture",
    transport: "smtp",
    port: "465",
    host: "smtp.example.org",
    user: "sender",
    password: "fixture",
    action: "test",
  });
  assert.equal(field("password").value, "fixture");
  assert.match($("testStatus").textContent, /受信箱/);
  assert.ok(!$("test").disabled);
  w.close();
});
test("local mail server test errors do not expose secrets", async () => {
  const { w, $, set, field, calls } = setup(false, "localFailed");
  set({ ...fixture, transport: "local" });
  $("test").click();
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.transport, "local");
  assert.match($("testStatus").textContent, /設置先/);
  assert.ok(!$("testStatus").textContent.includes(field("key").value));
  w.close();
});
test("mail test validates destination and SMTP fields before contacting the server", () => {
  const { w, set, $, calls } = setup();
  set({ transport: "local", ...fixture, to: "bad" });
  $("test").click();
  set({ transport: "smtp", ...fixture });
  $("test").click();
  assert.equal(calls.length, 0);
  w.close();
});
test("save requires private storage confirmation and clears inputs after success", async () => {
  const { w, set, $, field, calls } = setup(false, "locked");
  set({ ...fixture, transport: "local" });
  $("save").click();
  assert.equal(calls.length, 0);
  field("private").checked = true;
  $("save").click();
  await tick();
  assert.equal(calls[0].body.action, "save");
  assert.equal(field("key").value, "");
  assert.ok(!$("done").hidden);
  w.close();
});
test("gallery provides all eight self-contained views, without overwriting the saved project", () => {
  const gallery = new JSDOM(readFileSync("dist/gallery.html", "utf8"), {
    runScripts: "dangerously",
    url: "https://example.invalid/gallery.html",
  });
  const d = gallery.window.document,
    buttons = d.querySelectorAll("nav button");
  assert.equal(buttons.length, 8);
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].click();
    const frame = d.querySelector("iframe");
    assert.equal(frame.getAttribute("sandbox"), "allow-scripts");
    const item = new JSDOM(frame.srcdoc, {
      runScripts: "dangerously",
      url: "https://example.invalid/",
      beforeParse(w) {
        Object.assign(w, { TextEncoder, TextDecoder, structuredClone });
        w.HTMLDialogElement.prototype.showModal = function () {
          this.open = true;
        };
        w.HTMLDialogElement.prototype.close = function () {
          this.open = false;
        };
      },
    });
    const doc = item.window.document;
    if (i === 0)
      assert.equal(doc.querySelectorAll("#mount .pf-item").length, 4);
    if (i === 1) {
      assert.equal(doc.querySelectorAll(".thumb").length, 12);
      assert.ok(doc.querySelector("#add-template").hidden);
      assert.ok(doc.querySelector("#my-templates").hidden);
    }
    if (i === 2) assert.ok(doc.body.classList.contains("preview"));
    if (i === 3 || i === 4) {
      assert.ok(!doc.querySelector("#mail").hidden);
      assert.equal(doc.querySelector("#smtp").hidden, i === 3);
      assert.ok(doc.querySelector("#save").disabled);
    }
    if (i === 5) assert.match(doc.body.textContent, /SPF/);
    if (i === 6) {
      assert.equal(doc.querySelector("#download").disabled, true);
      assert.equal(doc.documentElement.lang, "ja");
      assert.equal(item.window.localStorage.length, 0);
    }
    if (i === 7) assert.equal(doc.querySelectorAll(".check input").length, 5);
    item.window.close();
  }
  gallery.window.close();
});

function openGuide(name, hash = "") {
  const html = readFileSync(".tmp/php/" + name + ".html", "utf8");
  assert.match(html, /data-default-ui="(?:en|ja|zh-Hans|zh-Hant|ko|es|fr|de|pt-BR)"/);
  assert.equal(html.replace(/ data-default-ui="[A-Za-z-]+"/, ""), readFileSync("dist/" + name + ".html", "utf8"));
  assert.doesNotMatch(html, /src="guide.js"|href="guide.css"/);
  return new JSDOM(html, {
    url: "https://example.invalid/contact/" + name + ".html" + hash,
    runScripts: "dangerously",
  }).window;
}
test("setup help adapts to delivery choice and is not included in submitted settings", () => {
  const { w, set, $, form } = setup();
  for (const [value, hint] of [
    ["local", "hostHint"],
    ["smtp", "smtpHint"],
    ["off", "offHint"],
  ]) {
    set({ transport: value });
    assert.equal($(hint).hidden, false);
    assert.equal(
      w.document.querySelectorAll("#mailHint p:not([hidden])").length,
      1,
    );
    assert.ok(!new w.FormData(form).has(hint));
  }
  assert.equal(w.document.querySelector(".brand").textContent, "Portable Form");
  w.close();
});
test("installation checklist counts steps and distinguishes setup from public URLs", () => {
  const w = openGuide("install", "?ui=ja"),
    d = w.document;
  d.querySelector(".check input").click();
  assert.equal(d.querySelector("progress").value, 1);
  const input = d.querySelector("#folder");
  input.value = "https://example.org/sites/events";
  input.dispatchEvent(new w.Event("input"));
  assert.equal(
    d.querySelector("#setup-url").textContent,
    "https://example.org/sites/events/setup.php",
  );
  assert.equal(
    d.querySelector("#form-url").textContent,
    "https://example.org/sites/events/index.html",
  );
  for (const value of [
    "http://example.org/form",
    "https://example.org/setup.php",
    "https://example.org/?key=test",
    "https://example.org/#test",
    "https://demo@example.org/",
  ]) {
    input.value = value;
    input.dispatchEvent(new w.Event("input"));
    assert.ok(d.querySelector("#locations").hidden);
  }
  assert.equal(w.localStorage.length, 0);
  w.close();
});
test("mail guide starts with symptoms, copies only canned text, and supports English deep links", async () => {
  const w = openGuide("mail-guide", "?ui=ja#trouble");
  const d = w.document;
  assert.equal(d.querySelectorAll("#trouble details").length, 6);
  let copied = "";
  Object.defineProperty(w.navigator, "clipboard", {
    value: {
      writeText: async (text) => {
        copied = text;
      },
    },
  });
  d.getElementById("copy").click();
  await tick();
  assert.equal(copied, d.getElementById("question").textContent);
  assert.match(copied, /SPF・DKIM・DMARC/);
  assert.ok(!copied.includes("@"));
  w.close();
  const en = openGuide("mail-guide", "#english");
  assert.ok(en.document.querySelector("#start").hidden);
  assert.equal(en.document.documentElement.lang, "en");
  en.close();
});


test("wizard ships every label and status in all nine supported languages", () => {
  const dictionaries = JSON.parse(readFileSync("src/setup-locales.json", "utf8"));
  assert.equal(Object.keys(dictionaries).length, 82);
  assert.ok(Object.values(dictionaries).every((values) => values.length === 9 && values.every((value) => typeof value === "string" && value.length > 0)));
  const codes = ["en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"];
  for (const [index, locale] of codes.entries()) {
    const { w, $, calls, set, form, field } = setup(false, "sent", locale);
    const d = w.document;
    assert.equal(d.documentElement.lang, locale);
    assert.equal($("language").value, locale);
    assert.equal($("language").options.length, 9);
    assert.equal(d.querySelector("h1").textContent, dictionaries.title[index]);
    for (const node of d.querySelectorAll("[data-i18n]")) {
      assert.equal(node.textContent, dictionaries[node.dataset.i18n][index]);
    }
    for (const node of d.querySelectorAll("[data-guide]"))
      assert.equal(new URL(node.href).searchParams.get("ui"), locale);
    set({ transport: "smtp", host: "smtp.example.org", user: "fixture", password: "dummy" });
    $("language").value = codes[(index + 1) % codes.length];
    $("language").dispatchEvent(new w.Event("change"));
    assert.equal(field("password").value, "dummy");
    assert.equal(new w.FormData(form).get("transport"), "smtp");
    assert.equal(calls.length, 0);
    w.close();
  }
});
test("wizard locale changes preserve credentials, localize status and reject unknown language", async () => {
  const { w, $, calls, set } = setup(false, "smtpFailed", "not-a-locale", "?ui=zh-Hans");
  const d = w.document;
  assert.equal(d.documentElement.lang, "zh-Hans");
  const dictionary = JSON.parse(readFileSync("src/setup-locales.json", "utf8"));
  set({ ...fixture, transport: "smtp", host: "smtp.example.org", user: "sender", password: "fixture" });
  $("test").click();
  await tick();
  assert.equal(calls.length, 1);
  assert.equal($("testStatus").textContent, dictionary["message.smtpFailed"][2]);
  $("language").value = "ko";
  $("language").dispatchEvent(new w.Event("change"));
  assert.equal($("testStatus").textContent, dictionary["message.smtpFailed"][4]);
  assert.equal(calls.length, 1);
  assert.ok(!Object.keys(calls[0].body).includes("language"));
  assert.ok(!Object.keys(calls[0].body).includes("ui"));
  w.close();
});
