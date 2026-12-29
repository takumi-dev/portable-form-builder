import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { render } from "../src/render.ts";
import { delivery } from "../src/delivery.ts";
import { template } from "../src/templates.ts";
import { field } from "../src/model.ts";

const reply = (data, status = 200) => ({
  ok: status < 300,
  status,
  json: async () => data,
});
const tick = () => new Promise((resolve) => setImmediate(resolve));
const required = (type, label) => ({ ...field(type, label), required: true });
function fixture(t, html = "") {
  const { window: w } = new JSDOM("<!doctype html><body>" + html, {
    url: "https://host.invalid/site/",
    runScripts: "outside-only",
  });
  t.after(() => w.close());
  const d = w.document;
  w.HTMLElement.prototype.scrollIntoView = () => {};
  const q = (selector) => d.querySelector(selector);
  const send = async (form = q("form")) => {
    form.dispatchEvent(new w.Event("submit", { cancelable: true }));
    await tick();
  };
  const change = (input, value) => {
    input.value = value;
    input.dispatchEvent(new w.Event("input", { bubbles: true }));
  };
  const mount = (
    fields,
    props = {},
    endpoint = "",
    external = false,
    instance = 0,
  ) => {
    const root = d.createElement("div");
    d.body.append(root);
    render(
      root,
      { ...template(), lang: "ja", confirm: false, fields, ...props },
      "pfFixture",
      false,
      endpoint,
      external,
      "",
      instance,
    );
    return root;
  };
  return { w, d, q, send, change, mount };
}

test("a failed earlier step gets focus and an accessible correction before review", async (t) => {
  const { q, d, send, change, mount } = fixture(t);
  mount([required("postal"), field("step"), required("email")], {
    confirm: true,
  });
  const postal = q(".pf-item input");
  change(postal, "1234567");
  await send();
  const email = q("[type=email]");
  change(email, "test@example.org");
  // Simulate autofill altering the previous page.
  postal.value = "123-4567";
  await send();
  assert.equal(q("progress").value, 1);
  assert.equal(d.activeElement, postal);
  assert.match(
    d.getElementById(postal.getAttribute("aria-describedby")).textContent,
    /7桁/,
  );
  change(postal, "0000000");
  assert.equal(q("[aria-invalid]"), null);
  await send();
  assert.equal(q("progress").value, 2);
  assert.equal(email.value, "test@example.org");
});

test("confirmation retains typography, escapes markup and requires a fresh review for changed answers", async (t) => {
  const { q, send, mount } = fixture(t);
  mount(
    [
      required("text", "<b>名前</b>"),
      field("switch"),
      { ...field("text"), disabled: true },
    ],
    { confirm: true },
  );
  q(".pf-item input").value = "<em>demo</em>";
  q("[role=switch]").checked = true;
  await send();
  assert.ok(q(".pf-panel strong"));
  assert.equal(q(".pf-review dt").textContent, "<b>名前</b>");
  assert.equal(q(".pf-review dd").textContent, "<em>demo</em>");
  assert.equal(q(".pf-review dd:last-child").textContent, "はい");
  assert.equal(q(".pf-review em, .pf-review b"), null);
  q(".pf-item input").value = "Updated";
  await send();
  assert.equal(q(".pf-review dd").textContent, "Updated");
  await send();
  assert.equal(q(".pf-review"), null);
  assert.match(q(".pf-status").textContent, /送信していません/);
});

test("optional arithmetic stays empty, distinguishes zero and drops an entire hidden branch", async (t) => {
  const { q, send, change, mount, w } = fixture(t);
  const choice = field("checkbox"),
    qty = {
      ...field("number"),
      conditions: [{ id: choice.id, op: "=", value: "1" }],
    };
  const total = { ...field("calc"), source: qty.id, factor: 25, add: 10 };
  const final = { ...field("calc"), source: total.id, factor: 2 };
  mount([choice, qty, total, final], { confirm: true }, "/submit", true);
  const box = q("[type=checkbox]");
  assert.ok(q("[readonly]").disabled);
  box.click();
  await send();
  assert.ok(q(".pf-review"));
  q(".pf-back").click();
  change(q("[type=number]"), "0");
  assert.equal(q("." + final.id + " input").value, "20");
  box.click();
  let payload;
  w.fetch = async (_, init) => {
    payload = init.body;
    return reply({});
  };
  await send();
  await send();
  for (const f of [qty, total, final]) assert.equal(payload.has(f.id), false);
});

test("required calculations guide the user to the editable number and detect overflow", async (t) => {
  const { q, d, send, change, mount } = fixture(t);
  const source = field("number"),
    first = { ...field("calc"), source: source.id, factor: 1000000 };
  mount([
    source,
    first,
    { ...required("calc"), source: first.id, factor: 1000000 },
  ]);
  for (const value of ["", "999999"]) {
    change(q("[type=number]"), value);
    await send();
    assert.equal(d.activeElement, q("[type=number]"));
    assert.match(q(".pf-feedback").textContent, /計算/);
  }
  change(q("[type=number]"), "1");
  await send();
  assert.match(q(".pf-status").textContent, /送信していません/);
});

test("file limits are explained in place before requests", async (t) => {
  const { q, send, mount } = fixture(t);
  const root = mount(Array.from({ length: 6 }, () => field("file")));
  const list = [...root.querySelectorAll("[type=file]")];
  const file = (x, name, size) =>
    Object.defineProperty(x, "files", {
      value: [{ name, size }],
      configurable: true,
    });
  for (const [name, size] of [
    ["empty.png", 0],
    ["big.pdf", 2097153],
    ["text.txt", 1],
  ]) {
    file(list[0], name, size);
    await send();
    assert.match(q(".pf-feedback").textContent, /2MB/);
  }
  list.forEach((x) => file(x, "sample.JPG", 2097152));
  await send();
  assert.equal(q("[aria-invalid]"), list[5]);
  assert.match(q(".pf-feedback").textContent, /5件/);
});

test("repeated answers stop at ten and preserve an accessible way to add more after removal", (t) => {
  const { q, mount, d } = fixture(t);
  mount([required("repeat", "同行者")]);
  const add = q(".pf-add");
  for (let i = 0; i < 12; i++) add.click();
  assert.ok(add.hidden);
  assert.equal(d.querySelectorAll(".pf-repeat").length, 10);
  q(".pf-repeat button").click();
  assert.ok(!add.hidden);
  assert.equal(d.activeElement, add);
  assert.equal(d.querySelectorAll(".pf-repeat").length, 9);
});

test("two mounts store independent drafts, exclude hidden answers and clear only the submitted draft", async (t) => {
  const { q, w, send, mount, change } = fixture(t);
  const key = field("text"),
    conditional = {
      ...field("text"),
      conditions: [{ id: key.id, op: "=", value: "yes" }],
    };
  const add = (i) =>
    mount([key, conditional], { draft: true }, "/submit", true, i);
  const a = add(0),
    b = add(1);
  change(a.querySelector(".pf-item input"), "yes");
  change(a.querySelector("." + conditional.id + " input"), "temporary");
  change(a.querySelector(".pf-item input"), "no");
  change(b.querySelector(".pf-item input"), "second");
  assert.equal(w.sessionStorage.length, 2);
  assert.ok(!JSON.stringify(w.sessionStorage).includes("temporary"));
  a.remove();
  b.remove();
  const restored = add(0);
  assert.equal(q(".pf-item input").value, "no");
  assert.equal(add(1).querySelector(".pf-item input").value, "second");
  w.fetch = async () => reply({});
  await send(restored.querySelector("form"));
  assert.equal(w.sessionStorage.length, 1);
  assert.ok(JSON.stringify(w.sessionStorage).includes("second"));
});

test("same ZIP embedded twice serializes first GET, rebinds copied labels and submits once per form", async (t) => {
  const markup = readFileSync(".tmp/php/index.html", "utf8")
    .split("<body>")[1]
    .split("</body>")[0];
  const { q, w, d, send } = fixture(t, markup + markup);
  const script = readFileSync(".tmp/php/form.js", "utf8");
  let running = 0,
    started = 0,
    max = 0;
  const sent = [];
  w.fetch = async (url, init) => {
    assert.equal(url, "https://host.invalid/site/submit.php");
    if (init.method === "POST") {
      sent.push(init.body.get("_token"));
      return reply({ ok: true });
    }
    running++;
    max = Math.max(max, running);
    const token = "T" + ++started;
    await tick();
    running--;
    return reply({ token });
  };
  for (const s of d.scripts) {
    Object.defineProperty(d, "currentScript", { value: s, configurable: true });
    w.eval(script);
  }
  const ids = [...d.querySelectorAll("[id]")].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  const forms = [...d.forms];
  for (const form of forms) {
    for (const label of form.querySelectorAll("label[for]"))
      assert.equal(label.control.form, form);
    form
      .querySelectorAll(".pf-item input")
      .forEach((x) => (x.value = "demo@example.org"));
  }
  const pending = forms.flatMap((form) => [send(form), send(form)]);
  assert.ok(q("form").hasAttribute("aria-busy"));
  await Promise.all(pending);
  for (let i = 0; i < 5; i++) await tick();
  assert.equal(max, 1);
  assert.equal(started, 2);
  assert.deepEqual(sent, ["T1", "T2"]);
  for (const form of forms) {
    assert.match(form.querySelector(".pf-panel").textContent, /Thank you/);
    await send(form);
  }
  assert.equal(sent.length, 2);
});

test("session expiry keeps answers and refreshes only on explicit resubmission", async (t) => {
  const { w, q, mount, send } = fixture(t);
  const used = [];
  let opened = 0;
  w.fetch = async (_, init) => {
    if (!init.method) return reply({ token: "S" + ++opened });
    used.push(init.body.get("_token"));
    return used.length === 1
      ? reply({ ok: false, reason: "session" }, 403)
      : reply({ ok: true });
  };
  mount([required("text")], {}, "/submit.php");
  q(".pf-item input").value = "keep";
  await send();
  assert.match(q(".pf-panel").textContent, /Cookie/);
  assert.equal(q(".pf-item input").value, "keep");
  assert.deepEqual(used, ["S1"]);
  await send();
  assert.deepEqual(used, ["S1", "S2"]);
  assert.match(q(".pf-panel").textContent, /Thank you/);
});

test("a long edit renews the token before POST, but an ambiguous result never triggers a replacement or replay", async (t) => {
  const { w, q } = fixture(t, "<form></form>");
  let now = 1000,
    opened = 0;
  t.mock.method(Date, "now", () => now);
  const calls = [];
  w.fetch = async (_, init) => {
    if (!init.method) return reply({ token: "S" + ++opened });
    calls.push(init.body.get("_token"));
    throw Error("offline");
  };
  const channel = delivery(q("form"), "/submit.php", false);
  await channel.prepare();
  now += 56 * 60000;
  await assert.rejects(channel.send(new w.FormData()), /uncertain/);
  assert.deepEqual(calls, ["S2"]);
  now += 65 * 60000;
  await assert.rejects(channel.send(new w.FormData()), /uncertain/);
  assert.deepEqual(calls, ["S2", "S2"]);
  assert.equal(opened, 2);
});

test("challenge readiness, expiry, failure and retry cannot bypass verification", async (t) => {
  const { w, q, mount, send } = fixture(t);
  let options,
    resets = 0;
  const posts = [];
  w.turnstile = {
    render: (_, config) => {
      options = config;
      return "widget";
    },
    reset: () => resets++,
  };
  w.fetch = async (_, init) => {
    if (!init.method) return reply({ token: "test", site: "public" });
    posts.push(init.body.get("_challenge"));
    return posts.length === 1
      ? reply({ reason: "rate" }, 429)
      : reply({ ok: true });
  };
  mount([field("text")], {}, "/submit.php");
  await tick();
  options.callback("old");
  options["expired-callback"]();
  await send();
  assert.match(q(".pf-panel").textContent, /認証/);
  assert.equal(posts.length, 0);
  options.callback("first");
  await send();
  assert.match(q(".pf-panel").textContent, /10分/);
  assert.equal(resets, 1);
  await send();
  assert.equal(posts.length, 1);
  options.callback("second");
  await send();
  assert.deepEqual(posts, ["first", "second"]);
  assert.match(q(".pf-panel").textContent, /Thank you/);
});

test("failed setup GET is recoverable and does not display a raw error", async (t) => {
  const { w, q, mount, send } = fixture(t);
  let calls = 0;
  w.fetch = async (_, init) => {
    if (++calls === 1) throw Error("untrusted server detail");
    return init.method ? reply({ ok: true }) : reply({ token: "token" });
  };
  mount([field("text")], {}, "/submit.php");
  await tick();
  assert.match(q(".pf-status").textContent, /接続/);
  assert.doesNotMatch(q(".pf-status").textContent, /untrusted/);
  await send();
  assert.equal(calls, 3);
  assert.match(q(".pf-panel").textContent, /Thank you/);
});

test("an interrupted POST never claims a definite outcome or advises a blind retry", async (t) => {
  const { w, mount, q, send } = fixture(t);
  let posts = 0;
  w.fetch = async (_, init) => {
    if (!init.method) return reply({ token: "ready" });
    posts++;
    assert.ok(init.signal);
    throw Error("untrusted network detail");
  };
  mount([field("text")], {}, "/submit.php");
  await send();
  const panel = q(".pf-panel").textContent;
  assert.match(panel, /受付結果が不明/);
  assert.doesNotMatch(panel, /try again|untrusted|Couldn’t send/);
  assert.equal(posts, 1);
  assert.equal(q("form").hasAttribute("aria-busy"), false);
  assert.equal(q(".pf-btn").disabled, false);
});

test("closed and full forms display the specific reason without leaking server content", async (t) => {
  const { w, mount, q, send } = fixture(t);
  let reason = "closed";
  w.fetch = async (_, init) =>
    init.method
      ? reply(
          { reason, detail: "server detail" },
          reason === "closed" ? 403 : 409,
        )
      : reply({ token: "test" });
  mount([field("text")], {}, "/submit.php");
  await send();
  assert.match(q(".pf-panel").textContent, /受付期間外/);
  reason = "full";
  await send();
  assert.match(q(".pf-panel").textContent, /定員/);
  assert.doesNotMatch(q(".pf-panel").textContent, /server detail|try again/);
});

test("Japanese review follows committed changes, back navigation and hidden totals without a POST", async (t) => {
  const { w, q, mount, send, change } = fixture(t);
  const radio = {
    ...required("radio", "試験項目"),
    options: ["日本語の表示", "受信の確認"],
  };
  const qty = {
    ...field("number", "個数"),
    conditions: [{ id: radio.id, op: "=", value: radio.options[0] }],
  };
  const total = {
    ...field("calc", "合計"),
    source: qty.id,
    factor: 25,
    add: 10,
  };
  let posts = 0;
  w.fetch = async () => {
    posts++;
    return reply({});
  };
  const root = mount(
    [required("email", "メール"), radio, qty, total],
    { confirm: true },
    "/test",
    true,
  );
  const [first, second] = root.querySelectorAll("input[type=radio]");
  const commit = (el) =>
    el.dispatchEvent(new w.Event("change", { bubbles: true }));
  first.checked = true;
  commit(first);
  const number = q("input[type=number]");
  assert.equal(number.disabled, false);
  number.value = "3";
  commit(number);
  assert.equal(q("input[readonly]").value, "85");
  await send();
  assert.equal(q("input[type=email]").getAttribute("aria-invalid"), "true");
  change(q("input[type=email]"), "review@example.invalid");
  await send();
  const answers = () =>
    [...root.querySelectorAll(".pf-review dd")].map((el) => el.textContent);
  assert.deepEqual(answers(), [
    "review@example.invalid",
    "日本語の表示",
    "3",
    "85",
  ]);
  q(".pf-back").click();
  second.checked = true;
  commit(second);
  assert.ok(number.disabled);
  await send();
  assert.deepEqual(answers(), ["review@example.invalid", "受信の確認"]);
  assert.equal(posts, 0);
});


const localizedFormCases = [
  ["en", "Choose…", "Step", "Next", "Back", "Review", "Complete this field.", "Yes", "Preview only · Nothing was sent.", "This form has reached its response limit."],
  ["ja", "選択…", "ステップ", "次へ", "戻る", "確認", "この項目を入力または選択してください。", "はい", "プレビューのみ。送信していません。", "定員に達したため、受付を終了しました。"],
  ["zh-Hans", "请选择…", "步骤", "下一步", "返回", "确认", "请填写或选择此项。", "是", "仅预览 · 未提交任何内容。", "此表单已达到回答数量上限。"],
  ["zh-Hant", "請選擇…", "步驟", "下一步", "返回", "確認", "請填寫或選擇此項。", "是", "僅供預覽 · 未送出任何內容。", "此表單已達回覆數量上限。"],
  ["ko", "선택…", "단계", "다음", "뒤로", "확인", "이 항목을 입력하거나 선택하세요.", "예", "미리보기 전용 · 제출되지 않았습니다.", "이 양식의 응답 한도에 도달했습니다."],
  ["es", "Seleccionar…", "Paso", "Siguiente", "Atrás", "Revisar", "Completa este campo.", "Sí", "Solo vista previa · No se ha enviado nada.", "Este formulario ha alcanzado su límite de respuestas."],
  ["fr", "Choisir…", "Étape", "Suivant", "Retour", "Vérifier", "Remplissez ce champ.", "Oui", "Aperçu uniquement · Rien n’a été envoyé.", "Ce formulaire a atteint sa limite de réponses."],
  ["de", "Auswählen…", "Schritt", "Weiter", "Zurück", "Überprüfen", "Füllen Sie dieses Feld aus.", "Ja", "Nur Vorschau · Es wurde nichts gesendet.", "Die maximale Anzahl an Antworten für dieses Formular wurde erreicht."],
  ["pt-BR", "Selecionar…", "Etapa", "Avançar", "Voltar", "Revisar", "Preencha este campo.", "Sim", "Somente prévia · Nada foi enviado.", "Este formulário atingiu o limite de respostas."],
];
for (const [lang, choose, step, next, back, review, requiredMessage, yes, preview, full] of localizedFormCases) {
  test("generated form controls, validation and preview messages · " + lang, async (t) => {
    const { q, send, change, mount } = fixture(t);
    const p = { lang, confirm: true, title: "Custom title", button: "Custom submit", review: {title: "Custom review", body: "Custom body", bg: "#ffffff", color: "#111111"} };
    const root = mount([required("select", "Custom select"), field("step"), field("checkbox", "Custom yes")], p);
    assert.equal(root.lang, lang);
    assert.equal(q("select option").textContent, choose);
    assert.equal(q("progress").getAttribute("aria-label"), step);
    assert.ok(q(".pf-btn").textContent.startsWith(next));
    await send();
    assert.equal(q(".pf-feedback").textContent, requiredMessage);
    change(q("select"), "Option A");
    await send();
    assert.equal(q(".pf-back").textContent, back);
    assert.ok(q(".pf-btn").textContent.startsWith(review));
    q("[type=checkbox]").checked = true;
    await send();
    assert.equal(q(".pf-panel strong").textContent, "Custom review");
    assert.equal(q(".pf-review dd:last-child").textContent, yes);
    assert.ok(q(".pf-btn").textContent.startsWith("Custom submit"));
    await send();
    assert.equal(q(".pf-status").textContent, preview);
    assert.equal(q(".pf-title").textContent, "Custom title");
  });
  test("generated form server reason is localized · " + lang, async (t) => {
    const { w, q, send, mount } = fixture(t);
    w.fetch = async (_, options = {}) => options.method ? reply({ ok: false, reason: "full" }, 409) : reply({ token: "test-token" });
    mount([field("text")], { lang, error: { title: "Custom error", body: "Custom body", bg: "#ffffff", color: "#111111" } }, "/submit.php");
    await tick();
    await send();
    assert.equal(q(".pf-panel strong").textContent, "Custom error");
    assert.ok(q(".pf-panel").textContent.includes(full));
  });
}
