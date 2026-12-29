# 安心使用表單：安全與隱私

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · 繁體中文 · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Português (Brasil)](SECURITY.pt-BR.md)

Portable Form Builder 讓表單建立者自行選擇和管理回答及個人資料的儲存位置。開發者不會接收表單的設計內容或回答。

## 資料儲存在哪裡？

| 資料 | 儲存或傳送的位置 |
| --- | --- |
| 表單設計 | 正在編輯的瀏覽器，或自行儲存的編輯用 JSON 檔案 |
| 表單回答、附件 | 自行設定的伺服器、資料庫、電子郵件或外部 API |
| 郵件和資料庫的登入憑證 | PHP 版初始設定時指定的、無法從網頁直接存取的位置 |

如果只是體驗表單設計，不需要準備實際的接收端。使用外部 API 或 Turnstile 等服務時，會依照設定與相關服務通訊。

## 內建的安全措施

- HTTPS 接收回答：未加密的公開 HTTP 頁面不會接收回答。
- 初始設定保護：必須使用下載時產生的安裝金鑰；完成設定後，初始設定頁面將會鎖定。
- 回答保護：PHP 版將回答與附件存放在網站公開目錄之外，並在伺服器端再次驗證輸入內容。
- 防止垃圾提交：提供一次性提交權杖、防止重複提交、依 IP 限制提交頻率等措施，也可設定 Cloudflare Turnstile。
- 郵件寄送：使用外部 SMTP 時，通訊採用加密方式，並驗證憑證。

## 公開前的檢查清單

1. 確認表單的 URL 可以透過 HTTPS 開啟。
2. 妥善保管安裝金鑰，並在完成設定後刪除 `setup.php`。
3. 確認無法透過瀏覽器直接存取回答的儲存位置。
4. 使用虛構的回答測試儲存、通知及自動回覆；視需要設定防止垃圾提交的措施。
5. 事先決定回答的檢視權限、保留期限、刪除與備份方式。

詳細操作請參閱[圖文安裝指南](docs/INSTALL.zh-Hant.md)。

## 處理個人資料時的注意事項

- 伺服器上的儲存檔案和認證資料並未加密，請妥善設定伺服器的存取權限。系統沒有專門的回答管理介面，也不會在保留期限屆滿時自動刪除回答。
- 使用共用電腦時，請勿將正在編輯的設計留在瀏覽器中。處理敏感資料的表單，應關閉訪客輸入內容的草稿儲存功能。
- 照片或標誌可能含有位置資訊、作者姓名等中繼資料，請在匯入前移除。
- 系統會檢查附件格式和大小，但不會進行病毒掃描或隔離。若有需要，請關閉附件功能，或另外檢查附件。
- 使用外部 API 版時，回答的驗證、儲存和存取控制由接收端負責。
- 回報故障或安全疑慮時，請勿包含真實回答或認證資料。

## 發現安全漏洞時

一般故障請透過 [Issue](https://github.com/takumi-dev/portable-form-builder/issues) 回報。如果發現安全問題，請前往 GitHub 的 [Security 頁面](https://github.com/takumi-dev/portable-form-builder/security)，在提供「Report a vulnerability」功能的情況下私下通報。如果該功能無法使用，請先詢問私下聯絡方式，不要在公開 Issue 中揭露細節。重現問題時請使用虛構資料。

## 安全措施的實作與部署細節（開發者專用）

<details>
<summary>建構工具、PHP 和外部 API 的技術規格及注意事項</summary>

### 建構工具

僅載入可信的專案檔案。匯入過程會驗證 v1 Schema、欄位 ID、依賴順序、圖片編碼和受限的 CSS。標籤經過逸出。原始 HTML、事件屬性、任意指令碼、遠端圖片及任意樣式表不屬於專案格式。仍需要在實際目標網站的環境下審查自訂屬性和文字。匯入的表單不能控制對外傳送 URL、伺服器認證資料或收件者設定。

使用者提供的照片和標誌保留其原始位元組。匯入前請移除位置、作者等私人中繼資料。檢查圖片檔案標頭並不意味著內容可信。

編輯器會在 localStorage 中自動儲存設計。預覽無需真實接收端。請刪除共用裝置上的儲存設計。選用的草稿使用訪客的 sessionStorage，不包括檔案、簽章和重複欄位。請勿對敏感資料啟用草稿；同一來源上的任意指令碼都可能讀取草稿。匯出的 HTML、JavaScript、專案 JSON、範本文字、地址字典和 API URL 都應視為公開內容。匯出表單必須部署在安全的 HTTPS 來源；不安全的公開 HTTP 頁面會顯示提示，不會接收回答。這並不能替代 HTTPS 和可信託管的設定。

### 部署 PHP

- 必須使用 HTTPS，並準備網站根目錄之外可寫的私人目錄。PHP 無法推斷獨立網站別名以及其他租戶的情況，設定前要確認。切勿給網站根目錄的父目錄賦予群組或任何使用者的寫權限；私人目錄只能由所有者存取。不安全的路徑應阻止設定，包括僅郵件模式。務必在伺服器設定中停用 PHP 錯誤顯示。
- 下載時產生一次性的設定金鑰，PHP 定義中只保留 SHA-256 摘要。更改設定或傳送測試郵件前，設定頁面要求匹配的工作階段權杖和金鑰。設定檔案產生後會鎖定設定頁面。測試成功後刪除 setup.php。不要重用具有舊私人設定的目錄。
- 工作階段 Cookie、受限的一次性權杖、蜜罐、基於檔案的每 IP 頻率限制和可選 Turnstile 保護接收端。自動回覆需要 Turnstile，驗證在伺服器端進行。使用僅限目標主機名稱的網站金鑰。這些措施需要實際部署測試。避免信任任意轉發請求標頭。
- PHP 獨立驗證值，忽略隱藏或停用的回答並重新計算整數總值。SQL 值使用綁定參數。不要信任已儲存的回答或 CSV，使用試算表軟體時按純文字匯入 CSV。本機檔案為明文；部署前設定存取、保留、刪除和備份原則。
- 即使 MIME 和大小檢查通過，上傳內容仍不可信。二進位檔案存放在 Web 根目錄之外或作為郵件附件傳送。本專案沒有惡意軟體掃描、檔案淨化或隔離流程。如需這些措施，請停用檔案輸入。
- Webhook 由伺服器端設定。僅允許 HTTPS、公開 IPv4、固定解析位址、連接埠 443，並禁止重新導向。另行阻斷不必要的對外通訊。僅使用受控的接收端。SMTP 僅限公開 IPv4 主機，並使用憑證驗證的 587 連接埠 STARTTLS 或 465 連接埠隱式 TLS。選擇本機郵件時不會儲存 SMTP 認證資料。Reply-To 為可選項，僅用於管理員通知。MySQL 由管理員設定；使用前請通過代管服務商驗證資料庫通訊安全。
- 鎖定計數器將接收過程序列化。資料儲存、通知傳送和計數器並非單一交易。失敗後請檢查 delivery.log。沒有訊息佇列、嚴格一次送達保證或部分寫入資料的自動修復機制。在依賴嚴格配額前，請測試程序中斷和高並行情形。
- namespace 和 Shadow DOM 是視覺工具。對於不可信的父頁面，請在單獨受保護的來源部署表單，設定適當的 frame-ancestors 策略並驗證 Cookie 行為。外部 API 包的所有安全及授權由接收端負責。

</details>

## 參考資料

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP 檔案上傳](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Turnstile 驗證](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [PHP 驗證過濾器](https://www.php.net/manual/zh/filter.constants.validation.php)
