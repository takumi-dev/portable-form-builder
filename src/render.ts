import { delivery } from "./delivery.ts";
import { runtimeText, type RuntimeMessage } from "./runtime-locales.ts";
import type { Project, Field } from "./model.ts";
export const esc = (s: unknown) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export function visible(f: Field, values: Record<string, string>) {
  const numeric = (x: string) =>
    /^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[Ee][+-]?[0-9]+)?$/.test(
      x.trim(),
    );
  const checks = f.conditions?.map((c) => {
    const a = values[c.id],
      b = c.value;
    if (a === undefined) return false;
    return c.op === "="
      ? a === b
      : c.op === "!="
        ? a !== b
        : c.op === "contains"
          ? a.includes(b)
          : numeric(a) && numeric(b) && (c.op === ">" ? +a > +b : +a < +b);
  });
  return (
    !checks?.length ||
    (f.match === "any" ? checks.some(Boolean) : checks.every(Boolean))
  );
}
export const calculate = (f: Field, v: string) => {
  if (v == null || v === "") return "";
  const value = Number(v),
    product = value * (f.factor ?? 1),
    n = product + (f.add ?? 0);
  return /^-?[0-9]+$/.test(v) && [value, product, n].every(Number.isSafeInteger)
    ? String(n)
    : "";
};
const patterns: Record<string, string> = {
  digits: "[0-9]+",
  alnum: "[A-Za-z0-9]+",
  letters: "[A-Za-z ]+",
  kana: "[ァ-ヿー　 ]+",
  postcode: "[0-9]{7}",
};
export function render(
  root: HTMLElement,
  p: Project,
  key: string,
  editing = false,
  endpoint = "",
  external = false,
  hills = "",
  instance = 0,
) {
  const document = root.ownerDocument,
    win = document.defaultView!;
  const t = (a: RuntimeMessage, b: string) => runtimeText(p.lang, a, b);
  // A public HTTP page cannot safely accept personal responses. Fail visibly
  // instead of throwing when randomUUID is unavailable in an insecure origin.
  if (endpoint && win.isSecureContext === false) {
    root.className = key;
    root.lang = p.lang;
    const notice = document.createElement("p");
    notice.setAttribute("role", "alert");
    notice.textContent = t(
      "This form requires a secure HTTPS page. Please contact the site owner.",
      "このフォームはHTTPSでの表示が必要です。サイトの管理者にお問い合わせください。",
    );
    root.replaceChildren(notice);
    return;
  }
  const uid = "i" + crypto.randomUUID(),
    q = <T extends HTMLElement = HTMLElement>(s: string) =>
      root.querySelector<T>(s)!,
    all = <T extends HTMLElement = HTMLElement>(s: string) => [
      ...root.querySelectorAll<T>(s),
    ];
  root.className = key;
  root.lang = p.lang;
  function control(f: Field) {
    const type = f.type,
      id = uid + "-" + f.id + "-",
      label = esc(f.label),
      hint = esc(f.hint),
      name = f.id,
      attrs = (f.attrs || "")
        .split("\n")
        .filter(Boolean)
        .map(
          (a) =>
            a.slice(0, a.indexOf("=")) +
            '="' +
            esc(a.slice(a.indexOf("=") + 1)) +
            '"',
        )
        .join(" "),
      req = f.required ? "required" : "";
    const wrap = (s: string, group = false) =>
      `<${group ? "span" : "label"} class="pf-label"${p.lang !== "en" && f.required ? ' data-required="true"' : ""} id="${id}l" for="${id}">${label}</${group ? "span" : "label"}>${s}`;
    const common = `class="pf-input" name="${name}" id="${id}" ${req} placeholder="${hint}" ${attrs}`;
    if (type === "note" || type === "section" || type === "step")
      return '<div class="pf-section">' + label + "</div>" + hint;
    if (type === "divider") return "<hr>";
    if (type === "image")
      return (
        '<img class="pf-image" alt="' +
        label +
        '" src="' +
        esc(f.image && f.image !== "hills" ? f.image : hills) +
        '">'
      );
    if (type === "textarea")
      return wrap('<textarea maxlength="4000" ' + common + "></textarea>");
    if (type === "select")
      return wrap(
        "<select " +
          common +
          '><option value="">' +
          (hint || t("Choose…", "選択…")) +
          "</option>" +
          f
            .options!.map(
              (o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>",
            )
            .join("") +
          "</select>",
      );
    if (["checkbox", "switch"].includes(type))
      return `<label class="pf-choice"><input type="checkbox" ${type === "switch" ? 'role="switch"' : ""} name="${name}" value="1" ${req}>${label}</label>`;
    if (["radio", "rating"].includes(type))
      return wrap(
        '<div role="radiogroup" aria-labelledby="' +
          id +
          'l" class="pf-options">' +
          f
            .options!.map(
              (o) =>
                `<label class="pf-choice"><input type="radio" name="${name}" value="${esc(o)}" ${req}>${esc(o)}</label>`,
            )
            .join("") +
          "</div>",
        true,
      );
    if (type === "repeat")
      return wrap(
        `<div class="pf-repeat"><input ${common.replace('name="' + name + '"', 'name="' + name + '[]"')} maxlength="300"></div><button type="button" class="pf-alt pf-add">+ ${t("Add", "追加")}</button>`,
      );
    if (type === "signature")
      return wrap(
        `<canvas tabindex="0" aria-labelledby="${id}l" width="900" height="250" class="pf-canvas"></canvas><input type="hidden" name="${name}"><button type="button" class="pf-alt pf-clear">${t("Clear", "クリア")}</button>`,
        true,
      );
    const kind = [
        "number",
        "range",
        "file",
        "tel",
        "date",
        "time",
        "email",
        "url",
      ].includes(type)
        ? type
        : "text",
      pattern =
        patterns[
          type === "postal"
            ? "postcode"
            : type === "kana"
              ? "kana"
              : f.validation || ""
        ];
    return wrap(
      `<input type="${kind}" ${common} ${pattern ? 'pattern="' + pattern + '"' : ""} ${type === "file" ? 'accept=".pdf,.png,.jpg,.jpeg"' : ""} ${type === "calc" ? "readonly" : ""} ${f.min != null ? 'min="' + f.min + '"' : kind === "number" ? 'min="-1000000"' : ""} ${f.max != null ? 'max="' + f.max + '"' : kind === "number" ? 'max="1000000"' : ""} maxlength="300">` +
        (type === "range" ? "<output></output>" : ""),
    );
  }
  const inset = ["spotlight", "round", "folio", "archway", "jacket"].includes(
    p.theme.presentation ?? "",
  );
  const cover = '<div class="pf-cover" aria-hidden="true"></div>';
  let last = 0;
  if (
    !root.hasAttribute("data-portable") ||
    !root.querySelector(":scope > .pf-card")
  )
    root.innerHTML = `<form class="pf-card" method="post" enctype="multipart/form-data" novalidate>
${inset ? "" : cover}<div class="pf-inner">
<div class="pf-heading">${inset ? cover : ""}<div class="pf-copy"><div class="pf-eyebrow">${esc(p.eyebrow)}</div>${p.theme.logo ? '<img alt="" class="pf-logo" src="' + esc(p.theme.logo === "hills" ? hills : p.theme.logo) + '">' : ""}<div role="heading" aria-level="1" class="pf-title">${esc(p.title)}</div><div class="pf-sub">${esc(p.intro)}</div></div></div>
<input type="text" name="website_check" class="pf-trap" tabindex="-1" aria-hidden="true" autocomplete="off">
<div class="pf-grid">${p.fields.map((f) => `<div class="pf-item ${f.id}" data-step="${f.type === "step" ? ++last : last}">${control(f)}</div>`).join("")}</div>
<div class="pf-panel" tabindex="-1" hidden></div><div class="pf-status" role="alert"></div><div class="pf-actions"><button type="button" class="pf-alt pf-back">${t("Back", "戻る")}</button><button class="pf-btn" type="submit"></button></div></div></form>`;
  const form = q<HTMLFormElement>("form"),
    items = all(".pf-item"),
    panel = q(".pf-panel"),
    grid = q(".pf-grid"),
    btn = q<HTMLButtonElement>(".pf-btn"),
    back = q<HTMLButtonElement>(".pf-back"),
    status = q(".pf-status");
  // Copied HTML fragments can have identical IDs. Keep the original inputs
  // (including autofill) and rebind labels within this instance only.
  if (root.hasAttribute("data-portable")) {
    const ids = new Map<string, string>();
    all("[id]").forEach((node, i) => {
      const unique = uid + "-" + i;
      ids.set(node.id, unique);
      node.id = unique;
    });
    for (const attr of ["for", "aria-labelledby"]) {
      for (const el of all("[" + attr + "]")) {
        const target = ids.get(el.getAttribute(attr)!);
        if (target) el.setAttribute(attr, target);
      }
    }
  }
  // A standalone HTML export already contains the fields before hydration.
  last = Number(items.at(-1)?.dataset.step ?? 0);
  const progress = document.createElement("progress");
  progress.className = "pf-progress";
  progress.max = last + 1;
  progress.setAttribute("aria-label", t("Step", "ステップ"));
  if (last) {
    root.querySelector(".pf-progress")?.remove();
    grid.before(progress);
  }
  const inputs = (item: HTMLElement) => [
      ...item.querySelectorAll<HTMLInputElement>("input,select,textarea"),
    ],
    fields = items.map(inputs);
  const draft =
    "pf-draft-" +
    JSON.stringify([key, endpoint, document.location?.pathname, instance]);
  let page = 0,
    review = false,
    busy = false,
    complete = false,
    reviewed = "";
  const order = items.map((el) => Number(el.dataset.step));
  const sources = new Map(p.fields.map((f, i) => [f.id, i]));
  const channel =
    !editing && endpoint ? delivery(form, endpoint, external) : undefined;
  let values: Record<string, string> = {};
  function sync() {
    values = {};
    p.fields.forEach((f, i) => {
      const el = items[i],
        list = fields[i],
        first = list[0],
        show =
          editing ||
          (visible(f, values) &&
            (f.type !== "calc" || values[f.source!] !== undefined));
      el.hidden = !show || (!editing && Number(el.dataset.step) !== page);
      for (const elButton of el.querySelectorAll("button"))
        elButton.disabled = !!f.disabled;
      const canvas = el.querySelector("canvas");
      if (canvas) canvas.inert = !!f.disabled;
      list.forEach((x) => (x.disabled = !!f.disabled || !show));
      if (!first || !show || f.disabled) {
        if (first && f.type === "calc") first.value = "";
        return;
      }
      if (f.type === "calc") first.value = calculate(f, values[f.source!]);
      if (f.type === "range") el.querySelector("output")!.value = first.value;
      values[f.id] = list
        .filter((x) => !["checkbox", "radio"].includes(x.type) || x.checked)
        .map((x) => x.files?.[0]?.name || x.value)
        .join(", ");
    });
    progress.value = page + 1;
    back.hidden = !page && !review;
    btn.innerHTML =
      (!editing && page < last
        ? t("Next", "次へ")
        : !editing && p.confirm && !review
          ? t("Review", "確認")
          : esc(p.button)) + ' <span aria-hidden="true">⟶</span>';
  }
  form.onsubmit = (e) => e.preventDefault();
  sync();
  if (editing) return;
  if (p.draft && endpoint)
    try {
      const saved = JSON.parse(win.sessionStorage.getItem(draft) || "{}");
      fields.forEach((l, i) => {
        const k = p.fields[i].id;
        if (typeof saved[k] === "string")
          l.forEach((x) => {
            if (["radio", "checkbox"].includes(x.type))
              x.checked = x.value === saved[k];
            else if (
              !["file", "signature", "repeat"].includes(p.fields[i].type)
            )
              x.value = saved[k];
          });
      });
      sync();
    } catch {}
  function clearError() {
    for (const el of all("[aria-invalid]")) {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-describedby");
    }
    root.querySelector(".pf-feedback")?.remove();
  }
  // Some controls and autofill paths commit a value with change alone.
  // Do not run postal completion twice when blur follows a normal input.
  const liveEdits = new WeakMap<EventTarget, string>();
  function updateAnswer(e: Event) {
    const target = e.target as HTMLInputElement;
    const state = JSON.stringify([target.value, target.checked]);
    if (e.type === "input") liveEdits.set(target, state);
    else {
      const previous = liveEdits.get(target);
      liveEdits.delete(target);
      if (previous === state) return;
    }
    clearError();
    const index = fields.findIndex((l) =>
      l.includes(e.target as HTMLInputElement),
    );
    if (p.fields[index]?.type === "postal") {
      const line = p.addresses
          .split("\n")
          .find((s) =>
            s.startsWith((e.target as HTMLInputElement).value + " "),
          ),
        address = p.fields.findIndex(
          (f, i) => i > index && f.type === "address",
        );
      if (line && address !== -1) fields[address][0].value = line.slice(8);
    }
    sync();
    if (p.draft && endpoint)
      try {
        win.sessionStorage.setItem(
          draft,
          JSON.stringify(
            Object.fromEntries(
              p.fields
                .filter(
                  (f) => !["signature", "file", "repeat"].includes(f.type),
                )
                .map((f) => [f.id, values[f.id]]),
            ),
          ),
        );
      } catch {}
  }
  form.oninput = updateAnswer;
  form.onchange = updateAnswer;
  items.forEach((el, i) => {
    const add = el.querySelector<HTMLButtonElement>(".pf-add");
    if (add)
      add.onclick = () => {
        if (fields[i].length >= 10) return;
        clearError();
        const row = el.firstElementChild!.nextElementSibling!.cloneNode(
            true,
          ) as HTMLElement,
          x = row.querySelector("input")!;
        x.removeAttribute("id");
        x.setAttribute("aria-label", p.fields[i].label);
        x.value = "";
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "pf-alt";
        remove.textContent = t("Remove", "削除");
        remove.onclick = () => {
          clearError();
          row.remove();
          fields[i] = inputs(el);
          add.hidden = false;
          sync();
          add.focus();
        };
        row.append(remove);
        add.before(row);
        fields[i] = inputs(el);
        add.hidden = fields[i].length >= 10;
        sync();
        x.focus();
      };
    const canvas = el.querySelector("canvas");
    if (canvas) {
      const ctx = canvas.getContext("2d")!;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      const xy = (e: PointerEvent) =>
        [
          (e.offsetX * 900) / canvas.clientWidth,
          (e.offsetY * 250) / canvas.clientHeight,
        ] as const;
      canvas.onpointerdown = (e) => {
        canvas.setPointerCapture(e.pointerId);
        ctx.beginPath();
        ctx.moveTo(...xy(e));
      };
      canvas.onpointermove = (e) => {
        if (canvas.hasPointerCapture(e.pointerId)) {
          ctx.lineTo(...xy(e));
          ctx.stroke();
          fields[i][0].value = canvas.toDataURL();
          if (canvas.hasAttribute("aria-invalid")) clearError();
        }
      };
      el.querySelector<HTMLButtonElement>("button")!.onclick = () => {
        ctx.clearRect(0, 0, 900, 250);
        fields[i][0].value = "";
      };
    }
  });
  function screen(k: "success" | "error" | "review", reason = "") {
    const s = p[k];
    const detail =
      reason && Object.hasOwn(messages, reason) ? messages[reason] : "";
    panel.hidden = false;
    panel.style.background = s.bg;
    panel.style.color = s.color;
    const title =
      reason === "uncertain"
        ? t("Receipt unconfirmed", "受付結果が不明です")
        : s.title;
    panel.innerHTML = "<strong>" + esc(title) + "</strong>";
    if (!detail && s.body) panel.append("\n" + s.body);
    if (detail) panel.append("\n" + detail);
    if (k === "review") {
      reviewed = JSON.stringify(values);
      const list = document.createElement("dl");
      list.className = "pf-review";
      for (const f of p.fields) {
        if (!values[f.id]) continue;
        const label = document.createElement("dt"),
          answer = document.createElement("dd");
        label.textContent = f.label;
        answer.textContent =
          f.type === "signature"
            ? t("Signed", "署名済み")
            : ["checkbox", "switch"].includes(f.type)
              ? t("Yes", "はい")
              : values[f.id];
        list.append(label, answer);
      }
      panel.append(list);
    }
    panel.focus();
  }
  function go(n: number) {
    review = false;
    page = n;
    panel.hidden = true;
    grid.hidden = false;
    status.textContent = "";
    sync();
    const first = items.find((el) => !el.hidden);
    if (first) {
      first.tabIndex = -1;
      first.focus({ preventScroll: true });
      first.scrollIntoView({ block: "nearest" });
    }
  }
  back.onclick = () => go(review ? page : Math.max(0, page - 1));
  const messages: Record<string, string> = {
    setup: t(
      "Couldn’t connect to the form. Your answers are still here. Try again.",
      "フォームに接続できません。入力内容は残っています。時間をおいてもう一度お試しください。",
    ),
    session: t(
      "Your session ended. Check that cookies are allowed, then submit again.",
      "受付の有効時間が過ぎました。Cookieが有効か確認し、もう一度送信してください。",
    ),
    rate: t(
      "Too many attempts. Wait 10 minutes and try again.",
      "送信回数が上限に達しました。10分ほど待ってお試しください。",
    ),
    full: t(
      "This form has reached its response limit.",
      "定員に達したため、受付を終了しました。",
    ),
    closed: t(
      "This form is outside its acceptance period.",
      "現在は受付期間外です。",
    ),
    challenge: t(
      "Complete the verification before submitting.",
      "画面の認証を終えてから送信してください。",
    ),
    invalid: t(
      "Check your answers and attachments.",
      "入力内容と添付ファイルをご確認ください。",
    ),
    uncertain: t(
      "Check with the recipient before submitting again to avoid duplicates.",
      "二重送信を防ぐため、再送前に受付先にご確認ください。",
    ),
  };
  channel?.prepare().catch(() => {
    if (!busy && !complete) status.textContent = messages.setup;
  });

  function problem(i: number, target: HTMLElement, message: string) {
    go(order[i]);
    const hint = document.createElement("div");
    hint.id = uid + "-feedback";
    hint.className = "pf-feedback";
    hint.setAttribute("role", "alert");
    hint.textContent = message;
    items[i].append(hint);
    target.setAttribute("aria-invalid", "true");
    target.setAttribute("aria-describedby", hint.id);
    target.focus();
    target.scrollIntoView({ block: "nearest" });
  }
  function validate() {
    let attachments = 0;
    for (let i = 0; i < items.length; i++) {
      const f = p.fields[i],
        x = fields[i][0];
      if (!x || x.disabled || order[i] > page) continue;
      if (f.type === "calc" && !x.value && (f.required || values[f.source!])) {
        let index = i;
        while (p.fields[index].type === "calc")
          index = sources.get(p.fields[index].source!)!;
        return problem(
          index,
          fields[index][0],
          t(
            "Enter a number within the calculation range.",
            "計算できる範囲の数値を入力してください。",
          ),
        );
      }
      const target =
        f.type === "signature" ? items[i].querySelector("canvas")! : x;
      const bad = fields[i].find(
        (y) =>
          !y.checkValidity() ||
          (f.required &&
            !y.value.trim() &&
            !["checkbox", "radio"].includes(y.type)),
      );
      if (bad) {
        const hint =
          f.type === "signature"
            ? t("Please sign here.", "こちらにご署名ください。")
            : bad.validity.valueMissing || !bad.value.trim()
              ? t(
                  "Complete this field.",
                  "この項目を入力または選択してください。",
                )
              : f.type === "email"
                ? t(
                    "Enter a valid email address.",
                    "メールアドレスの形式を確認してください。",
                  )
                : f.type === "kana"
                  ? t(
                      "Use full-width katakana.",
                      "全角カタカナで入力してください。",
                    )
                  : f.type === "postal"
                    ? t(
                        "Enter 7 digits without a hyphen.",
                        "ハイフンなしで半角数字7桁を入力してください。",
                      )
                    : t("Check the format and allowed range.", "入力形式と範囲を確認してください。");
        return problem(i, f.type === "signature" ? target : bad, hint);
      }
      if (f.type === "url" && x.value && !/^https?:\/\//i.test(x.value))
        return problem(
          i,
          x,
          t(
            "Use a web address starting with https:// or http://.",
            "https:// または http:// で始まるURLを入力してください。",
          ),
        );
      if (f.type === "number" && x.value && !/^-?[0-9]{1,7}$/.test(x.value))
        return problem(
          i,
          x,
          t(
            "Use a whole number of up to 7 digits.",
            "7桁以内の整数を入力してください。",
          ),
        );
      const file = x.files?.[0];
      if (
        file &&
        (!file.size ||
          file.size > 2097152 ||
          !/\.(?:jpe?g|png|pdf)$/i.test(file.name))
      )
        return problem(
          i,
          x,
          t(
            "Choose a non-empty PDF, PNG or JPEG up to 2 MB.",
            "2MB以内の空でないPDF・PNG・JPEGを選んでください。",
          ),
        );
      if ((file || (f.type === "signature" && x.value)) && ++attachments > 5)
        return problem(
          i,
          target,
          t(
            "Use up to 5 files including signatures.",
            "添付ファイルと署名は合わせて5件までです。",
          ),
        );
    }
    return true;
  }
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (busy || complete) return;
    sync();
    clearError();
    status.textContent = "";
    if (!validate()) return;
    if (page < last) {
      go(page + 1);
      return;
    }
    if (p.confirm && (!review || reviewed !== JSON.stringify(values))) {
      review = true;
      grid.hidden = true;
      screen("review");
      sync();
      return;
    }
    busy = btn.disabled = true;
    back.disabled = true;
    grid.inert = true;
    form.setAttribute("aria-busy", "true");
    btn.textContent = t("Sending…", "送信中…");
    try {
      if (channel) {
        await channel.send(new win.FormData(form));
        if (p.draft)
          try {
            win.sessionStorage.removeItem(draft);
          } catch {}
      }
      complete = true;
      grid.hidden = true;
      progress.hidden = true;
      btn.parentElement!.hidden = true;
      screen("success");
      if (!endpoint)
        status.textContent = t(
          "Preview only · Nothing was sent.",
          "プレビューのみ。送信していません。",
        );
    } catch (error) {
      go(page);
      const reason = error instanceof Error ? error.message : "";
      screen("error", reason);
    } finally {
      grid.inert = false;
      form.removeAttribute("aria-busy");
      busy = btn.disabled = false;
      back.disabled = false;
    }
  };
}
