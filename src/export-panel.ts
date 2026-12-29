import { buildZip, save, snippet } from "./export.ts";
import type { Project } from "./model.ts";
import { icon } from "./icons.ts";
import { dialogText } from "./dialog-locales.ts";
import { normalizeUiLocale } from "./ui-locales.ts";

export function exportPanel(
  modal: HTMLDialogElement,
  project: Project,
  locale: string | boolean,
  tour: boolean,
) {
  const localeCode = normalizeUiLocale(typeof locale === "boolean" ? (locale ? "ja" : "en") : locale);
  const t = (jp: string, en: string) => dialogText(locale, en, jp);
  const root = document.createElement("div");
  root.className = "delivery";
  const get = <T extends HTMLElement = HTMLElement>(id: string) =>
    root.querySelector<T>("#" + id)!;
  const guide = (api: boolean) =>
    "install.html?ui=" + localeCode + (api ? "#api" : "");
  const link = (api: boolean) =>
    `<a class="install-link" href="${guide(api)}" target="_blank" rel="noopener noreferrer">${t("設置の流れを詳しく見る", "Open installation guide")} ↗</a>`;
  const methods = [
    ["fields", "入力欄だけ（外枠なし・おすすめ）", "Fields only (no outer frame)"],
    ["namespace", "フォーム全体のデザインを維持", "Keep the full form design"],
    ["inherit", "サイトの文字設定に合わせる", "Use site typography"],
    [
      "shadow",
      "ページのCSSの影響を抑える（Shadow DOM）",
      "Isolate styles with Shadow DOM",
    ],
    ["iframe", "別のページとして表示（iframe）", "Display in an iframe"],
    ["php", "PHPから読み込む（include）", "Include from PHP"],
  ];
  root.innerHTML = `
 <div id="choices">
 <label><span>${t("回答をどこで受け取りますか？", "Where will responses go?")}</span>
 <select id="package">
 <option value="php">${t("レンタルサーバーに設置（PHP）", "Web hosting · PHP")}</option>
 <option value="api">${t("自分で用意した送信先を使う（外部API）", "My own endpoint · External API")}</option>
 </select></label>
 <p id="host-help">${t("サーバーに回答を保存したり、メールで通知を受け取れます。PHP 8.2以上とHTTPS、公開フォルダの外に書き込める環境が必要です。", "Save responses or send email on your own host. Requires PHP 8.2+, HTTPS and writable private storage above the web root.")}</p>
 <label id="endpoint" hidden><span>${t("回答を受け取るURL", "Submission URL")}</span><input id="url" type="url" autocomplete="off" placeholder="https://example.org/forms">
 <small>${t("URLは公開されます。パスワードや秘密のキーは入力しないでください。保存・通知は送信先で設定します。", "The URL is public. Keep secrets out. Your endpoint handles storage and notifications.")}</small></label>
 <div class="route"><strong>${t("設置の流れ", "How it works")}</strong>
 <ol id="steps"></ol>${link(false)}</div>
 <p id="tour-note" hidden>${t("画面見本です。ZIPの保存はビルダー本体から行えます。", "Preview only. Use the builder to download a ZIP.")}</p>
 <button class="full primary" type="button" data-act="zip" id="download">${icon("file")}${t("設置用ZIPを保存", "Download ZIP")}</button>
 <p id="zip-error" role="alert" hidden></p>
 </div>
 <div id="setup" hidden></div>
 <details id="embed-options">
 <summary>${t("既存ページに埋め込む（任意）", "Embed in an existing page (optional)")}</summary>
 <p>${t("フォームを単独のページで使う場合、ここは不要です。ページの途中に表示するときだけ設定します。", "Skip this for a standalone form. Use it to insert the form into another page.")}</p>
 <label><span>${t("表示方法", "Display mode")}</span><select id="mode">${methods.map(([id, jp, en]) => `<option value="${id}">${t(jp, en)}</option>`).join("")}</select></label>
 <p id="mode-help">${t("入力欄だけを選ぶと、フォームのタイトル・カバー・外枠・背景・影を表示せず、既存サイトの中に自然に配置できます。質問のラベル、入力欄、送信ボタンはそのままです。単独のフォームページには影響しません。", "Fields only hides the form title, cover, outer border, background and shadow. Question labels, inputs and submit button remain. The standalone form page is unchanged.")}</p>
 <label><span>${t("フォームを置くフォルダへのパス", "Path to the form folder")}</span><input id="path" spellcheck="false" value="./contact/"></label>
 <p>${t("元のページと同じ階層に contact フォルダを作る例です。末尾に / を付けます。", "This example places the contact folder next to the page. Include the trailing slash.")}</p>
 <textarea id="code" readonly spellcheck="false" aria-label="${t("埋め込みコード", "Embed code")}"></textarea>
 <p id="path-error" role="alert" hidden></p>
 <button id="copy-code" type="button">${t("コードをコピー", "Copy code")}</button>
 <p>${t("ZIPの中身を転送してから、HTMLの本文（body）の表示したい場所に貼り付けます。headやほかのフォームの中には置かないでください。", "Upload the extracted files, then paste the snippet at the desired position inside the page body, not the head or another form.")}</p>
 </details>
 <div role="status" id="copy-result"></div>`;
  modal.append(root);
  const pack = get<HTMLSelectElement>("package"),
    mode = get<HTMLSelectElement>("mode"),
    path = get<HTMLInputElement>("path"),
    url = get<HTMLInputElement>("url");
  const code = get<HTMLTextAreaElement>("code"),
    copy = get<HTMLButtonElement>("copy-code"),
    download = get<HTMLButtonElement>("download"),
    setup = get("setup");
  let busy = false;
  const isApi = () => pack.value === "api";
  function update() {
    const api = isApi();
    get("host-help").hidden = api;
    get("endpoint").hidden = !api;
    get("zip-error").hidden = true;
    get("copy-result").textContent = "";
    mode.querySelector<HTMLOptionElement>('[value="php"]')!.disabled = api;
    if (api && mode.value === "php") mode.value = "fields";
    get("steps").innerHTML = (
      api
        ? [
            t("回答を受け取るURLを入力する", "Enter your endpoint URL"),
            t(
              "ZIPを展開し、中身をサイトに転送する",
              "Extract and upload the files",
            ),
            t(
              "index.html から送信し、受信側で確認する",
              "Test index.html and check your endpoint",
            ),
          ]
        : [
            t(
              "ZIPを保存し、表示されるキーを控える",
              "Download the ZIP and keep the setup key",
            ),
            t(
              "ZIPを開き、中身をサーバーに転送する",
              "Extract and upload the files to your host",
            ),
            t(
              "setup.php で初期設定し、テストする",
              "Open setup.php and test the form",
            ),
          ]
    )
      .map((s) => "<li>" + s + "</li>")
      .join("");
    root.querySelector<HTMLAnchorElement>(".route a")!.href = guide(api);
    try {
      code.value = snippet(path.value, mode.value, api);
    } catch {
      code.value = "";
    }
    get("path-error").hidden = !!code.value;
    get("path-error").textContent = t(
      "末尾が / のパスを入力してください。PHPでは ./contact/ のような相対パスを使います。",
      "End the folder with /. For PHP, use a relative path like ./contact/.",
    );
    copy.disabled = !code.value;
  }
  for (const el of [pack, mode, path, url]) el.oninput = el.onchange = update;
  update();
  async function copyValue(
    input: HTMLTextAreaElement | HTMLInputElement,
    output: HTMLElement,
  ) {
    try {
      await navigator.clipboard.writeText(input.value);
      output.textContent = t("コピーしました。", "Copied.");
    } catch {
      input.focus();
      input.select();
      output.textContent = t(
        "選択した文字を手動でコピーしてください。",
        "Copy the selected text manually.",
      );
    }
  }
  copy.onclick = () => copyValue(code, get("copy-result"));
  download.disabled = tour;
  get("tour-note").hidden = !tour;
  download.onclick = async () => {
    if (busy || tour) return;
    update();
    const error = get("zip-error");
    if (!code.value) {
      get<HTMLDetailsElement>("embed-options").open = true;
      path.focus();
      return;
    }
    const api = isApi();
    if (api) {
      try {
        const target = new URL(url.value);
        if (
          target.protocol !== "https:" ||
          target.username ||
          target.password ||
          target.hash ||
          !url.value.startsWith("https://")
        )
          throw Error();
      } catch {
        error.textContent = t(
          "回答を受け取る https:// から始まるURLを入力してください。ログイン情報や # は使えません。",
          "Enter an HTTPS URL without login details or a fragment.",
        );
        error.hidden = false;
        url.focus();
        return;
      }
    }
    busy = true;
    for (const el of [download, mode, pack, path, url]) el.disabled = true;
    try {
      const archive = await buildZip(
        project,
        api ? url.value : null,
        mode.value,
        localeCode,
      );
      if (!modal.open || !modal.contains(root)) return;
      const again = () => save(archive.bytes, "portable-form.zip");
      again();
      get("choices").hidden = true;
      path.disabled = false;
      setup.innerHTML = `<h3 tabindex="-1">${t("設置用ZIPを作成しました", "Your ZIP is ready")}</h3>
 <p>${t("ブラウザのダウンロード履歴で portable-form.zip を確認してください。この時点ではまだサイトに公開されていません。", "Look for portable-form.zip in your browser downloads. Your form is not online yet.")}</p>
 ${
   api
     ? `<p>${t("ZIPを展開して中身を転送し、index.html からテストします。外部API版にセットアップキーはありません。", "Extract, upload and test index.html. No setup key is needed for the API version.")}</p>`
     : `
 <div class="route">
 <label for="setup-key">${t("閉じる前にセットアップキーを控えてください", "Save this setup key before closing")}</label>
 <input id="setup-key" type="password" readonly autocomplete="off">
 <div class="key-tools"><button type="button" id="reveal">${t("表示", "Show")}</button><button type="button" id="copy-key">${t("キーをコピー", "Copy key")}</button></div>
 <div id="key-status" role="status"></div>
 <p>${t("このZIP専用のキーです。パスワード管理アプリなどに保管し、サーバーには転送しません。ZIPを作り直すとキーが変わります。", "Keep this key privately, separate from the server. Each new export uses a different key.")}</p>
 </div>
 <p>${t("次に、ZIPを展開し、中身を新しい contact フォルダに転送します。サイトの /contact/setup.php を開き、控えたキーを入力します。", "Next, upload the extracted contents into a new contact folder and enter the key at /contact/setup.php on your site.")}</p>`
 }
 ${link(api)}
 <button id="again" type="button" class="full">${t("同じZIPをもう一度保存", "Download this ZIP again")}</button>`;
      setup.hidden = false;
      get("again").onclick = again;
      if (!api) {
        const key = get<HTMLInputElement>("setup-key");
        key.value = archive.secret;
        get("reveal").onclick = () => {
          key.type = key.type === "password" ? "text" : "password";
          get("reveal").textContent =
            key.type === "password" ? t("表示", "Show") : t("隠す", "Hide");
        };
        get("copy-key").onclick = () => copyValue(key, get("key-status"));
      }
      setup.querySelector("h3")!.focus();
      modal.scrollTop = 0;
    } catch {
      error.textContent = t(
        "ZIPを作成できませんでした。HTTPSまたはローカルのビルダーで開き、ダウンロードが許可されているか確認してください。",
        "Could not create ZIP. Open the builder locally or over HTTPS and allow downloads.",
      );
      error.hidden = false;
      busy = false;
      for (const el of [download, mode, pack, path, url]) el.disabled = false;
    }
  };
}
