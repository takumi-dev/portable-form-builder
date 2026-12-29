import catalog from "./photography.json" with { type: "json" };
import { templates } from "./templates.ts";
import { render } from "./render.ts";
import { styles } from "./style.ts";
import { UI_LOCALES, type Locale, isUiLocale } from "./ui-locales.ts";
const items = Object.entries(catalog).map(([name, [slug]]) => ({
  project: templates.find((p) => p.name === name)!,
  slug,
}));
const get = <T extends HTMLElement = HTMLElement>(sel: string) =>
  document.querySelector<T>(sel)!;
const jump = get<HTMLSelectElement>("#jump"),
  phone = get("#phone");
const requestedUi = new URLSearchParams(location.search).get("ui");
let locale: Locale = isUiLocale(requestedUi) ? requestedUi : "ja";
const ui = get<HTMLSelectElement>("#lang");
ui.replaceChildren(...UI_LOCALES.map(entry => {
  const option = new Option(entry.nativeName, entry.code);
  option.lang = entry.code;
  return option;
}));
const text = {
  en: ["Photo templates", "Open in builder ↗", "Try a form", "Template", "Previous", "Next", "Phone", "Nothing is sent or saved. Switching forms clears your input. Template text stays in its original language.", "Guide language"],
  ja: ["写真付きテンプレート", "ビルダーで開く ↗", "フォームを試す", "テンプレート", "前へ", "次へ", "スマホ幅", "入力内容は保存・送信されません。フォームを切り替えると入力が消えます。テンプレートの本文は元の言語です。", "表示言語"],
  "zh-Hans": ["照片模板", "在编辑器中打开 ↗", "试用表单", "模板", "上一个", "下一个", "手机", "内容不会发送或保存。切换表单会清除输入，模板文字保留原语言。", "显示语言"],
  "zh-Hant": ["照片範本", "在編輯器中開啟 ↗", "試用表單", "範本", "上一個", "下一個", "手機", "內容不會傳送或儲存。切換表單會清除輸入，範本文字保留原語言。", "顯示語言"],
  ko: ["사진 템플릿", "편집기에서 열기 ↗", "양식 미리 보기", "템플릿", "이전", "다음", "모바일", "내용을 전송하거나 저장하지 않습니다. 양식을 바꾸면 입력 내용이 지워지며 템플릿 문구는 원래 언어로 유지됩니다.", "표시 언어"],
  es: ["Plantillas con fotos", "Abrir en el editor ↗", "Probar un formulario", "Plantilla", "Anterior", "Siguiente", "Móvil", "No se envía ni se guarda nada. Cambiar de formulario borra lo introducido. El texto de la plantilla conserva su idioma original.", "Idioma de la guía"],
  fr: ["Modèles avec photos", "Ouvrir dans l’éditeur ↗", "Essayer un formulaire", "Modèle", "Précédent", "Suivant", "Mobile", "Rien n’est envoyé ni enregistré. Changer de formulaire efface la saisie. Le texte du modèle reste dans sa langue d’origine.", "Langue d’affichage"],
  de: ["Fotovorlagen", "Im Editor öffnen ↗", "Formular ausprobieren", "Vorlage", "Zurück", "Weiter", "Mobil", "Nichts wird gesendet oder gespeichert. Ein Formularwechsel löscht die Eingaben. Der Vorlagentext bleibt in der Originalsprache.", "Anzeigesprache"],
  "pt-BR": ["Modelos com fotos", "Abrir no editor ↗", "Experimentar um formulário", "Modelo", "Anterior", "Próximo", "Celular", "Nada é enviado ou salvo. Trocar de formulário apaga os dados digitados. O texto do modelo permanece no idioma original.", "Idioma de exibição"],
} satisfies Record<Locale, string[]>;
const title = (i: number) => locale === "ja" ? items[i].project.title : items[i].project.eyebrow!;
let current = locale === "ja" ? 0 : Math.max(0, items.findIndex(x => x.project.lang === "en"));
let shortcuts: {button: HTMLButtonElement; i: number}[] = [];
function editLink() {
  get<HTMLAnchorElement>("#edit").href = "index.html?template=" + items[current].slug + "&ui=" + encodeURIComponent(locale);
}
function language() {
  const labels = text[locale];
  document.documentElement.lang = locale;
  ui.value = locale;
  ui.setAttribute("aria-label", labels[8]);
  document.title = "Portable Form · " + labels[0];
  jump.replaceChildren(...items.map((_, i) => new Option(title(i), String(i))));
  jump.selectedIndex = current;
  get("#featured").replaceChildren();
  const featured = locale === "ja" ? ["hair-salon", "ryokan-stay", "celebration-cakes", "concert-tickets"] : ["enterprise", "coastal-inn", "beauty-studio", "conference"];
  shortcuts = featured.map(slug => {
    const i = items.findIndex(x => x.slug === slug);
    const button = document.createElement("button"), thumb = document.createElement("img"), caption = document.createElement("span");
    thumb.src = items[i].project.theme.image; thumb.alt = "";
    caption.textContent = title(i);
    button.append(thumb, caption);
    button.setAttribute("aria-label", title(i));
    button.setAttribute("aria-pressed", String(i === current));
    button.onclick = () => show(i);
    get("#featured").append(button);
    return {button,i};
  });
  get(".page-title").textContent = labels[0];
  get("#edit").textContent = labels[1];
  get("nav h1").textContent = labels[2];
  jump.setAttribute("aria-label", labels[3]);
  get("#prev").setAttribute("aria-label", labels[4]);
  get("#next").setAttribute("aria-label", labels[5]);
  phone.textContent = labels[6];
  get("nav small").textContent = labels[7];
  editLink();
}
function show(index: number) {
  current = (index + items.length) % items.length;
  const { project } = items[current];
  jump.selectedIndex = current;
  get("#count").textContent = String(current + 1).padStart(2, "0") + " / " + items.length;
  for (const {button, i} of shortcuts) button.setAttribute("aria-pressed", String(i === current));
  editLink();
  get("#sheet").textContent = styles(project, "lookbook", "");
  render(get("#example"), project, "lookbook");
}
ui.onchange = () => {
  if (!isUiLocale(ui.value)) return;
  locale = ui.value;
  try { const url = new URL(location.href); url.searchParams.set("ui", locale); history.replaceState(null, "", url.href); } catch {}
  language();
};
phone.onclick = () =>
  phone.setAttribute(
    "aria-pressed",
    String(get("#preview").classList.toggle("phone")),
  );
get("#prev").onclick = () => show(current - 1);
get("#next").onclick = () => show(current + 1);
jump.onchange = () => show(jump.selectedIndex);
language();
show(current);
