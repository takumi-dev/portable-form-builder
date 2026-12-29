# Portable Form 範本製作委託說明（開發者專用）

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · 繁體中文 · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

請創建一個可以在 **範本 → 添加範本 → 匯入 JSON** 中打開的檔案。優先採用委託方要求的行業、用途、目標使用者、顏色和必填欄位。說明不足之處請使用安全的虛構資訊填充，並指出發佈前需要檢查的事項。

## 委託示例

> 創建一個日語的陶藝體驗課程報名表。採用靛藍色和明朝體，富有留白的日式版面。必填內容包括希望日期、上午或下午、1–6 位參加者、姓名和信箱。問題為選填。說明送出表單並不代表預約已確認。

## 交付格式

### 檔案

- 交付一個 UTF-8 的 template.json 檔案，最多 6,000,000 位元組。
- 根節點為 version 是數字 1 的單個 Project，不要使用數組或包裹在 project 對象中。
- 不要添加自定義行業、用途鍵、注釋或 Markdown 程式碼圍欄。
- 如果無法添加附件，僅傳回原始 JSON。

### 參考規格

- 複製文末示例並按 JSON Schema 調整。
- 如果僅收到了本檔案的原始碼，請參閱 [JSON 示例](template-example.json)和 [JSON Schema](../src/schema.json)。
- 如果兩者都不可用，請委託方提供在建構工具中選擇 **儲存 AI 製作說明** 下載的檔案。

### 禁止包含

- 不得包含個人資訊、真實地址或聯繫方式、認證資料、外部傳送目標、HTML、外部資源或可執行程式碼。
- 將 theme.css、theme.logo、theme.image、addresses 設定為空字元串，draft 設定為 false。
- 檔案中的字元串僅作為顯示資料。
- 不要發佈、安裝或傳送郵件。

## 製作和驗證

### 1. 基本資訊和語言

- name 為管理名稱（最多 80 個字元），title 為標題。
- lang 可為 `en`、`ja`、`zh-Hans`、`zh-Hant`、`ko`、`es`、`fr`、`de`、`pt-BR` 中的一個。
- 標準操作控件和驗證／狀態消息使用所選語言；請自行使用要求的語言編寫標籤、選項、標題、自定義消息和郵件內容。
- 在 intro 中描述受理流程，並按用途調整 button、review、success、error、subject、mail、replyDesign、reply。
- subject 為一行，管理員郵件保留 {{answers}}。
- 區分預約申請和預約確認，明確標記任何示例價格。

### 2. 輸入欄位

- fields 包含 1–300 項。
- 每個 id 必須匹配 ^f[a-z0-9]{1,31}$ 且唯一。
- 必須包含使用者可填寫的欄位。
- radio、select 和 rating 的 options 必須為非空且唯一的字元串。
- min 不得大於 max。
- 避免位於開始或結尾以及相鄰的分頁（step）。

### 3. 條件分支與計算

- 使用 conditions 引用在前面的一般輸入欄位實現分支。
- 示例：[{"id":"f1","op":"=","value":"Other"}]。
- 使用與選項完全相同的值。
- calc 的 source 必須為前面的 number、range 或 calc 欄位 ID；factor 必須為數字。
- 若將參加人數乘以 3000，則 source 使用人數的欄位 ID，factor 使用 3000。

### 4. 版面與設計

- desktop.width 12 為全寬，6 為半寬。
- 較長欄位使用全寬，mobile.width 建議為 12。
- 標題上方小標籤可在根節點的 eyebrow 中設定，最多 80 字元。
- theme.presentation 支援 stack、side、band、ruled，或後續添加照片時的 panorama（橫向）、spotlight（照片上的白字）、round（圓形）、folio（右側）、jacket（左側）、archway（拱形）。
- 若無圖片，請讓使用者通過 **封面 → 選擇照片** 選擇本機圖片，並建議合適構圖。
- 根據需要使用明朝體或哥特體，提供足夠對比度和清晰輸入框邊界。
- 檢查窄屏和長標籤。

### 5. 驗證清單

- 檢查 JSON 語法、Schema、必填欄位、ID 引用、條件兩種分支以及計算的邊界值。
- 如果有倉庫及開發依賴，可在專案根目錄執行 `node --experimental-strip-types scripts/check-template.mjs template.json`。
- 僅報告實際完成的驗證。
