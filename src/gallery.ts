import { templates, template, originalCount } from "./templates.ts";
import { layout, projectJSON, type Project } from "./model.ts";
import { render, esc } from "./render.ts";
import { styles } from "./style.ts";
import { icon } from "./icons.ts";
import { dialogText } from "./dialog-locales.ts";
import { UI_LOCALES } from "./ui-locales.ts";

import { industries, japanese, type Industry } from "./japan.ts";
import {
  categories,
  addPanel,
  readLibrary,
  industryOptions,
  removePersonal,
  saveText,
} from "./template-library.ts";
const originalIndustries: Industry[] = [
  "general",
  "general",
  "event",
  "digital",
  "stay",
  "dining",
  "beauty",
  "clinic",
  "event",
  "learning",
  "general",
  "digital",
  "general",
  "public",
  "event",
  "digital",
  "store",
  "general",
  "digital",
  "event",
];
const catalog: Record<string, [number, string, string]> = {
  "Contact form": [1, "お問い合わせ", "contact general 窓口"],
  Minimal: [1, "シンプルな連絡フォーム", "minimal ミニマル"],
  Atelier: [2, "個展の内覧予約", "exhibition luxury 展示 高級"],
  Enterprise: [1, "法人向け商談", "business sales 企業 コーポレート"],
  "Coastal inn": [2, "宿泊予約", "hotel ホテル 旅館"],
  "Supper club": [2, "レストラン予約", "restaurant 飲食"],
  "Beauty studio": [2, "サロン予約", "salon 美容"],
  Clinic: [2, "来院予約", "medical 医療 病院 クリニック"],
  Conference: [3, "カンファレンス", "conference セミナー"],
  Academy: [3, "体験授業", "school 教育 スクール"],
  Careers: [4, "採用応募", "recruitment 求人"],
  Estimate: [1, "見積もり依頼", "quote 計算 見積"],
  Feedback: [5, "満足度調査", "rating 評価"],
  "Public facilities": [4, "施設利用申請", "public 行政 公共"],
  "Night shift": [3, "ライブ参加登録", "dark music 音楽 ダーク"],
  Onboarding: [4, "初回登録", "steps ステップ"],
  Newsletter: [4, "ニュースレター", "subscribe メルマガ LP"],
  Consent: [4, "同意書", "signature 署名"],
  Support: [1, "サポート窓口", "help 問合せ"],
  Workshop: [3, "陶芸ワークショップ", "craft 教室"],
};
const normalize = (s: string) => s.normalize("NFKC").toLowerCase().trim();
function entry(
  project: Project,
  industry: Industry,
  group: number,
  title: string,
  english: string,
  tags = "",
) {
  return {
    project,
    industry,
    group,
    title,
    english,
    text: normalize(
      [
        project.name,
        project.eyebrow,
        title,
        english,
        tags,
        project.title,
        project.intro,
        ...categories[group],
        ...industries[industry],
        project.theme.input,
        project.lang === "ja" ? "日本語 japanese" : project.lang === "en" ? "英語 english" : (UI_LOCALES.find(l => l.code === project.lang)?.nativeName || project.lang),
        project.lang,
        ...project.fields.map((f) => f.label),
      ].join(" "),
    ),
  };
}
const builtins = templates.map((p, i) => {
  if (i < originalCount) {
    const [group, title, tags] = catalog[p.name];
    return entry(p, originalIndustries[i], group, title, p.name, tags);
  }
  const r = japanese[i - originalCount];
  return entry(p, r.industry, r.group, r.name, r.en);
});

export function styledProject(current: Project, sample: Project): Project {
  return { ...current, theme: { ...sample.theme, logo: current.theme.logo } };
}

export function openGallery(
  modal: HTMLDialogElement,
  current: Project,
  locale: string | boolean,
  hills: string,
  apply: (next: Project) => void,
  tour = false,
  mine = false,
  initial?: number,
) {
  const ja = locale === "ja" || locale === true;
  const t = (en: string, jp: string) => dialogText(locale, en, jp);
  const library = tour ? { items: [], message: "" } : readLibrary();
  const index = [
    ...builtins,
    ...library.items.map(({ project, industry, group }) =>
      entry(project, industry, group, project.name, project.name),
    ),
  ];
  const name = (i: number) => (ja ? index[i].title : index[i].english);
  const reopen = (personal: boolean) =>
    openGallery(modal, current, locale, hills, apply, tour, personal);
  const order = index.map((_, i) => i);
  if (ja) order.sort((a, b) => rank(a) - rank(b));
  function rank(i: number) {
    if (i >= builtins.length) return 12;
    if (i < originalCount) return index[i].project.lang === "ja" ? 10 : 11;
    const featured = [
      "Hair salon",
      "Ryokan stay",
      "Celebration cakes",
      "Concert tickets",
    ].indexOf(index[i].english);
    if (featured !== -1) return featured - 4;
    // Show a cross-section of industries in the first row.
    return (i - originalCount) % 4;
  }
  const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
    modal.querySelector<T>(selector)!;
  const button = (id: string, label: string, ic = "") =>
    `<button type="button" id="${id}" aria-label="${label}" title="${label}">${ic ? icon(ic) : label}</button>`;
  modal.className = "wide catalog";
  modal.scrollTop = 0;
  modal.setAttribute("aria-labelledby", "catalog-title");
  modal.innerHTML = `
 <div class="catalog-head">
  <h2 id="catalog-title">${t("Templates", "テンプレート")}</h2>
  <button type="button" id="add-template" ${tour ? "hidden" : ""}>${t("+ Add template", "＋ テンプレート追加")}</button>
  <div class="search">${icon("search")}<input id="find-template" type="search" aria-label="${t("Search templates", "テンプレートを検索")}" placeholder="${t("Try hotel, quote, signature…", "ホテル、見積もり、署名など")}"></div>
  <button type="button" class="plain" data-act="close" aria-label="${t("Close", "閉じる")}">${icon("close")}</button>
  <div class="catalog-selects">
   <select id="industry" aria-label="${t("Industry", "業種")}"><option value="">${t("All industries", "すべての業種")}</option>${industryOptions(locale)}</select>
   <select id="language" aria-label="${t("Form language", "フォーム言語")}"><option value="">${t("All languages", "すべての言語")}</option>${UI_LOCALES.filter(l => l.code === "ja" || l.code === "en" || index.some(e => (e.project.lang as string) === l.code)).map(l => `<option value="${l.code}">${l.nativeName}</option>`).join("")}</select>
   <button id="my-templates" type="button" ${tour ? "hidden" : ""}>${t("My templates", "マイテンプレート")} · ${library.items.length}</button>
  </div>
  <div class="filters">${categories.map((c, i) => `<button type="button" data-group="${i}" aria-pressed="${!i}">${t(c[0], c[1])}</button>`).join("")}</div>
  <span id="result-count" role="status"></span>
 </div>
 <div class="catalog-list"><div id="library-note" role="status"></div><div class="gallery"></div>
 <div class="pages">${button("previous-page", t("Previous", "前へ"))}<span id="page-info"></span>${button("next-page", t("Next", "次へ"))}</div>
 <div id="no-results" hidden><p>${t("No templates match your search.", "条件に合うテンプレートがありません。")}</p>${button("clear-search", t("Clear filters", "絞り込みを解除"))}</div></div>
 <section class="sample-detail" hidden>
  <div class="sample-tools">${button("return-list", t("← Templates", "← 一覧"))}<strong id="sample-title"></strong>
    <div id="personal-tools">${button("backup", t("Save JSON", "JSONを保存"))}${button("remove-template", t("Delete", "削除"))}</div>
    <div class="group">${button("wide-view", t("Full width", "通常幅"), "desktop")}${button("phone-view", t("Phone", "スマホ幅"), "mobile")}</div>
    <button type="button" class="plain" data-act="close" aria-label="${t("Close", "閉じる")}">${icon("close")}</button>
  </div>
  <div class="sample-stage"><style id="sample-css"></style><div id="sample-form"></div></div>
  <div class="sample-bottom">
   <div class="group sample-mode">${button("whole", t("Template", "テンプレート全体"))}${button("theme-only", t("My fields", "今の項目で試す"))}</div>
   <span id="sample-notice"></span>
   ${button("apply-template", "")}
  </div>
 </section><div id="library-form" hidden></div><style id="thumb-styles"></style>`;
  const industry = get<HTMLSelectElement>("#industry"),
    language = get<HTMLSelectElement>("#language");
  const note = get("#library-note");
  if (library.message)
    note.textContent =
      library.message === "skipped"
        ? t(
            "Some saved templates could not be loaded.",
            "一部の保存済みテンプレートを読み込めませんでした。",
          )
        : t(
            "Browser storage is unavailable.",
            "ブラウザの保存機能が利用できません。",
          );
  else if (mine)
    note.textContent = t(
      "Your saved templates",
      "このブラウザに保存したテンプレート",
    );
  const personal = get("#my-templates"),
    add = get("#library-form");
  const head = get(".catalog-head"),
    list = get(".catalog-list"),
    detail = get(".sample-detail");
  const search = get<HTMLInputElement>("#find-template"),
    accept = get<HTMLButtonElement>("#apply-template");
  const stage = get(".sample-stage"),
    form = get("#sample-form");
  let group = 0,
    active = 0,
    styleOnly = false;
  const pressed = (el: HTMLElement, on: boolean) =>
    el.setAttribute("aria-pressed", String(on));
  let page = 0;
  const pageSize = 12;
  function filter(reset = true) {
    if (reset) page = 0;
    const words = normalize(search.value).split(/\s+/);
    const matches = order.filter((i) => {
      const e = index[i];
      return (
        (!mine || i >= builtins.length) &&
        (!group || group === e.group) &&
        (!industry.value || industry.value === e.industry) &&
        (!language.value || language.value === e.project.lang) &&
        words.every((w) => normalize(e.text + " " + t(...(categories[e.group] as [string, string])) + " " + t(...(industries[e.industry] as [string, string]))).includes(w))
      );
    });
    const pages = Math.ceil(matches.length / pageSize);
    const ids = matches.slice(page * pageSize, (page + 1) * pageSize);
    const grid = get(".gallery");
    grid.innerHTML = ids
      .map((i) => {
        const { project: p, industry } = index[i];
        return `<div class="template-card"><div class="thumb" style="--tone:${p.theme.accent};--scale:${p.theme.presentation === "side" ? 0.28 : 0.38}" inert aria-hidden="true"><div id="thumb${i}"></div></div><button type="button" data-sample="${i}">${esc(name(i))}</button><span class="card-meta">${t(...(industries[industry] as [string, string]))} · ${p.lang.toUpperCase()} · <span class="meta-count">${p.fields.filter((f) => !layout.includes(f.type)).length} ${t("fields", "項目")}</span></span>${icon("eye")}</div>`;
      })
      .join("");
    get("#thumb-styles").textContent = ids
      .map((i) => styles(index[i].project, "sample" + i, hills))
      .join("\n");
    for (const i of ids) {
      render(
        get("#thumb" + i),
        index[i].project,
        "sample" + i,
        true,
        "",
        false,
        hills,
      );
      get(`[data-sample="${i}"]`).onclick = () => show(i);
    }
    pressed(personal, mine);
    get("#result-count").textContent = matches.length + " / " + index.length;
    get("#no-results").hidden = !!matches.length;
    get(".pages").hidden = pages < 2;
    get("#page-info").textContent = page + 1 + " / " + pages;
    get<HTMLButtonElement>("#previous-page").disabled = !page;
    get<HTMLButtonElement>("#next-page").disabled = page + 1 >= pages;
    modal
      .querySelectorAll<HTMLElement>("[data-group]")
      .forEach((el) => pressed(el, Number(el.dataset.group) === group));
    list.scrollTop = 0;
  }
  get("#previous-page").onclick = () => {
    page--;
    filter(false);
  };
  get("#next-page").onclick = () => {
    page++;
    filter(false);
  };
  industry.onchange = language.onchange = () => filter();
  personal.onclick = () => {
    mine = !mine;
    note.textContent = "";
    group = 0;
    search.value = industry.value = language.value = "";
    filter();
    if (mine && !library.items.length)
      note.textContent = t(
        "Choose Add template to save your first form.",
        "「テンプレート追加」で最初の見本を保存できます。",
      );
  };
  get("#add-template").onclick = () => {
    if (tour) return;
    head.hidden = list.hidden = true;
    add.hidden = false;
    add.scrollTop = 0;
    modal.setAttribute("aria-labelledby", "add-title");
    addPanel(add, current, locale, (saved) => {
      if (saved) {
        reopen(true);
        return;
      }
      returnFromAdd();
    });
  };
  function returnFromAdd() {
    head.hidden = list.hidden = false;
    add.hidden = true;
    add.replaceChildren();
    modal.setAttribute("aria-labelledby", "catalog-title");
    get("#add-template").focus();
  }
  search.oninput = () => filter();
  modal.querySelectorAll<HTMLElement>("[data-group]").forEach(
    (el) =>
      (el.onclick = () => {
        group = Number(el.dataset.group);
        filter();
      }),
  );
  get("#clear-search").onclick = () => {
    group = 0;
    mine = false;
    note.textContent = "";
    industry.value = language.value = "";
    search.value = "";
    filter();
    search.focus();
  };
  function mode(only: boolean) {
    styleOnly = only;
    const p = only
      ? styledProject(current, index[active].project)
      : index[active].project;
    pressed(get("#whole"), !only);
    pressed(get("#theme-only"), only);
    const label = only
      ? t("Apply design", "デザインだけ反映")
      : t("Replace form", "フォームを置き換え");
    accept.textContent = label;
    accept.setAttribute("aria-label", label);
    accept.title = label;
    get("#sample-notice").textContent = only
      ? t(
          "Keeps your fields, logo and settings. Replaces the theme, cover and custom CSS.",
          "項目・ロゴ・設定を残し、テーマ・カバー・カスタムCSSを更新します。",
        )
      : t(
          "Replaces all fields and settings. You can undo this.",
          "項目と設定をすべて置き換えます。元に戻す操作が使えます。",
        );
    get("#sample-css").textContent = styles(p, "trial", hills);
    render(form, p, "trial", false, "", false, hills);
    stage.scrollTop = 0;
  }
  get("#whole").onclick = () => {
    if (styleOnly) mode(false);
  };
  get("#theme-only").onclick = () => {
    if (!styleOnly) mode(true);
  };
  function resize(phone: boolean) {
    form.style.maxWidth = phone ? "375px" : "100%";
    pressed(get("#phone-view"), phone);
    pressed(get("#wide-view"), !phone);
  }
  get("#phone-view").onclick = () => resize(true);
  get("#wide-view").onclick = () => resize(false);
  function back() {
    modal.setAttribute("aria-labelledby", "catalog-title");
    head.hidden = list.hidden = false;
    detail.hidden = true;
    form.replaceChildren();
    get("#sample-css").textContent = "";
    get(`[data-sample="${active}"]`).scrollIntoView({ block: "nearest" });
    get(`[data-sample="${active}"]`).focus({ preventScroll: true });
  }
  get("#return-list").onclick = back;
  modal.oncancel = (e) => {
    if (!add.hidden) {
      e.preventDefault();
      returnFromAdd();
      return;
    }
    if (!detail.hidden) {
      e.preventDefault();
      back();
    }
  };
  accept.onclick = () =>
    apply(
      styleOnly
        ? styledProject(current, index[active].project)
        : active < builtins.length
          ? template(active)
          : structuredClone(index[active].project),
    );
  function show(i: number) {
    active = i;
    head.hidden = list.hidden = true;
    detail.hidden = false;
    const item = library.items[i - builtins.length];
    get("#personal-tools").hidden = !item;
    get("#backup").onclick = () => {
      if (item) saveText(projectJSON(item.project), "template.json");
    };
    get("#remove-template").onclick = () => {
      if (
        !item ||
        !window.confirm(
          t("Delete this saved template? ", "この見本を削除しますか？ ") +
            name(i),
        )
      )
        return;
      try {
        removePersonal(item);
        reopen(true);
      } catch {
        get("#sample-notice").textContent = t(
          "Delete failed.",
          "削除できませんでした。",
        );
      }
    };
    get(".sample-tools strong").textContent = name(i);
    modal.setAttribute("aria-labelledby", "sample-title");
    resize(false);
    mode(false);
    get("#return-list").focus();
  }
  if (initial !== undefined) search.value = index[initial].project.name;
  filter();
  if (!modal.open) modal.showModal();
  if (initial !== undefined) show(initial);
  else if (innerWidth > 740) search.focus();
  else get("[data-act=close]").focus();
}
