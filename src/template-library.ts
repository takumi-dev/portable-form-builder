import { parse, type Project } from "./model.ts";
import { industries, type Industry } from "./japan.ts";
import { save } from "./export.ts";
import { dialogText } from "./dialog-locales.ts";
import { normalizeUiLocale } from "./ui-locales.ts";
declare const ASSETS: Record<string, string>;
const prefix = "portable-template-v1:";
export type Personal = {
  project: Project;
  industry: Industry;
  group: number;
  key: string;
};
export const categories = [
  ["All", "すべて"],
  ["Contact", "問い合わせ"],
  ["Booking", "予約"],
  ["Events", "イベント"],
  ["Applications", "申請・応募"],
  ["Surveys", "アンケート"],
];
export function industryOptions(locale: string | boolean) {
  return Object.entries(industries)
    .map(([id, names]) => `<option value="${id}">${dialogText(locale, names[0], names[1])}</option>`)
    .join("");
}
export function readLibrary() {
  const items: Personal[] = [];
  let message: "unavailable" | "skipped" | "" = "";
  try {
    for (const key of Object.keys(localStorage).filter((k) =>
      k.startsWith(prefix),
    )) {
      try {
        const entry = JSON.parse(localStorage.getItem(key)!);
        if (
          typeof entry.industry !== "string" ||
          !Object.hasOwn(industries, entry.industry) ||
          !Number.isInteger(entry.group) ||
          entry.group < 1 ||
          entry.group >= categories.length
        )
          throw Error();
        const project = parse(JSON.stringify(entry.project));
        items.push({
          project,
          industry: entry.industry,
          group: entry.group,
          key,
        });
      } catch {
        message = "skipped";
      }
    }
  } catch {
    message = "unavailable";
  }
  return { items, message };
}
export function removePersonal(item: Personal) {
  if (!item.key.startsWith(prefix)) throw Error();
  localStorage.removeItem(item.key);
}
export function saveText(value: string, filename: string) {
  save(new TextEncoder().encode(value), filename);
}
export function addPanel(
  root: HTMLElement,
  current: Project,
  locale: string | boolean,
  done: (mine: boolean) => void,
) {
  const t = (jp: string, en: string) => dialogText(locale, en, jp);
  const code = normalizeUiLocale(typeof locale === "boolean" ? (locale ? "ja" : "en") : locale);
  const brief = ASSETS[`brief-${code}`] || ASSETS["brief-en"];
  const briefFilename = code === "en" ? "template-agent.md" : `template-agent-${code}.md`;
  root.innerHTML = `<div class="add-template">
 <button id="cancel-add" type="button">${t("← 一覧に戻る", "← Back")}</button>
 <h2 id="add-title">${t("マイテンプレートに追加", "Add to My templates")}</h2>
 <p>${t("編集中のフォームはそのまま残ります。このブラウザ専用の保存先です。共有端末では個人情報を保存しないでください。", "Your open project stays unchanged. Templates are saved only in this browser. Keep private data off shared devices.")}</p>
 <div class="group"><button id="use-project" type="button">${t("編集中のフォーム", "Current form")}</button><button id="use-file" type="button">${t("JSONを読み込む", "Import JSON")}</button></div>
 <div id="file-row" hidden><label>${t("テンプレートのJSONファイル", "Template JSON file")}<input id="template-file" type="file" accept=".json,application/json"></label></div>
 <p role="status" id="import-note"></p>
 <label>${t("テンプレート名", "Template name")}<input type="text" id="template-name" maxlength="80" required></label>
 <div class="pair"><label>${t("業種", "Industry")}<select id="template-industry">${industryOptions(locale)}</select></label>
 <label>${t("用途", "Purpose")}<select id="template-purpose">${categories
   .slice(1)
   .map(([en, jp], i) => `<option value="${i + 1}">${t(jp, en)}</option>`)
   .join("")}</select></label></div>
 <button type="button" class="primary full" id="save-template">${t("マイテンプレートに保存", "Save to My templates")}</button>
 <p id="library-error" role="alert"></p>
 <details open><summary>${t("追加方法・AIエージェントへの依頼", "Instructions and AI handoff")}</summary>
 <ol><li>${t("自分で作る場合は、見本を編集して「編集中のフォーム」を選びます。", "To make your own, customize a form and choose Current form.")}</li>
 <li>${t("AIに作成を頼むときは、下の依頼書を渡して、業種・用途・色・必要な項目を伝えます。", "To use an agent, send it the brief below and specify the industry, purpose, colors and fields.")}</li>
 <li>${t("受け取ったJSONを選び、名前・業種・用途を決めて保存します。見本を開いて内容と動作を確認してください。", "Load the returned JSON, choose a name, industry and purpose, save it and test the preview.")}</li></ol>
 <div class="style-tools">
 <button type="button" id="copy-brief">${t("AI用の依頼書をコピー", "Copy agent brief")}</button><button id="agent-brief" type="button">${t("AI用の依頼書を保存", "Save agent brief")}</button><button id="example-json" type="button">${t("見本JSONを保存", "Save example JSON")}</button></div>
 <p role="status" id="brief-status"></p>
 <p>${t("依頼書には仕様と架空の見本だけが入ります。ブラウザのデータを消す前に、保存した見本の詳細からJSONを控えてください。", "The brief includes only the schema and a sample. Back up your templates as JSON before clearing browser data.")}</p>
 </details></div>`;
  const get = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>("#" + id)!;
  const name = get<HTMLInputElement>("template-name"),
    file = get<HTMLInputElement>("template-file"),
    industry = get<HTMLSelectElement>("template-industry"),
    purpose = get<HTMLSelectElement>("template-purpose"),
    submit = get<HTMLButtonElement>("save-template"),
    note = get("import-note"),
    error = get("library-error");
  let candidate: Project | undefined,
    sequence = 0;
  function stage(p?: Project) {
    candidate = p;
    submit.disabled = !p;
    name.value = p?.name ?? "";
    note.textContent = p
      ? p.title + " · " + p.fields.length + t("項目", " items")
      : t("JSONを選択してください。", "Choose a JSON file.");
  }
  function mode(importing: boolean) {
    sequence++;
    error.textContent = "";
    file.value = "";
    get("file-row").hidden = !importing;
    get("use-file").setAttribute("aria-pressed", String(importing));
    get("use-project").setAttribute("aria-pressed", String(!importing));
    stage(importing ? undefined : current);
  }
  industry.value = "general";
  mode(false);
  get("use-project").onclick = () => mode(false);
  get("use-file").onclick = () => mode(true);
  file.onchange = async () => {
    const source = file.files?.[0],
      ticket = ++sequence;
    stage();
    error.textContent = "";
    if (!source) return;
    if (source.size > 6000000) {
      error.textContent = t(
        "6 MB以下のJSONを選んでください。",
        "Maximum file size is 6 MB.",
      );
      return;
    }
    try {
      const data = await source.text();
      if (ticket !== sequence) return;
      stage(parse(data));
    } catch (e) {
      if (ticket !== sequence) return;
      error.textContent =
        t(
          "形式を確認できませんでした。見本JSONと同じ構成で再作成してください。",
          "Use the example JSON structure. ",
        ) +
        (e instanceof SyntaxError
          ? ""
          : String((e as Error).message).slice(0, 140));
    }
  };
  submit.onclick = () => {
    if (!candidate) return;
    const title = name.value.trim();
    if (!title || title.length > 80) {
      name.focus();
      error.textContent = t(
        "名前を80文字以内で入力してください。",
        "Enter a name up to 80 characters.",
      );
      return;
    }
    const existing = readLibrary().items;
    if (
      existing.some(
        (x) => x.project.name.normalize("NFKC") === title.normalize("NFKC"),
      )
    ) {
      error.textContent = t(
        "同じ名前の見本があります。別の名前を付けてください。",
        "This name already exists. Choose a different name.",
      );
      return;
    }
    try {
      const project = parse(JSON.stringify({ ...candidate, name: title }));
      localStorage.setItem(
        prefix + crypto.randomUUID(),
        JSON.stringify({
          project,
          industry: industry.value,
          group: Number(purpose.value),
        }),
      );
    } catch {
      error.textContent = t(
        "保存できません。空き容量とブラウザの保存設定を確認してください。",
        "Could not save. Check available storage and browser permissions.",
      );
      return;
    }
    done(true);
  };
  get("cancel-add").onclick = () => done(false);
  get("copy-brief").onclick = async () => {
    const status = get("brief-status");
    try {
      await navigator.clipboard.writeText(brief);
      status.textContent = t(
        "コピーしました。チャットに貼り付けて、ご希望の業種や項目を書き添えてください。",
        "Copied. Paste in your chat and describe the form you want.",
      );
    } catch {
      status.textContent = t(
        "コピーできません。「AI用の依頼書を保存」でファイルを保存し、チャットに添付してください。",
        "Clipboard unavailable. Save the brief and attach it to your chat.",
      );
    }
  };
  get("agent-brief").onclick = () =>
    saveText(brief, briefFilename);
  get("example-json").onclick = () =>
    saveText(ASSETS.example, "template-example.json");
  get("cancel-add").focus();
}
