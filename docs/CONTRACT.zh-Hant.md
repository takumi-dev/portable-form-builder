# 專案和運行時規範（開發者專用）

[English](CONTRACT.md) · [日本語](CONTRACT.ja.md) · [简体中文](CONTRACT.zh-Hans.md) · 繁體中文 · [한국어](CONTRACT.ko.md) · [Español](CONTRACT.es.md) · [Français](CONTRACT.fr.md) · [Deutsch](CONTRACT.de.md) · [Português (Brasil)](CONTRACT.pt-BR.md)

| 模組 | API | 傳回結果／行為 |
| --- | --- | --- |
| src/templates.ts | template(index = 0) | 欄位 ID 唯一的新 Project。索引為 0–83，最初 0–19 的順序不變。 |
| src/model.ts | field(type, label?, hint?, width = 12) | 具有穩定 ID、版面配置寬度和可選選項的 Field。 |
| src/model.ts | parse(json) | 經過驗證的 v1 Project，否則拋出異常。輸入最多 6,000,000 個 UTF-8 位元組、300 個欄位，每個欄位最多十個條件。 |
| src/render.ts | render(root, project, key, editing?, endpoint?, external?, hills?, instance?) | 掛載至 HTMLElement。沒有 endpoint 時不會通過網路傳送。key 必須是不同且安全的 CSS 類名。 |
| src/render.ts | visible(field, values), calculate(field, input) | 可見性布爾值或整數的字元串。缺少數值或結果不安全時為空。 |
| src/style.ts | styles(project, key, hills, inherit?, device?) | 作用域限定的 CSS。最後的 device 覆蓋用於編輯器。 |
| src/export.ts | buildZip(project, api, mode, setupLang?) | 傳回位元組和設定金鑰的瀏覽器 Promise。PHP 版的 api 傳入 null。可選設定語言預設為表單語言；編輯器傳入介面語言，與公開表單語言相互獨立。需要構建時資源和 Web Crypto。 |
| src/export.ts | snippet(path, mode, api) | 嵌入程式碼字元串。路徑末尾使用斜槓，不得含有使用者提供的可執行內容。 |

表單語言和編輯器介面語言相互獨立。Project 的 lang 支援 `en`、`ja`、`zh-Hans`、`zh-Hant`、`ko`、`es`、`fr`、`de`、`pt-BR`。內置操作控件和驗證／狀態消息遵循表單語言。已有標籤、選項、標題、自定義消息和郵件內容不會自動翻譯，請自行以目標語言製作。

Project JSON 使用[生成的 Schema](../src/schema.json)及有序依賴規則驗證。如果修改 [schema.mjs](../src/schema.mjs)，請一並重新生成 JSON。規則只能引用在前面的回答。運算符包括完全相等、不等、數值大於／小於及包含子串。條件使用 all/any 組合。計算支援整數源值、乘數和偏移量。各步驟內的欄位按順序排列。Grid 和 Flex 使用 12 欄寬，在可用寬度 768px 和 480px 應用平板及手機覆蓋樣式。編輯器可以強制切換至平板預覽。

文字驗證預設包括數字、ASCII 字母、半角字母數字、日語片假名及七位數字。本機地址字典每行允許七位數字鍵、一個空格和公開地址。預設字典為空，僅使用已獲許可的資料。假名讀音由使用者手動輸入。重復組最多十個文本輸入。檔案和簽名欄位共用五個附件的限制。簽名只是圖片，不代表身分或法律效力。

較舊的 v1 檔案可以省略新增主題鍵。標題使用 `titleFont`、`titleWeight` 和 `titleColor`。送出按鈕支援 `buttonAlign`（stretch、left、center 或 right）、`buttonRadius`、`buttonHeight`（最小高度）、`buttonSize`、`buttonText`（十六進制前景色）和 `gradientAngle`（度）。按鈕文案是根級 `button` 字元串。欄位設備樣式還支援 `font`、`labelSize`、`labelWeight`、`labelColor`、`inset`（輸入框垂直內邊距）和 `lineWidth`。尺寸使用 CSS 像素。複製樣式會替換目標設備的覆蓋設定（不含 12 欄寬），其他設備覆蓋不受影響。

樣式支援字體預設、顏色、間距、邊框、圓角、陰影、標題裝飾、徽標及按鈕漸變。允許的根級聲明包括 line-height、letter-spacing、word-spacing、font-weight、text-transform、border-style、text-decoration、font-style、background-color 和 --pf-* 變數。示例：`--pf-gap: 24px; --pf-focus: #1d4ed8;`。拒絕任意選擇器、指令碼、SVG 和原始 HTML 匯入。文本欄位每行接受一個屬性，例如 `autocomplete=given-name`。在具有基於 data 屬性的指令碼的網站中嵌入時，僅使用已驗證的設計。

## 範本檔案

[個人範本](TEMPLATES.zh-Hant.md)使用普通 v1 Project。匯入窗口也限制檔案為 6,000,000 位元組。如果帶縮進的 JSON 會使已驗證專案超過限制，`projectJSON(project)` 會退回緊湊 JSON。每個快照在獨立瀏覽器存儲鍵下儲存已驗證專案、行業鍵和用途編號。JSON 備份僅包含專案。可視化演示不會讀取此範本庫。可下載的 [AI 製作說明](TEMPLATE-AGENT.zh-Hant.md)從靜態檔案、公開示例及 Schema 在構建時生成。

可選的 theme.presentation 支援 stack（預設）、side（設定寬度允許時，從 680px 起封面與欄位並排）、band、ruled、panorama、spotlight、round、folio、jacket、archway。可選的 eyebrow 為最多 80 個字元的純文本。整數 theme.coverX、theme.coverY 指定 0–100% 的封面位置。資料 URI 封面保留在可編輯 JSON 內，部署 ZIP 中匯出為相對路徑 cover.webp、cover.png 或 cover.jpeg。徽標和圖片欄位也採用相對路徑。相同圖片 URL 在 ZIP 內共享單個檔案。匯入器檢查 base64 解碼和基本容器標記，不會完整解碼圖片或清除嵌入元資料。明朝體和哥特體使用本機系統字體。請在目標設備上檢查後備字體和換行。

## 恢復與重復嵌入

編輯器在儲存前檢查其他標籤頁是否已經修改了儲存專案。如果存儲失敗或儲存內容不一致，編輯器保留內存中的設計、提供 JSON 備份並請求瀏覽器離開頁面警告。瀏覽器警告為盡力提供的措施。併發寫入並非原子操作，關閉標籤頁前請儲存檔案。

可選草稿按專案鍵、接收端、頁面路徑和嵌入索引劃分作用域。指令碼按照檔案順序統計具有相同指令碼 URL 的副本。為恢復草稿，請保持順序穩定。直接調用 `render` 時可傳入從零開始的實例編號。草稿不包括重復組、檔案、簽名或隱藏回答。本版本更改了草稿鍵，舊草稿不會遷移。

## 回答接收流程

- 同源 GET 請求 submit.php 會傳回一個有效期一小時的會話令牌和公開挑戰金鑰。POST 使用以 ID 命名的 multipart 欄位、令牌、蜜罐及可選挑戰。重復組使用數組，簽名使用 base64 PNG 資料 URL。PHP 成功回應傳回 ok 為 true 的 JSON。
- 客戶端在同一檔案內將同一接收端的初始請求排隊，在 55 分鐘後刷新未使用的令牌，並在 POST 前等待驗證。會話被拒絕後可在存取者下一次送出時請求新令牌。超時或確認回應丟失不會觸發第二次 POST。重試前請收件方檢查是否已受理。外部 API 必須自行實現去重保護。
- 隱藏／禁用欄位不傳送。PHP 重新計算。被隱藏的源欄位會隱藏後續依賴鏈。空的選填數字使選填計算保持為空，必填計算需要源欄位值。積與和都必須在 JavaScript 安全整數範圍內。時間採用 Asia/Tokyo（含開始、不含結束）。鎖定的回答計數器按安裝資料夾工作。每 IP 限制在令牌檢查後每十分鐘最多嘗試 POST 十二次。
- CSV 以欄位 ID 為鍵。SQLite/MySQL 儲存收件憑證 ID、時間和 JSON。私人附件名稱由收件憑證及欄位 ID 組合，切勿直接公開提供。管理員路由比較單個欄位 ID 和完全匹配的一個答案；Reply-To 使用第一個已提供的郵件地址。郵件變數為 `{{answers}}` 或實際 ID 的 `{{fieldId}}`。自動回復具有轉義的 HTML 標題、正文、頁腳、配色及文本替代內容。
- 可選 HTTPS Webhook 接收包含收件憑證及回答的 JSON。二進制附件保留在本機。靜態 API 版改為傳送包含蜜罐控件的原始 multipart 資料，信任判斷由 API 自行處理。成功回應必須使用 HTTP 2xx，不得重定向。
- 預設 PHP 接收端要求同源資料夾。跨來源 iframe Cookie 可能被阻止。namespace 模式限定輸出樣式作用域，宿主 CSS 仍可能影響 light DOM。Shadow DOM 隔離本機樣式但允許可繼承屬性。Inherit 使用宿主文字樣式。PHP include 通過 DOCUMENT_ROOT 解析。請將 script/iframe 程式碼放在 body 中所需位置，不要放在 head 或嵌套於其他表單中。
