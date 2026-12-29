# 本地檢查（開發者專用）

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · 繁體中文 · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## 查看編輯器

### 檔案與預覽

- 打開 `dist/collection.html` 比較照片範本，同時保留旁邊的 index.html 以便使用建構工具連結。
- 打開 `dist/gallery.html` 可以在獨立框架中瀏覽桌面編輯器、範本、手機預覽、兩種郵件方式、郵件指南、匯出和安裝指南。
- 使用 `dist/index.html` 進行編輯、匯出和儲存設計。
- 在頂部切換編輯器語言不會改變表單語言。
- 標準執行階段操作控件和消息使用獨立的表單語言，使用者自定義文字不會翻譯。
- `dist/setup-preview.html` 為示例設定，無真實金鑰、不接受密碼、也無法儲存或傳送郵件。

### 啟動和停止編輯器

僅開發時需要 Node.js、npm 和 unzip。使用網頁版構建器或部署匯出的表單不需要 Node.js。

- **全部自動測試的依賴條件（目前鎖定檔案）：** 22.x 中的 Node.js 22.22.2 及以上、24.x 中的 24.15.0 及以上，或 26.0.0 及以上。此範圍由 DOM 測試依賴決定。
- **實際驗證版本：** Node 22.23.4 和 26.15.1（建置、模型和 DOM 測試、網站產生）。Node 22.18.0 只通過了建置和模型測試；不符合 DOM 測試的依賴條件。
- CI 在各 PHP 版本的檢查中使用 Node 24，並另外使用 Node 22 和 26 檢查建置、自動測試和網站產生。不必固定為特定版本。

新檢出的倉庫請執行：

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- 打開[建構工具](http://127.0.0.1:4173/?ui=zh-Hant)、[畫面演示](http://127.0.0.1:4173/gallery.html?ui=zh-Hant)或[設定預覽](http://127.0.0.1:4173/setup-preview.html?ui=zh-Hant)。
- 使用 `docker compose stop editor` 停止本機編輯器。
- 如果 Docker 無法分配網路，可改用 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`。
- HTTP 連接埠綁定至回環，僅提供 dist 資料夾。

## 執行發佈前檢查

- 使用已安裝上述依賴、Docker Compose 和匹配的 Playwright 瀏覽器的開發電腦。
- 每個 Playwright 版本僅需首次執行一次瀏覽器安裝命令。
- 可能需要下載容器映像和瀏覽器。

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### 發佈檢查內容

- 該命令會構建編輯器、驗證專案檔案、創建新的測試 ZIP、檢查 Compose、執行隔離的 PHP CLI 與 HTTPS/SMTP 測試容器、啟動三種瀏覽器引擎，並檢查全部 84 個靜態 ZIP 在兩種視口尺寸的顯示。
- 還執行下述 nginx/FPM、PHP include、有限併發、框架及 WordPress 檢查。
- MySQL 需要指定未使用的私人 Docker 子網（例如核對宿主和 Docker 的路由後執行 `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`），並先快取所需 MySQL、Apache 映像。
- 任何一步失敗或跳過，命令均以非零狀態退出，獨立的測試仍會繼續。
- 僅階段名稱與結果寫入 `.tmp/verification.json`。
- 瀏覽器截圖寫入 `.tmp/screens/`。
- 300 欄位的瀏覽器匯入／ZIP 測試也記錄耗時及大小。
- 僅使用本次執行的圖片。
- 其餘 `.tmp/` 保持私人狀態，因為包含臨時設定金鑰。
- 全部通過後仍需目視檢查，並分別驗證代管環境和郵件。

## 測試 PHP 匯出

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### PHP CLI 與 HTTPS 測試

- DOM 測試在此之前於 .tmp 創建壓縮包並解壓。
- PHP 8.4 CLI 容器讀取這一匯出結果、檢查 PHP 語法、用 CSV 和 SQLite 模擬設定及送出，構建包含兩種 SMTP 加密方式的郵件，並向隔離測試接收器傳遞本機郵件。
- 不會呼叫外部郵件服務。
- 額外 verify-http 測試會通過 HTTPS 提供真實 ZIP，使用合成認證資料驗證本機郵件捕獲及通過證書驗證的 SMTP STARTTLS/SMTPS。
- 不會涉及真實服務商或公開接收端。
- 首次獲取映像需要連網。

### 不使用 Docker 的測試

- 不使用 Docker 執行相同請求測試時，使用帶有 mbstring、fileinfo、sessions、pdo_sqlite 和 proc_open 的 PHP 8.2+。
- 從倉庫根目錄執行 `php tests/requests.php`。
- CLI 測試僅在開發電腦執行，匯出的表單不需要 proc_open。
- 請在獨立的 HTTPS 測試主機按[安裝指南](INSTALL.zh-Hant.md)完成實際安裝。

## 截取畫面

```sh
npm run screens
```

### 畫面輸出

- 啟動一個新的離線 Playwright 上下文，以內存回應渲染本機構建結果，將 editor.png、editor-ja.png、mobile.png、templates.png、beauty.png、add-template.png、apply-design.png、bookings-mobile.png、preview-mobile.png、button-style.png、export.png、export-mobile.png、install.png、mail-help.png、setup.png 寫入 .tmp/screens，並檢查桌面及手機寬度下每個縮圖的邊界。
- macOS 可使用已安裝的 Chrome；其他平台請先執行 `npx playwright install chromium` 安裝瀏覽器。
- 截圖中僅使用示例資料。
- 測試絕不會加載個人瀏覽器設定。

## 額外兼容性和有限併發檢查

使用 `npm test && npm run test:dom` 產生的新 ZIP。不會暴露公開接收端。

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM 與有限併發

- FPM 測試使用已快取的 PHP 8.3.36 FPM、nginx:alpine 映像、專用卷以及無網路的共享回環命名空間。
- 實際執行 HTTPS 設定與送出、CSV、SQLite、本機 PHP 郵件、私人資料驗證和在已有頁面的 PHP include（含 URL 編碼子資料夾）。
- 有限併發檢查啟動 12 個獨立 Cookie 會話針對上限 10 進行送出，驗證受理和拒絕結果，並對比 CSV/SQLite 中儲存的精確收件憑證集合。
- 這不是最大吞吐量或負載測試。

### 嵌入現有頁面

- 嵌入測試通過編輯器分別生成 namespace、inherit、shadow、iframe 的實際 ZIP，解壓後，將生成的程式碼裝載到桌面和手機寬度的純 HTML 頁面以及鎖定的官方 Bootstrap 5.3.9/Tailwind 4.3.5 CSS 測試環境中。
- 框架依賴僅用於 .tmp/frameworks 測試。
- 檢查溢出、宿主樣式、重復標籤 ID、文字樣式繼承和兩次獨立表單送出；外部 API 接收器為模擬服務。
- 只有需要驗證本機安裝的瀏覽器時才使用 `--system-chrome`。

### WordPress

- WordPress 使用一次性的內部網路和快取 WP-CLI 創建虛構本機頁面。
- 瀏覽器通過隔離容器內僅 CLI 可存取且經過證書驗證的持久橋接讀取真實 HTTPS WordPress 生成的 HTML 和資源，無對外公開連接埠。
- 測試了 WordPress 7.1.5 和 Twenty Twenty-Five。
- 含有指令碼的自定義 HTML 區塊需要儲存未過濾 HTML 的權限，請勿通過更改公開角色權限繞過 WordPress 過濾。
- 四種靜態嵌入使用模擬 HTTPS API 測試，不是在 WordPress 上使用真實 PHP 存儲。
- 代管環境仍需為 PHP 包提供安全且可寫的私人父目錄。
- 這些是可選本機兼容性檢查，不會修改真實執行中的 WordPress 安裝。

## 實際郵件送達測試

使用檔案根目錄獨立、內部存取限定、可丟棄的 HTTPS 測試安裝；確認該路徑不指向任何執行中的網站。僅使用經授權的地址及服務商允許的寄件者。

```sh
npm run build
node tests/prepare-delivery.mjs
```

### 準備測試匯出

- 第二條命令執行本機編輯器，在 `.tmp/acceptance/` 下創建兩個各僅能送出一次的獨立 ZIP 及匹配的私人金鑰。
- 它不會傳送任何消息。
- 不要將金鑰檔案置於 Web 伺服器。
- 根據檔案名確定測試目標，在相應嚮導選擇本機郵件或 SMTP，並分別測試。

1. 僅解壓目標 ZIP。放在與真實網站不共享公開目錄的獨立測試安裝中，並限制存取權限。
2. 先測試管理員通知時，保持設定頁面的測試傳送和自動回復關閉。儲存設定，輸入已授權的測試信箱和示例資料，在確認畫面僅傳送一次。設定頁面的測試傳送是另一封獨立郵件。
3. 在收件箱、垃圾郵件資料夾檢查主題內的測試編號。如未送達，不要再次傳送，應查看郵件服務商記錄和退信，並檢查接收伺服器添加的身分驗證標頭。
4. 單獨測試自動回復時，在新測試環境設定 Turnstile。確認收件及回復地址，規劃兩封郵件。
5. 測試結束後移除專用安裝，按管理員流程處理對應的私人資料及認證資料。切勿在倉庫儲存真實郵件原文、金鑰或地址。

### 選用的離線檢查

- 若要補充離線檢查，執行 `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml`，並使用命令列輸出的精確測試編號及接收系統的身分驗證服務 ID。
- 回復的兩封郵件使用 `--expect-reply`，啟用了 Reply-To 時使用 `--expect-reply-to`。
- 驗證郵件角色、編碼及結構，匯總匹配的 Authentication-Results 頭，不驗證簽名本身。
- 未知結果為不確定；另行確認送達位置、報告的結果以及地址的正確性。

## 添加語言

- 在 `src/ui-locales.ts` 注冊語言區域程式碼及本機語言標籤。
- 翻譯編輯器字元串、`src/dialog-locales.ts` 中的對話框字元串以及 `src/runtime-locales.ts` 中表單的內置消息。
- 保持 `FORM_LOCALES` 與 `src/schema.mjs`、`src/schema.json` 同步，不自動改變自定義標籤和範本文字。
- 為新語言添加 README 和各頁面檔案及導航連結，更新設定和安裝／郵件指南文本，生成對應語言的 AI 製作說明，再執行 `npm test`、`npm run test:dom` 和 `npm run browser`。
