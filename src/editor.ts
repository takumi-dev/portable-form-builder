import {
  types,
  theme,
  parse,
  projectJSON,
  field,
  layout,
  type Device,
  type Style,
  type Field,
  type Project,
} from "./model.ts";
import { openGallery } from "./gallery.ts";
import catalog from "./photography.json" with { type: "json" };
import { templates, template } from "./templates.ts";
import { render, esc } from "./render.ts";
import { styles, fonts } from "./style.ts";
import { icon } from "./icons.ts";
import { exportPanel } from "./export-panel.ts";
import { save } from "./export.ts";
import { UI_LOCALES, type Locale, isUiLocale, normalizeUiLocale, uiText } from "./ui-locales.ts";
declare const HILLS: string;
const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
    document.querySelector<T>(s)!,
  all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
const tour = document.documentElement.hasAttribute("data-portable-tour");
let p = template(),
  ui: Locale = "en",
  left = "Fields",
  right = "Design",
  device: Device = "desktop",
  zoom = 100,
  preview = false,
  selected: string[] = [],
  drag = "",
  history: string[] = [],
  future: string[] = [],
  timer = 0;
let savedVersion: string | null = null;
let copiedStyle: Style | undefined;
let fieldSearch = "";
if (tour) ui = "ja";
else
  try {
    ui = normalizeUiLocale(localStorage.getItem("pf-ui"));
    const stored = localStorage.getItem("portable-v1");
    if (stored) p = parse(stored);
    savedVersion = stored;
  } catch {}
// A link may explicitly choose an editor language without changing form content.
const requestedUi = new URLSearchParams(location.search).get("ui");
if (!tour && isUiLocale(requestedUi)) ui = requestedUi;
const tr = (s: string) => uiText(ui, s);
const button = (id: string, text = "", ic = "", cls = "", title = text || id) =>
  `<button type="button" data-act="${id}" aria-label="${esc(tr(title))}" title="${esc(tr(title))}" class="${cls}">${ic ? icon(ic) : ""}${text ? "<span>" + esc(tr(text)) + "</span>" : ""}</button>`;
document.body.innerHTML = `<header></header><section id="recovery" hidden><span role="alert"></span><button type="button" id="retry-save"></button><button type="button" id="rescue-download" data-act="save"></button></section><main><aside id="left"></aside><section class="canvas"><div id="paper"><div id="mount"></div></div></section><aside id="right" class="ui"></aside></main><div class="group zoom"></div><style id="formstyle"></style><dialog class="ui"></dialog><div id="toast" role="status" hidden></div><input type="file" id="import" accept=".json" hidden>`;
const modal = $<HTMLDialogElement>("dialog"),
  mount = $("#mount"),
  canvas = $(".canvas");
function toast(s: string) {
  const el = $("#toast");
  el.textContent = s;
  el.hidden = false;
  (modal.open ? modal : document.body).append(el);
  clearTimeout(timer);
  timer = window.setTimeout(() => (el.hidden = true), 3800);
}
const chosen = () => p.fields.filter((f) => selected.includes(f.id));
function change(fn: () => void, keep = false) {
  const before = JSON.stringify(p),
    old = selected.slice();
  try {
    fn();
    p = parse(JSON.stringify(p));
  } catch (e) {
    p = JSON.parse(before);
    selected = old;
    draw();
    toast((e as Error).message);
    return;
  }
  if (before !== JSON.stringify(p)) {
    history.push(before);
    if (
      history.length > 60 ||
      history.reduce((n, s) => n + s.length, 0) > 28000000
    )
      history.shift();
    future = [];
  }
  persist();
  draw(keep);
}
function warnOnExit(e: BeforeUnloadEvent) {
  e.preventDefault();
  e.returnValue = true;
}
function persist() {
  if (tour) return;
  const banner = $("#recovery"),
    retry = $("#retry-save");
  let conflict = false,
    failed = false;
  try {
    const next = JSON.stringify(p);
    const current = localStorage.getItem("portable-v1");
    // Another tab may have saved a newer project, or an older file could
    // not be parsed at startup. Preserve that copy until it is recovered.
    conflict = current !== savedVersion && current !== next;
    if (!conflict) {
      if (current !== next) localStorage.setItem("portable-v1", next);
      savedVersion = next;
    }
  } catch {
    failed = true;
  }
  try {
    localStorage.setItem("pf-ui", ui);
  } catch {}
  banner.hidden = !failed && !conflict;
  if (banner.hidden) {
    window.removeEventListener("beforeunload", warnOnExit);
    return;
  }
  $("#recovery span").textContent = tr(conflict
    ? "A different saved project was found. Save this copy as JSON before reopening."
    : "Autosave failed. Save your project as JSON before closing.");
  retry.hidden = conflict;
  retry.textContent = tr("Retry");
  $("#rescue-download").textContent = tr("Save JSON");
  window.addEventListener("beforeunload", warnOnExit);
}
$("#retry-save").onclick = () => {
  persist();
  fit();
};
function undo(redo = false) {
  const next = (redo ? future : history).pop();
  if (next) {
    (redo ? history : future).push(JSON.stringify(p));
    p = parse(next);
    selected = [];
    persist();
    draw();
  }
}
function localeControl() {
  return `<div class="locale-control"><label for="ui-language" title="${esc(tr("Editor language"))}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>${esc(tr("Editor language"))}</span></label><select id="ui-language" aria-label="${esc(tr("Editor language"))}" title="${esc(tr("Editor language"))}">${UI_LOCALES.map((locale) => `<option value="${locale.code}" lang="${locale.code}" ${ui === locale.code ? "selected" : ""}>${esc(locale.nativeName)}</option>`).join("")}</select></div>`;
}
function selectUiLocale(next: string) {
  if (!isUiLocale(next) || next === ui) return;
  ui = next;
  // Explicit language links remain useful on page reload after a user changes
  // the selection; preserve other query parameters and the current hash.
  if (!tour && isUiLocale(requestedUi)) {
    const url = new URL(location.href);
    url.searchParams.set("ui", ui);
    historyReplace(url);
  }
  // UI locale is a preference, not a change to the form or its undo stack.
  // Refresh existing recovery text without modifying the saved project.
  if (!tour) try { localStorage.setItem("pf-ui", ui); } catch {}
  if (!$("#recovery").hidden) persist();
  if (modal.open) modal.close();
  draw();
  $<HTMLSelectElement>("#ui-language").focus({ preventScroll: true });
}
function historyReplace(url: URL) {
  try { window.history.replaceState(window.history.state, "", url.href); } catch {}
}
function header() {
  $("header").innerHTML =
    `<div class="row"><div class="brand"><svg viewBox="0 0 36 36"><path fill="#1472ff" d="M1 34 8 14 34 2 30 23Z"/><path fill="#002cde" d="M1 34 34 2 20 26Z"/><path fill="#58a4ff" d="M12 24 30 23 19 18Z"/></svg><span>Portable Form</span></div><i class="sep"></i><button id="project" class="plain" data-act="menu"><span>${esc(p.name)}</span>${icon("down")}</button></div>
<div class="row tools">${preview ? "" : '<div class="group">' + button("undo", "", "undo", "", "Undo") + button("redo", "", "redo", "", "Redo") + '</div><i class="sep"></i>'}<div class="group devices">${["desktop", "tablet", "mobile"].map((d) => button(d, "", d, d === device ? "active" : "")).join("")}</div></div><div class="row header-actions">${localeControl()}<div class="row header-buttons">${button("left", "", "calc", "compact", "Fields") + button("right", "", "settings", "compact", "Design") + button("preview", preview ? "Edit" : "Preview", preview ? "close" : "eye", "action") + button("export", "Export", "file", "primary action")}</div></div>`;
  if (!preview)
    for (const id of ["undo", "redo"])
      $<HTMLButtonElement>("[data-act=" + id + "]").disabled = !(
        id === "undo" ? history : future
      ).length;
}
const tabs = (options: string[], current: string) =>
  '<div class="tabs">' +
  options.map((k) => button(k, k, "", k === current ? "active" : "")).join("") +
  "</div>";
function layers() {
  let step = 1;
  return p.fields
    .map((f) => {
      const title =
        f.type === "step"
          ? tr("Step") + " " + ++step + " · " + f.label
          : f.label || types[f.type];
      return button(
        "pick:" + f.id,
        title,
        f.type,
        "layer " + (selected.includes(f.id) ? "chosen" : ""),
      ).replace(
        "<button",
        '<button draggable="true" style="padding-left:' +
          (f.type === "step" ? 6 : 18) +
          'px"',
      );
    })
    .join("");
}
function library() {
  $("#left").innerHTML =
    tabs(["Fields", "Layers"], left) +
    '<div class="pane">' +
    button("templates", "Templates", "section", "full open-catalog") +
    (left === "Fields"
      ? `<div class="search">${icon("search")}<input id="search" aria-label="${esc(tr("Search"))}" placeholder="${esc(tr("Search fields…"))}"></div><h3>${tr("Form fields")}</h3><div class="tiles">${Object.entries(
          types,
        )
          .map(([id, label]) =>
            button("add:" + id, label, id).replace(
              "<button",
              '<button draggable="true"',
            ),
          )
          .join("")}</div>`
      : "<h3>" + esc(p.name) + "</h3>" + layers()) +
    "</div>";
  if (left === "Fields") {
    const search = $<HTMLInputElement>("#search");
    search.value = fieldSearch;
    const filter = () => {
      fieldSearch = search.value;
      for (const el of all(".tiles button"))
        el.hidden = !el
          .textContent!.toLowerCase()
          .includes(fieldSearch.trim().toLowerCase());
    };
    search.oninput = filter;
    filter();
  }
}
const get = (key: string) =>
  key
    .split(".")
    .reduce((v, k) => v?.[k], { p, f: chosen()[0], t: p.theme } as any);
function input(
  label: string,
  key: string,
  type: string | string[] = "text",
  min = 0,
  max = 100,
  fallback: string | number = "",
) {
  const value = get(key) ?? fallback,
    data = 'data-key="' + key + '"',
    v = esc(value);
  let control = Array.isArray(type)
    ? "<select " +
      data +
      ">" +
      type
        .map(
          (k) =>
            "<option " +
            (k === String(value) ? "selected" : "") +
            ' value="' +
            esc(k) +
            '">' +
            esc((key === "p.lang" ? UI_LOCALES.find((locale) => locale.code === k)?.nativeName : tr(k)) || "—") +
            "</option>",
        )
        .join("") +
      "</select>"
    : type === "area"
      ? "<textarea " +
        data +
        ">" +
        esc(Array.isArray(value) ? value.join("\n") : value) +
        "</textarea>"
      : `<input ${data} type="${type}" value="${v}" ${type === "number" ? 'min="' + min + '" max="' + max + '"' : ""}>`;
  if (type === "checkbox")
    return (
      '<label class="toggle"><input type="checkbox" ' +
      data +
      (value ? " checked" : "") +
      ">" +
      tr(label) +
      "</label>"
    );
  if (type === "color") {
    const title = esc(tr(label));
    const hex = value || "#000000";
    return `<div class="color-control"><span>${title}</span><div class="picker">
    <input type="color" ${data} aria-label="${title}" value="${hex}">
    <input class="hex" type="text" spellcheck="false" maxlength="7" aria-label="${title} HEX" value="${hex.toUpperCase()}">
    </div></div>`;
  }
  return "<label><span>" + tr(label) + "</span>" + control + "</label>";
}
const pair = (a: string, b: string) => '<div class="pair">' + a + b + "</div>",
  details = (name: string, s: string) =>
    "<details><summary>" + tr(name) + "</summary>" + s + "</details>",
  upload = (name: string, key: string) =>
    "<label>" +
    tr(name) +
    '<input type="file" accept="image/png,image/jpeg,image/webp" data-upload="' +
    key +
    '"></label>' +
    (get(key) ? button("clear:" + key, "Clear", "", "full") : "");
function inspector() {
  const t = p.theme,
    f = chosen()[0],
    color = (name: string, k: string) => input(name, "t." + k, "color");
  const weights = ["", "400", "500", "600", "700", "750", "800", "900"];
  let html = "";
  if (right === "Settings") {
    html =
      input("Project name", "p.name") +
      input("Language", "p.lang", UI_LOCALES.map(({ code }) => code)) +
      input("Form title", "p.title") +
      input("Description", "p.intro", "area") +
      input("Button", "p.button") +
      input("Show review", "p.confirm", "checkbox") +
      input("Allow session drafts", "p.draft", "checkbox") +
      (p.draft
        ? "<small>" + tr("Session storage · avoid sensitive data.") + "</small>"
        : "") +
      ["review", "success", "error"]
        .map((k, i) =>
          details(
            ["Confirmation", "Success", "Error"][i],
            input("Form title", "p." + k + ".title") +
              input("Description", "p." + k + ".body", "area") +
              pair(
                input("Text color", "p." + k + ".color", "color"),
                input("Background", "p." + k + ".bg", "color"),
              ),
          ),
        )
        .join("") +
      details(
        "Notifications",
        input("Subject", "p.subject") +
          input("Admin message", "p.mail", "area") +
          input("Auto-reply", "p.reply", "area") +
          input("Form title", "p.replyDesign.title") +
          input("Footer", "p.replyDesign.body") +
          pair(
            input("Text color", "p.replyDesign.color", "color"),
            input("Background", "p.replyDesign.bg", "color"),
          ) +
          "<small>{{answers}} · " +
          p.fields.map((x) => "{{" + x.id + "}} " + esc(x.label)).join("<br>") +
          "</small>",
      ) +
      details(
        "Availability",
        input("Start", "p.start", "datetime-local") +
          input("End", "p.end", "datetime-local") +
          "<small>Asia/Tokyo</small>" +
          input("Limit (0 = unlimited)", "p.limit", "number", 0, 1000000),
      ) +
      details(
        "Postal code",
        input("1234567 Address · 1 / line", "p.addresses", "area"),
      );
  } else if (f) {
    const k = "f." + device + ".",
      prev = p.fields
        .slice(0, p.fields.indexOf(f))
        .filter(
          (x) => ![...layout, "file", "signature", "repeat"].includes(x.type),
        );
    html =
      '<div class="spread"><b>' +
      esc(tr(types[f.type])) +
      (selected.length > 1 ? " × " + selected.length : "") +
      "</b>" +
      button("deselect", "", "close", "plain") +
      "</div><small>" +
      f.id +
      '</small><div class="row">' +
      button("up", "↑", "", "", "Move up") +
      button("down", "↓", "", "", "Move down") +
      button("duplicate", "", "repeat", "", "Duplicate") +
      button("delete", "Delete") +
      "</div><hr>" +
      (selected.length > 1
        ? "<small>" + tr("Common style only") + "</small>"
        : input("Label", "f.label") +
          input("Placeholder", "f.hint") +
          (f.options ? input("Options", "f.options", "area") : "") +
          (f.type === "image" ? upload("Image", "f.image") : "") +
          (!layout.includes(f.type)
            ? input("Required", "f.required", "checkbox") +
              input("Disabled", "f.disabled", "checkbox")
            : "") +
          (["number", "range"].includes(f.type)
            ? pair(
                input("Min", "f.min", "number", -1000000, 1000000),
                input("Max", "f.max", "number", -1000000, 1000000),
              )
            : "") +
          (f.type === "calc"
            ? input(
                "Source",
                "f.source",
                prev
                  .filter((x) => ["calc", "number", "range"].includes(x.type))
                  .map((x) => x.id),
              ) +
              pair(
                input("×", "f.factor", "number", -1000000, 1000000),
                input("+", "f.add", "number", -1000000, 1000000),
              )
            : "")) +
      "<h3>" +
      tr("Style") +
      " · " +
      tr(device) +
      "</h3>" +
      '<div class="group quick-width">' +
      [
        ["12", "Full width"],
        ["6", "Half"],
        ["4", "Third"],
      ]
        .map(([n, label]) =>
          button(
            "span:" + n,
            label,
            "",
            chosen().every((x) => x[device]?.width === +n) ? "active" : "",
          ),
        )
        .join("") +
      "</div>" +
      pair(
        input("Width", k + "width", "number", 1, 12),
        input("Padding", k + "space", "number", 0, 120),
      ) +
      pair(
        input("Font size", k + "size", "number", 10, 96),
        input("Radius", k + "radius", "number"),
      ) +
      input("Font", k + "font", ["", ...Object.keys(fonts)]) +
      input("Alignment", k + "align", ["", "left", "center", "right"]) +
      input("Shadow", k + "shadow", "number", 0, 64) +
      '<div class="style-tools">' +
      button("copyStyle", "Copy style") +
      (copiedStyle ? button("pasteStyle", "Paste style") : "") +
      "</div>" +
      details(
        "Label",
        pair(
          input("Label size", k + "labelSize", "number", 10, 48),
          input("Label weight", k + "labelWeight", weights),
        ) +
          input(
            "Label color",
            k + "labelColor",
            "color",
            0,
            0,
            f[device]?.color ?? t.ink,
          ),
      ) +
      details(
        "Appearance",
        pair(
          input("Input padding", k + "inset", "number", 0, 48),
          input("Border width", k + "lineWidth", "number", 0, 6),
        ) +
          [
            ["Text color", "color", t.ink],
            ["Input background", "bg", t.field],
            ["Input border", "border", t.line],
            ["Focus border", "focus", t.focus],
            ["Hover", "hover", t.hover],
            ["Error", "error", t.error],
            ["Disabled", "disabled", t.disabled],
          ]
            .map(([title, name, fallback]) =>
              input(title, k + name, "color", 0, 0, fallback),
            )
            .join("") +
          button("resetStyle", "Reset style"),
      ) +
      (selected.length > 1
        ? ""
        : (!layout.includes(f.type) && prev.length
            ? details(
                "Conditions",
                input("Match", "f.match", ["all", "any"]) +
                  prev
                    .map(
                      (x) =>
                        "<small>" + x.id + " · " + esc(x.label) + "</small>",
                    )
                    .join("") +
                  (f.conditions || [])
                    .map(
                      (c, i) =>
                        input(
                          "Field",
                          "f.conditions." + i + ".id",
                          prev.map((x) => x.id),
                        ) +
                        input("Operator", "f.conditions." + i + ".op", [
                          "=",
                          "!=",
                          "<",
                          ">",
                          "contains",
                        ]) +
                        input("Value", "f.conditions." + i + ".value") +
                        button("remove:" + i, "Delete"),
                    )
                    .join("") +
                  button("condition", "Add condition"),
              )
            : "") +
          details(
            "Advanced",
            (["text", "tel", "address"].includes(f.type)
              ? input("Validation", "f.validation", [
                  "",
                  "digits",
                  "alnum",
                  "letters",
                  "kana",
                  "postcode",
                ])
              : "") + input("HTML · title=Example", "f.attrs", "area"),
          ));
  } else {
    html =
      "<h3>" +
      tr("Theme") +
      '</h3><div class="palette">' +
      ["#1144ff", "#7953da", "#047765", "#b65322", "#be3262", "#20242e"]
        .map(
          (x) =>
            '<button aria-label="' +
            x +
            '" data-act="accent:' +
            x +
            '" class="' +
            (t.accent === x ? "picked" : "") +
            '" style="background:' +
            x +
            '"></button>',
        )
        .join("") +
      "</div>" +
      input("Font", "t.font", Object.keys(fonts)) +
      color("Text color", "ink") +
      input("Radius", "t.radius", "number", 0, 60) +
      "<hr><h3>" +
      tr("Input style") +
      '</h3><div class="variants">' +
      ["Outlined", "Filled", "Underlined"]
        .map(
          (x) =>
            '<button data-act="variant:' +
            x +
            '" class="' +
            (x === t.input ? "active" : "") +
            '"><i></i>' +
            tr(x) +
            "</button>",
        )
        .join("") +
      "</div>" +
      color("Input background", "field") +
      color("Input border", "line") +
      color("Focus border", "focus") +
      input("Border width", "t.weight", "number", 0, 6) +
      details(
        "Heading",
        input("Overline", "p.eyebrow") +
          input("Form title", "p.title") +
          input("Description", "p.intro", "area") +
          input("Font", "t.titleFont", ["", ...Object.keys(fonts)]) +
          pair(
            input("Title size", "t.size", "number", 14, 80),
            input("Font weight", "t.titleWeight", weights),
          ) +
          input("Text color", "t.titleColor", "color", 0, 0, t.ink) +
          button("resetTitle", "Reset", "", "full"),
      ) +
      details(
        "Submit button",
        input("Button", "p.button") +
          input(
            "Alignment",
            "t.buttonAlign",
            ["stretch", "left", "center", "right"],
            0,
            0,
            "stretch",
          ) +
          pair(
            input(
              "Radius",
              "t.buttonRadius",
              "number",
              0,
              100,
              Math.round(t.radius * 0.6),
            ),
            input("Minimum height", "t.buttonHeight", "number", 36, 120, 46),
          ) +
          input("Font size", "t.buttonSize", "number", 10, 48, 15) +
          color("Accent", "accent") +
          input("Text color", "t.buttonText", "color", 0, 0, "#ffffff") +
          input("Gradient", "t.gradient", "checkbox") +
          color("End", "end") +
          input("Gradient angle", "t.gradientAngle", "number", 0, 360, 110) +
          button("resetButton", "Reset", "", "full"),
      ) +
      details(
        "Layout",
        input(
          "Composition",
          "t.presentation",
          [
            "stack",
            "side",
            "band",
            "ruled",
            "panorama",
            "spotlight",
            "round",
            "folio",
            "archway",
            "jacket",
          ],
          0,
          0,
          "stack",
        ) +
          input("Layout", "t.layout", ["Grid", "Flex"]) +
          input("Alignment", "t.align", ["left", "center", "right"]) +
          input("Width", "t.width", "number", 280, 1280) +
          pair(
            input("Gap", "t.gap", "number", 0, 80),
            input("Padding", "t.padding", "number"),
          ) +
          input("Shadow", "t.shadow", "number", 0, 80) +
          input("Frame", "t.border", "number", 0, 8),
      ) +
      details(
        "Cover",
        button("photos", "Choose a photo", "", "full") +
          input("Style", "t.art", [
            "none",
            "waves",
            "arch",
            "grid",
            "stripes",
            "orbit",
            "dots",
            "split",
            "ribbon",
            "sun",
            "frame",
            "asanoha",
            "seigaiha",
            "petals",
            "grove",
            "scallop",
            "blueprint",
            "confetti",
          ]) +
          upload("Upload cover", "t.image") +
          pair(
            input("Photo X (%)", "t.coverX", "number", 0, 100, 50),
            input("Photo Y (%)", "t.coverY", "number", 0, 100, 50),
          ) +
          upload("Logo", "t.logo"),
      ) +
      details(
        "Appearance",
        color("Background", "bg") +
          color("Hover", "hover") +
          color("Error", "error") +
          color("Disabled", "disabled"),
      ) +
      details(
        "Advanced",
        input("CSS", "t.css", "area") +
          "<small>--pf-gap: 24px; letter-spacing: 0.02em;</small>",
      ) +
      button("content", "Edit content", "", "full");
  }
  $("#right").innerHTML =
    tabs(["Design", "Settings"], right) +
    '<div class="pane">' +
    html +
    "</div>";
}
function fit() {
  // Match the standalone page gutters and use the actual preview container
  // for breakpoints. In design mode a selected breakpoint stays editable.
  const pad = preview
      ? 2 * Math.max(12, Math.min(48, innerWidth * 0.04))
      : innerWidth <= 880
        ? 28
        : 48,
    box = canvas.getBoundingClientRect();
  $("#paper").style.width =
    Math.min(
      { desktop: preview ? Infinity : p.theme.width, tablet: 720, mobile: 375 }[
        device
      ],
      Math.max(200, (canvas.clientWidth || box.width) - pad),
    ) + "px";
  $("#paper").style.zoom = String(zoom / 100);
  $(".zoom").style.left = box.x + box.width / 2 + "px";
  $(".zoom").innerHTML =
    button("minus", "", "minus") +
    button("reset", zoom + "%") +
    button("plus", "", "plus");
}
function refreshStyles() {
  $("#formstyle").textContent = styles(
    p,
    "editing",
    HILLS,
    false,
    preview ? undefined : device,
  );
}
function draw(keep = false) {
  document.documentElement.lang = ui;
  document.body.classList.toggle("preview", preview);
  if (!keep) header();
  else {
    $("#project span").textContent = p.name;
    if (!preview) {
      $<HTMLButtonElement>("[data-act=undo]").disabled = !history.length;
      $<HTMLButtonElement>("[data-act=redo]").disabled = !future.length;
    }
  }
  if (!keep) {
    const wasOpen = all("#right details[open] summary").map(
      (n) => n.textContent,
    );
    library();
    inspector();
    for (const el of all("#right details"))
      if (wasOpen.includes(el.querySelector("summary")?.textContent ?? ""))
        (el as HTMLDetailsElement).open = true;
  }
  refreshStyles();
  render(mount, p, "editing", !preview, "", false, HILLS);
  mount.classList.toggle("edit", !preview);
  if (!preview) {
    for (const el of all("#mount .pf-item")) {
      el.draggable = true;
      el.classList.toggle("selected", selected.includes(el.classList[1]));
      el.querySelectorAll("input,select,textarea,button,canvas").forEach((x) =>
        x.setAttribute("tabindex", "-1"),
      );
    }
  }
  fit();
}
window.onresize = fit;
function set(key: string, value: any, keep = true) {
  change(() => {
    const [root, ...path] = key.split("."),
      last = path.pop()!;
    for (const item of root === "f" ? chosen() : [root === "p" ? p : p.theme]) {
      let ref: any = item;
      for (const part of path) ref = ref[part] ??= {};
      if (
        value === undefined ||
        (value === "" &&
          (key === "t.titleWeight" ||
            key === "t.titleFont" ||
            key.includes(".mobile.") ||
            key.includes(".tablet.") ||
            key.includes(".desktop.")))
      )
        delete ref[last];
      else ref[last] = value;
    }
    if (key === "t.art") p.theme.image = value === "waves" ? "hills" : "";
  }, keep);
}
// Draft CSS is transient. A committed value produces a single undo entry.
const hexColor = /^#[a-f0-9]{6}$/i;
const hexValue = (s: string) => (s.startsWith("#") ? s : "#" + s);
$("#right").addEventListener("input", (event) => {
  const el = event.target as HTMLInputElement;
  const hex = el.classList.contains("hex");
  const source = hex ? (el.previousElementSibling as HTMLInputElement) : el;
  const key = source.dataset.key;
  if (!key) return;
  if (key === "p.button") {
    const btn = $("#mount .pf-btn");
    btn.firstChild!.textContent = el.value + " ";
    return;
  }
  if (key === "p.eyebrow") {
    $("#mount .pf-eyebrow").textContent = el.value;
    return;
  }
  if (key === "p.title" || key === "p.intro") {
    $(key === "p.title" ? "#mount .pf-title" : "#mount .pf-sub").textContent =
      el.value;
    return;
  }
  if (key === "f.label" && selected.length === 1) {
    const label = mount.querySelector(
      ".selected .pf-label,.selected .pf-section",
    );
    if (label) label.textContent = el.value;
    return;
  }
  const color = source.type === "color";
  if (!color && source.type !== "number") return;
  const valid = color
    ? hexColor.test(hexValue(el.value))
    : el.value !== "" && el.checkValidity();
  const value = color ? hexValue(el.value) : Number(el.value);
  let draft = p;
  if (valid) {
    if (key.startsWith("t."))
      draft = { ...p, theme: { ...p.theme, [key.slice(2)]: value } };
    else if (key.startsWith("f." + device + ".")) {
      draft = {
        ...p,
        fields: p.fields.map((f) =>
          selected.includes(f.id)
            ? { ...f, [device]: { ...f[device], [key.split(".")[2]]: value } }
            : f,
        ),
      };
    } else return;
  }
  $("#formstyle").textContent = styles(draft, "editing", HILLS, false, device);
});
document.addEventListener("change", async (e) => {
  const el = e.target as HTMLInputElement,
    k = el.dataset.key;
  if (el.id === "ui-language") { selectUiLocale(el.value); return; }
  if (mount.contains(el) || modal.contains(el)) return;
  if (el.classList.contains("hex")) {
    const swatch = el.previousElementSibling as HTMLInputElement;
    const hex = hexValue(el.value);
    if (!hexColor.test(hex)) {
      el.value = swatch.value.toUpperCase();
      refreshStyles();
      toast(tr("Invalid hex color"));
      return;
    }
    swatch.value = hex;
    swatch.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }
  if (k) {
    if (el.type === "number" && el.value === "" && !k.startsWith("f.")) {
      el.value = String(get(k) ?? el.defaultValue);
      return;
    }
    if (el.type === "number" && el.value && !el.checkValidity()) {
      el.reportValidity();
      el.value = String(get(k) ?? el.defaultValue);
      refreshStyles();
      return;
    }
    set(
      k,
      el.type === "checkbox"
        ? el.checked
        : el.type === "number" || k.endsWith("Weight")
          ? el.value === ""
            ? undefined
            : +el.value
          : k === "f.options"
            ? el.value.split("\n")
            : el.value,
    );
    if (el.type === "color")
      (el.nextElementSibling as HTMLInputElement).value =
        el.value.toUpperCase();
    if (k === "t.accent")
      for (const swatch of all(".palette button"))
        swatch.classList.toggle(
          "picked",
          swatch.dataset.act === "accent:" + p.theme.accent,
        );
    if (k === "f.label" || k === "p.name") library();
    if (k.endsWith(".width"))
      for (const item of all(".quick-width button"))
        item.classList.toggle(
          "active",
          item.dataset.act === "span:" + el.value,
        );
  }
  const file = el.files?.[0];
  if (!file) return;
  el.value = "";
  try {
    if (el.id === "import") {
      if (file.size > 6000000) throw Error("6 MB maximum");
      const loaded = parse(await file.text());
      change(() => {
        p = loaded;
        selected = [];
      });
      modal.close();
      toast(tr("Imported"));
    } else if (el.dataset.upload) {
      if (
        file.size > 1000000 ||
        !["image/jpeg", "image/png", "image/webp"].includes(file.type)
      )
        throw Error("JPEG, WebP or PNG ≤ 1 MB");
      const reader = new FileReader();
      reader.onload = () => set(el.dataset.upload!, reader.result, false);
      reader.readAsDataURL(file);
    }
  } catch (e) {
    toast((e as Error).message);
  }
});
function dialog(title: string, html: string, wide = false) {
  modal.oncancel = null;
  modal.removeAttribute("aria-labelledby");
  modal.className = wide ? "ui wide" : "ui";
  modal.innerHTML =
    '<div class="spread"><h2>' +
    tr(title) +
    "</h2>" +
    button("close", "", "close", "plain") +
    "</div>" +
    html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function menu() {
  dialog(
    "Project",
    "<p>" + tr("Design freely. Export everything. Host anywhere.") + "</p>" +
      button("templates", "Templates", "section", "full primary") +
      pair(button("save", "Save JSON"), button("import", "Import JSON")) +
      "<hr>" +
      "<small>⌘ / Ctrl + Z · ⇧ Z · D · S &nbsp; / &nbsp; Shift + click · Delete</small>",
  );
}
function photoPicker() {
  dialog(
    "Choose a photo",
    `
    <p>${tr("Replace just the photo. Your fields and colors stay the same.")}</p>
    <label><span>${tr("Search photos")}</span><input type="search" id="search-photos" placeholder="${tr("Try ryokan, salon, concert…")}"></label>
    <label class="toggle"><input id="fit-photo" type="checkbox" ${p.theme.image && p.theme.image !== "hills" ? "" : "checked"}>${tr("Use the suggested layout")}</label>
    <div id="photo-status" role="status"></div><div class="photo-grid"></div>`,
    true,
  );
  $("dialog h2").id = "photo-title";
  modal.setAttribute("aria-labelledby", "photo-title");
  const search = $<HTMLInputElement>("#search-photos"),
    grid = $(".photo-grid");
  const items = templates
    .filter((x) => x.theme.image.startsWith("data:"))
    .map((x) => {
      const b = document.createElement("button"),
        img = document.createElement("img");
      img.alt = "";
      img.src = x.theme.image;
      img.loading = "lazy";
      b.type = "button";
      b.setAttribute("aria-pressed", String(x.theme.image === p.theme.image));
      b.append(img, ui === "ja" ? x.title : x.eyebrow || x.name);
      b.onclick = () => {
        const fit = $<HTMLInputElement>("#fit-photo").checked;
        modal.close();
        change(() => {
          const t = p.theme;
          t.image = x.theme.image;
          t.art = "none";
          delete t.coverX;
          delete t.coverY;
          if (x.theme.coverY !== undefined) t.coverY = x.theme.coverY;
          if (fit) {
            t.presentation = x.theme.presentation;
            if (t.presentation === "side") t.width = Math.max(t.width, 840);
            if (t.presentation === "spotlight") delete t.titleColor;
          }
        });
        const trigger = $('[data-act="photos"]');
        trigger.closest("details")!.open = true;
        trigger.focus({ preventScroll: true });
      };
      grid.append(b);
      return {
        button: b,
        text: [x.name, x.title, x.eyebrow]
          .join(" ")
          .normalize("NFKC")
          .toLowerCase(),
      };
    });
  search.oninput = () => {
    const word = search.value.normalize("NFKC").trim().toLowerCase();
    for (const item of items) item.button.hidden = !item.text.includes(word);
    $("#photo-status").textContent =
      items.filter((item) => !item.button.hidden).length + " / " + items.length;
  };
  search.dispatchEvent(new Event("input"));
  if (innerWidth > 740) search.focus();
}

function gallery(initial?: number) {
  openGallery(
    modal,
    p,
    ui,
    HILLS,
    (next) => {
      modal.close();
      change(() => {
        p = next;
        selected = [];
        right = "Design";
        preview = false;
      });
      all("aside.open").forEach((el) => el.classList.remove("open"));
      canvas.scrollTop = 0;
      $("#right").scrollTop = 0;
    },
    tour,
    false,
    initial,
  );
}
function select(id: string, multi = false) {
  selected = multi
    ? selected.includes(id)
      ? selected.filter((i) => i !== id)
      : [...selected, id]
    : [id];
  right = "Design";
  draw();
  $("#right").scrollTop = 0;
  if (innerWidth <= 880) {
    $("#left").classList.remove("open");
    $("#right").classList.add("open");
  }
}
function add(type: string, before = "") {
  const f = field(type, uiText(normalizeUiLocale(p.lang), types[type]));
  if (type === "calc") {
    f.source = p.fields.findLast((x) =>
      ["range", "calc", "number"].includes(x.type),
    )?.id;
    f.factor = 1;
    f.add = 0;
  }
  change(() => {
    const at = before
      ? p.fields.findIndex((x) => x.id === before)
      : p.fields.length;
    if (type === "step" && at === p.fields.length)
      p.fields.push(f, field("text"));
    else p.fields.splice(at, 0, f);
    selected = [f.id];
    right = "Design";
  });
  $("#left").classList.remove("open");
  mount.querySelector("." + f.id)?.scrollIntoView({ block: "nearest" });
}
function move(before: string, ids = selected) {
  if (ids.includes(before)) return;
  change(() => {
    const group = p.fields.filter((f) => ids.includes(f.id));
    p.fields = p.fields.filter((f) => !ids.includes(f.id));
    p.fields.splice(
      before ? p.fields.findIndex((f) => f.id === before) : p.fields.length,
      0,
      ...group,
    );
  });
}
async function act(action: string, multi = false) {
  const [a, b] = action.split(":"),
    group = chosen(),
    first = group[0];
  if (a === "left" || a === "right") {
    $(a === "left" ? "#right" : "#left").classList.remove("open");
    $("#" + a).classList.toggle("open");
    return;
  }
  if (["Fields", "Layers"].includes(a)) {
    left = a;
    library();
    return;
  }
  if (["Design", "Settings", "content"].includes(a)) {
    right = a === "Design" ? a : "Settings";
    inspector();
    $("#right").scrollTop = 0;
    if (innerWidth <= 880) $("#right").classList.add("open");
    return;
  }
  if (["desktop", "tablet", "mobile"].includes(a)) {
    device = a as Device;
    zoom = 100;
    header();
    inspector();
    refreshStyles();
    fit();
    return;
  }
  if (["minus", "plus", "reset"].includes(a)) {
    zoom =
      a === "reset"
        ? 100
        : Math.min(160, Math.max(50, zoom + (a === "plus" ? 10 : -10)));
    fit();
    return;
  }
  switch (a) {
    case "close":
      modal.close();
      break;
    case "preview":
      preview = !preview;
      selected = [];
      draw();
      canvas.scrollTop = 0;
      break;
    case "undo":
      undo();
      break;
    case "redo":
      undo(true);
      break;
    case "photos":
      photoPicker();
      break;
    case "menu":
      menu();
      break;
    case "export":
      dialog("Export", "");
      exportPanel(modal, p, ui, tour);
      break;
    case "save":
      if (tour) return;
      save(new TextEncoder().encode(projectJSON(p)), "project.json");
      break;
    case "import":
      if (tour) return;
      $("#import").click();
      break;
    case "templates":
      gallery();
      break;
    case "pick":
      select(b, multi);
      mount.querySelector("." + b)?.scrollIntoView({ block: "nearest" });
      break;
    case "add":
      add(b);
      break;
    case "variant":
      set("t.input", b, false);
      break;
    case "accent":
      change(() => (p.theme.accent = p.theme.focus = p.theme.hover = b));
      break;
    case "clear":
      set(b, "", false);
      break;
    case "deselect":
      selected = [];
      draw();
      break;
    case "span":
      set("f." + device + ".width", +b, false);
      break;
    case "copyStyle": {
      const { width, ...style } = first[device] ?? {};
      copiedStyle = { ...style };
      draw();
      toast(tr("Style copied"));
      break;
    }
    case "pasteStyle":
    case "resetStyle":
      change(() =>
        group.forEach((f) => {
          const width = f[device]?.width;
          f[device] = {
            ...(a === "pasteStyle" ? copiedStyle : {}),
            ...(width ? { width } : {}),
          };
        }),
      );
      break;
    case "resetTitle":
      change(() => {
        delete p.theme.titleFont;
        delete p.theme.titleWeight;
        delete p.theme.titleColor;
        p.theme.size = theme.size;
      });
      break;
    case "resetButton":
      change(() => {
        delete p.theme.buttonSize;
        delete p.theme.buttonHeight;
        delete p.theme.buttonRadius;
        delete p.theme.buttonText;
        delete p.theme.buttonAlign;
        delete p.theme.gradientAngle;
        p.theme.gradient = false;
      });
      break;
    case "delete":
      change(() => {
        p.fields = p.fields.filter((f) => !group.includes(f));
        selected = [];
      });
      break;
    case "duplicate":
      change(() => {
        const copies = group.map((f) => ({
          ...structuredClone(f),
          id: field(f.type).id,
        }));
        const refs = new Map(group.map((item, i) => [item.id, copies[i].id]));
        for (const copy of copies) {
          if (copy.source) copy.source = refs.get(copy.source) ?? copy.source;
          for (const condition of copy.conditions ?? [])
            condition.id = refs.get(condition.id) ?? condition.id;
        }
        p.fields.splice(p.fields.indexOf(group.at(-1)!) + 1, 0, ...copies);
        selected = copies.map((f) => f.id);
      });
      break;
    case "up":
    case "down": {
      const pos = p.fields.indexOf(a === "up" ? first : group.at(-1)!);
      if (a === "up" && pos > 0) move(p.fields[pos - 1].id);
      if (a === "down") move(p.fields[pos + 2]?.id || "");
      break;
    }
    case "condition": {
      const prev = p.fields
        .slice(0, p.fields.indexOf(first))
        .findLast(
          (x) => ![...layout, "file", "signature", "repeat"].includes(x.type),
        )!;
      change(() => {
        (first.conditions ??= []).push({ id: prev.id, op: "=", value: "" });
      });
      break;
    }
    case "remove":
      change(() => first.conditions!.splice(+b, 1));
      break;
  }
}
modal.addEventListener("close", () => {
  if (modal.open) return;
  if (modal.contains($("#toast"))) document.body.append($("#toast"));
  modal.oncancel = null;
  modal.replaceChildren();
});
document.addEventListener("click", (e) => {
  const el = e.target as HTMLElement;
  if (preview && mount.contains(el)) return;
  const action = el.closest<HTMLElement>("[data-act]")?.dataset.act;
  if (action) {
    act(action, e.shiftKey || e.metaKey || e.ctrlKey).catch((e) =>
      toast(e.message),
    );
    return;
  }
  if (el === modal) {
    const box = modal.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    )
      modal.close();
    return;
  }
  if (preview || !canvas.contains(el)) return;
  if ($("aside.open")) {
    all("aside").forEach((n) => n.classList.remove("open"));
    return;
  }
  const item = el.closest(".pf-item");
  if (item) select(item.classList[1], e.shiftKey || e.metaKey || e.ctrlKey);
  else {
    const target = el.closest(".pf-cover")
      ? "Cover"
      : el.closest(".pf-heading")
        ? "Heading"
        : el.closest(".pf-btn")
          ? "Submit button"
          : "";
    selected = [];
    right = "Design";
    draw();
    if (!target) return;
    if (innerWidth <= 880) $("#right").classList.add("open");
    const section = all("#right details").find(
      (x) => x.querySelector("summary")?.textContent === tr(target),
    ) as HTMLDetailsElement | undefined;
    if (section) {
      section.open = true;
      $("#right").scrollTop = section.offsetTop - 64;
      if (innerWidth > 880)
        section
          .querySelector<HTMLInputElement>("input[type=text]")
          ?.focus({ preventScroll: true });
    }
  }
});
document.ondragstart = (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>("[draggable]");
  if (!el) return;
  drag = el.dataset.act || "pick:" + el.classList[1];
  e.dataTransfer!.setData("text/plain", drag);
};
function dropPosition(e: DragEvent) {
  const target = (e.target as HTMLElement).closest<HTMLElement>(
    "#mount .pf-item,#left .layer",
  );
  if (!target) return { target, after: false, before: "" };
  const rect = target.getBoundingClientRect();
  const after = e.clientY > rect.top + rect.height / 2;
  const id = target.dataset.act?.split(":")[1] ?? target.classList[1];
  const pos = p.fields.findIndex((f) => f.id === id);
  return { target, after, before: after ? (p.fields[pos + 1]?.id ?? "") : id };
}
function clearDrop() {
  for (const n of all(".drop,.drop-after"))
    n.classList.remove("drop", "drop-after");
}
document.ondragover = (e) => {
  if (!drag) return;
  e.preventDefault();
  clearDrop();
  const { target, after } = dropPosition(e);
  target?.classList.add(after ? "drop-after" : "drop");
};
document.ondragend = () => {
  drag = "";
  clearDrop();
};
document.ondrop = (e) => {
  e.preventDefault();
  const el = e.target as HTMLElement;
  if (!drag || !el.closest(".canvas,#left .layer")) return;
  const { before } = dropPosition(e);
  const [op, id] = drag.split(":");
  clearDrop();
  drag = "";
  if (op === "add") add(id, before);
  else move(before, selected.includes(id) ? selected : [id]);
};
document.onkeydown = (e) => {
  if (
    modal.open ||
    /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)
  )
    return;
  const key = e.key.toLowerCase();
  if (e.key === "Escape") {
    act(preview ? "preview" : "deselect");
    return;
  }
  if (preview) return;
  if (e.ctrlKey || e.metaKey) {
    if (["z", "y", "s", "d"].includes(key)) {
      e.preventDefault();
      if (key === "d" && !selected.length) return;
      act(
        key === "s"
          ? "save"
          : key === "d"
            ? "duplicate"
            : key === "y" || e.shiftKey
              ? "redo"
              : "undo",
      );
    }
  } else if (
    e.altKey &&
    selected.length &&
    ["arrowup", "arrowdown"].includes(key)
  ) {
    e.preventDefault();
    act(key === "arrowup" ? "up" : "down");
    mount
      .querySelector("." + selected[0])
      ?.scrollIntoView({ block: "nearest" });
  } else if (["delete", "backspace"].includes(key) && selected.length) {
    e.preventDefault();
    act("delete");
  }
};
draw();

// Deep links open a preview; the current project changes only on explicit Apply.
if (!tour) {
  const slug = new URLSearchParams(location.search).get("template");
  if (slug) {
    const name = Object.entries(catalog).find(
      ([, entry]) => entry[0] === slug,
    )?.[0];
    const index = templates.findIndex((project) => project.name === name);
    if (index >= 0) gallery(index);
  }
}
