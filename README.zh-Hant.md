# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · 繁體中文 · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[開啟線上表單編輯器](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hant)**

[官方網站](https://takumi-dev.github.io/portable-form-builder/site/?lang=zh-Hant) · [試用網頁內嵌表單](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hant) · [圖文使用手冊](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hant.html)

您可以直接在此線上展示中建立表單、預覽效果，並下載安裝用的 ZIP 檔案。無需在電腦安裝軟體。

**自由設計，完整匯出，自主部署。**

在瀏覽器中建立聯絡表單、預約表單、申請及多步驟問卷。完成後可安裝至自己的網站或虛擬主機，也可將表單顯示在既有網頁中。

不需註冊帳號，就能使用從設計到匯出的所有功能，沒有匯出次數限制或強制品牌標誌。

## 在自己的電腦上使用編輯器（下載版）

除了直接使用線上版，也可以將編輯器下載到自己的電腦使用。

1. [下載已建置、可直接使用的 ZIP](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip)。
2. 解壓縮下載的 ZIP 檔案。
3. 連按兩下解壓縮資料夾內的 `index.html`，以瀏覽器開啟。

不需安裝 Node.js、npm 或輸入命令。此 ZIP 是編輯器本身；完成表單後的安裝用 ZIP 則需從編輯器的 **匯出** 功能另外下載。

## 可以做什麼

- **自由設計。** 調整欄位位置、間距、字型、配色及響應式版面，從 84 個範本開始，也可以[新增、匯入並儲存自己的範本](https://takumi-dev.github.io/portable-form-builder/site/templates/zh-Hant.html)，重複使用。
- **嵌入既有網站。** 將完成的表單做為獨立頁面使用，或顯示在既有網站的頁面中。[安裝與嵌入說明](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hant.html)。
- **由您掌控資料。** 安裝表單後，您可透過電子郵件接收回覆，也可以將回覆儲存至 MySQL 資料庫、CSV 檔案或 SQLite。表單部署在自己管理的伺服器上，妥善設定安全措施後即可自行管理資料。
- 支援條件欄位、計算、確認畫面、附件、資料儲存及郵件通知，無匯出次數限制或強制品牌標記。
- 編輯器介面語言與表單執行階段語言是獨立設定，均可選擇英文、日文、簡體中文、繁體中文、韓文、西班牙文、法文、德文和巴西葡萄牙文，共 9 種語言。變更介面語言不會自動翻譯您編寫的欄位、提示或既有範本。安裝及郵件設定精靈也支援這 9 種語言。

## 介面預覽（以下為英文版畫面）

![桌面表單編輯器](docs/images/editor-en.png)

| 手機預覽 | 部署 ZIP 匯出 | 初次設定 |
| --- | --- | --- |
| ![行動裝置預覽](docs/images/mobile-en.png) | ![ZIP 匯出設定](docs/images/export-en.png) | ![伺服器初次設定精靈](docs/images/setup-en.png) |

正式收集回覆之前，請在自己的部署環境中確認 HTTPS、私有儲存、防濫用措施及郵件送達。不要在編輯器或專案 JSON 中儲存密碼、金鑰或其他敏感資訊。

[從建立表單到發布](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hant.html) · [編輯器操作手冊](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hant.html) · [個人資料與安全](https://takumi-dev.github.io/portable-form-builder/site/security/zh-Hant.html)

[郵件設定與避免垃圾郵件的指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hant)

## 在現有網頁中僅顯示輸入項目

在匯出畫面開啟「嵌入現有頁面」，選擇 **僅顯示輸入項目（無外框）**。表單標題、封面、背景、外框及陰影會隱藏，保留網站背景。表單使用頁面可用寬度，並繼承基本字型。問題標籤、輸入項目、送出按鈕、驗證和確認畫面均保留，輸入項目及按鈕色彩維持表單設定。

如果也想顯示表單標題、封面和外框，請選擇保留完整表單設計。獨立頁面不受影響。

[在實際範例中切換兩種顯示效果](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hant)

| 僅顯示輸入項目（無外框） | 完整表單設計 |
| --- | --- |
| ![僅顯示輸入項目（無外框）](docs/images/embedded-fields-en.png) | ![完整表單設計](docs/images/embedded-design-en.png) |

## 範本

內建 84 個可編輯的起點，其中 80 個附有照片。可依產業、用途與表單語言篩選，先預覽再套用設計或取代整份表單。範本保留原始語言，修改其中的文字即可符合目標讀者。

**[互動式範本圖庫](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=zh-Hant)** · [照片和範本編輯說明](https://takumi-dev.github.io/portable-form-builder/site/templates/zh-Hant.html)

![範本瀏覽器](docs/images/templates-en.png)

| 企業諮詢 | 研討會報名 |
| --- | --- |
| ![企業諮詢表單範本](docs/images/template-1-en.png) | ![研討會報名表單範本](docs/images/template-2-en.png) |

## 開始使用

1. [開啟線上表單編輯器](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hant)，選擇範本或建立新表單。
2. 新增、選取並修改問題，設定名稱、寬度、必填欄位、樣式和配色。預覽不同螢幕尺寸以及確認畫面。預覽不會送出真實回覆。
3. 將專案 JSON 儲存在電腦中，以便日後再次編輯。再透過「匯出」直接下載部署 ZIP。
4. 在主機新建資料夾，上傳 ZIP 解壓縮後的全部內容。使用 PHP 版時，將匯出時顯示的安裝金鑰妥善儲存在電腦中。帶著安裝金鑰開啟設定畫面，選擇回覆的儲存和郵件通知方式，確認可以安全接收回覆時再公開表單。

**[查看完整操作手冊](https://takumi-dev.github.io/portable-form-builder/site/guide/zh-Hant.html)** · **[逐步安裝與發布表單](https://takumi-dev.github.io/portable-form-builder/site/install/zh-Hant.html)**

## 已測試環境

開發期間已在下列環境中驗證功能：

- **螢幕尺寸與瀏覽器：** 在 Mac 上使用 Chrome、Firefox 及 Safari 檢查電腦與手機螢幕寬度的顯示效果。自動化測試也使用 Chromium、Firefox 和 WebKit。
- **網站代管：** 在支援 HTTPS 的共享主機上安裝表單，並驗證 PHP 8.2–8.5、Apache 及 nginx/PHP-FPM 環境。
- **儲存回覆：** CSV 檔案、SQLite、MySQL 和 MariaDB 資料庫。
- **嵌入既有網站：** 一般 HTML 網頁、WordPress、Bootstrap 及 Tailwind。
- **原始碼建置（開發者專用）：** Node.js 22.23.4 和 26.15.1 的建置及自動化測試均已通過，GitHub Actions 中也驗證了 24 版本。詳情請參閱[開發者指南](docs/LOCAL.zh-Hant.md)。

正式收集回覆之前，請先在自己的網站上安裝表單，測試送出及電子郵件接收等功能。

遇到問題請在 [Issue](https://github.com/takumi-dev/portable-form-builder/issues) 提供瀏覽器、PHP 版本及重現步驟，不要附上真實回覆或憑證。安全漏洞請依[安全說明](https://takumi-dev.github.io/portable-form-builder/site/security/zh-Hant.html)私下回報。

## 開發者資料

<details>
<summary>本機執行、部署與嵌入、技術規格及測試</summary>

### 從原始碼建置（開發者專用）

若要修改原始碼並自行建置編輯器，請依下列步驟操作。直接使用下載版無須進行這些步驟。

1. 在 [GitHub 儲存庫](https://github.com/takumi-dev/portable-form-builder)選擇 Code → Download ZIP 並解壓縮原始碼，或執行 `git clone https://github.com/takumi-dev/portable-form-builder.git`。
2. 從 [Node.js 官方網站](https://nodejs.org/)安裝 LTS（長期支援）版本，通常會一併安裝 npm。
3. 開啟終端機（Windows 可使用 PowerShell），確認安裝是否成功：

   ```sh
   node -v
   npm -v
   ```

4. 在終端機切換至含有 `package.json` 的專案資料夾，依序執行：

   ```sh
   npm ci
   npm run build
   ```

5. 建置完成後，在瀏覽器開啟產生的 `dist/index.html`，或透過 HTTPS 提供 `dist/`。

### 部署與嵌入

將解壓縮的表單放在既有網站同源的 HTTPS 路徑，例如 `contact/`。在 HTML 主體中（不可在另一個表單內部）加入：

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

可用 `data-mode="shadow"` 隔離宿主網站的 CSS，或是使用 iframe。靜態 API 模式送出 multipart/form-data；您的伺服器須負責驗證、防濫用、速率限制、資料儲存及通知。請勿將 API 金鑰放在 URL 中。

### 技術規格及授權

[執行階段契約](docs/CONTRACT.zh-Hant.md) · [版本 1 JSON 結構](src/schema.json) · [範本製作規則（開發者專用）](docs/TEMPLATE-AGENT.zh-Hant.md) · [第三方授權](docs/THIRD-PARTY.zh-Hant.md) · [更新紀錄](CHANGELOG.zh-Hant.md)

專案自身程式碼採用 MIT 授權。第三方元件仍遵循各自的授權（例如隨附的 PHPMailer 使用 LGPL-2.1）；再散布時須保留適用的授權及版權聲明。 [MIT](LICENSE) · [PHPMailer](vendor/mail/LICENSE)

[本機預覽、Docker 與測試步驟](docs/LOCAL.zh-Hant.md)

</details>

在 npm 專案中執行 `npm install portable-form-builder`，再用瀏覽器開啟 `node_modules/portable-form-builder/dist/index.html`。無需建置；此套件提供預先建置的瀏覽器檔案，而非 JavaScript 匯入 API。
