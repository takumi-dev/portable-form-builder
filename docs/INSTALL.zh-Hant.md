# 從建立表單到發布

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · 繁體中文 · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · [Français](INSTALL.fr.md) · [Deutsch](INSTALL.de.md) · [Português (Brasil)](INSTALL.pt-BR.md)

無須安裝專門的軟體，您就可以在瀏覽器中建立表單，然後安裝到自己的網站上。

**[線上上展示中立即建立表單](https://takumi-dev.github.io/portable-form-builder/?ui=zh-Hant)**

線上展示就是可以實際使用的表單建立工具，不僅能預覽，還能直接下載部署所需的 ZIP 檔案。無須註冊帳號。

## 1. 建立表單

選擇喜歡的範本，修改問題、配色和版面配置，也可以在預覽中確認手機端的顯示效果。詳細操作請參閱[表單編輯操作手冊](USER-GUIDE.zh-Hant.md)。

![範本列表（英文介面範例）](images/templates-en.png)

![表單編輯畫面（英文介面範例）](images/editor-en.png)

## 2. 下載建立好的表單

開啟編輯器中的「匯出」，選擇「網站代管 · PHP」，點選「下載 ZIP」。

![選擇匯出方式](images/export-en.png)

下載時顯示的 **安裝金鑰（Setup key）** 是之後設定伺服器時需要輸入的一次性金鑰，請妥善儲存在自己電腦的安全位置。ZIP 檔案內只有用於驗證金鑰的資訊，不包含金鑰本身。

如果不慎丟失金鑰，請在完成初始設定前重新匯出，使用新的 ZIP 和金鑰。

## 3. 將表單上傳到伺服器

### 需要準備的環境

- 能運行 PHP 8.2 或更高版本的虛擬主機（需啟用 sessions、mbstring、fileinfo）。
- 網站 URL 支援 HTTPS（SSL）。
- 在伺服器公開目錄之外具有可寫權限的資料儲存位置。

在主機管理面板中啟用 PHP 和 SSL。無須 SSH、npm 或 Composer。如果使用的是不能執行 PHP 的靜態網站代管，請選擇外部 API 版。既有的主機合同或帳號可以繼續使用，無須另外註冊。

### 上傳哪些檔案

在電腦上解壓縮 ZIP，再開啟虛擬主機的檔案管理工具或檔案傳輸軟體（推薦加密的 FTPS 或 SFTP）。不要覆蓋既有網站，新增一個例如 `contact` 的資料夾，**上傳解壓縮後的所有檔案和資料夾。**

範例：

```text
public_html/
  contact/
    index.html      ← 表单页面
    setup.php       ← 初始设置
    mail/           ← 邮件功能
    …               ← 其他随附檔案也全部上传
```

原 ZIP 檔案、可編輯的 JSON、記下的安裝金鑰和密碼請保留在自己電腦的安全位置，不需要放到可公開存取的網站目錄。

在編輯器的「匯出」中選擇「開啟安裝指南」，或在瀏覽器開啟 ZIP 中的 `install.html`。您可以依照五步清單逐項完成操作。URL 輸入欄可幫助您生成實際地址的範例，不會自動檢查伺服器是否已經設定完畢。

![安裝步驟和 URL 範例](images/install-en.png)

## 4. 進行初始設定

假設表單安裝於 `https://example.org/contact/`，請在瀏覽器開啟 `https://example.org/contact/setup.php`。將 example.org 替換成您自己的網域名稱。

1. 確認頁面顯示的 PHP 和儲存位置的檢查結果。
2. 輸入下載 ZIP 時記下的安裝金鑰。
3. 選擇回覆的儲存方式。初次使用推薦 CSV，可以直接在電子錶格軟體中查看。
4. 如需郵件通知，請填寫收件地址。如果不需要郵件，可選擇不寄送；選擇僅郵件模式時必須設定寄送方式。

**請保證回覆、附件與設定檔案儲存於無法從 Web 直接存取的位置。** 如果一台伺服器上有多個網站，應確認無法通過任何站點的 URL 或別名存取這些檔案。如果不清楚，請向主機服務供應商確認。

## 5. 設定郵件通知（需要時）

| 選項 | 適用情況 |
| --- | --- |
| 虛擬主機郵件（PHP mail） | 使用主機服務供應商提供的 PHP 郵件功能 |
| 外部 SMTP | 合同服務供應商或郵件提供商提供郵件伺服器名稱、使用者名等資訊 |
| 不寄送郵件 | 僅儲存表單回覆 |

採用 SMTP 時，依照郵件服務供應商的說明選擇 587 連接埠的 STARTTLS 或 465 連接埠的 TLS。只在初始設定頁面輸入密碼。郵件憑證會以明文儲存在公開目錄之外。

![初始設定頁面的郵件寄送方式](images/setup-en.png)

點選「向管理員寄送測試郵件」，查看自己的收件匣。此操作僅寄送一封固定內容的管理員確認郵件。如果沒有收到，請同時查看垃圾郵件資料夾。

**[郵件設定與避免垃圾郵件的指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hant)**

![未收到郵件時的排解畫面](images/mail-help-en.png)

## 6. 防止惡意大量送出（Turnstile）

Cloudflare Turnstile 是幫助減少自動程式大量送出及垃圾諮詢的工具。若使用自動回覆功能，必須進行設定。即使沒有在 Cloudflare 管理網域名稱，也可以使用。

### 獲取兩個金鑰

1. 登錄 [Cloudflare 管理面板](https://dash.cloudflare.com/)。如果還沒有帳號，請先建立。
2. 開啟 Turnstile，選擇 **Add widget（添加小工具）**。
3. 輸入名稱（例如：聯繫表單）。依照實際部署地區和服務範圍選擇區域；中國大陸以外的部署請選擇 Rest of World，涉及中國大陸時按服務適用條件選擇。
4. 註冊將要安裝表單的網域名稱。如果部署在 `https://example.org/contact/`，僅輸入 `example.org`。不需要輸入 https:// 或 /contact/。
5. 模式通常選擇 **Managed（受管理模式）**，然後點選 Create（建立）。
6. 記下頁面顯示的 **Site key（站點金鑰）** 和 **Secret key（私密金鑰）**。私密金鑰切勿公開。

最新的操作方式和畫面可參閱 [Cloudflare 官方設定指南](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/)。

### 在表單中設定

開啟初始設定頁面末尾的「Cloudflare Turnstile / Webhook」，分別貼上獲得的兩個金鑰。不使用 Webhook 時，對應輸入欄可留空。

![輸入 Turnstile 站點金鑰和私密金鑰的位置](images/turnstile-en.png)

嘗試從實際安裝的表單送出測試回覆，確認可以正常接收。[官方測試金鑰](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)僅供測試；正式公開的表單必須使用自己的 widget 金鑰。

## 7. 發布表單

確認儲存位置後，勾選確認項並儲存設定。初始設定完成後，設定頁面將無法再次開啟（顯示 404）。

開啟表單 URL（例如：`https://example.org/contact/index.html`），填寫一條虛構回覆併寄送，核對回覆儲存情況和郵件送達。如果使用自動回覆，請輸入自己管理的信箱地址，確認自己能夠收到回復。

![手機端表單顯示範例](images/mobile-en.png)

確認無誤後，刪除 `setup.php`，即可通過網站或社交平台分享表單的 URL。不要把回覆的 CSV 檔案等移到公開目錄中。

## 在現有網頁中僅顯示輸入項目

在匯出畫面開啟「嵌入現有頁面」，選擇 **僅顯示輸入項目（無外框）**。表單標題、封面、背景、外框及陰影會隱藏，保留網站背景。表單使用頁面可用寬度，並繼承基本字型。問題標籤、輸入項目、送出按鈕、驗證和確認畫面均保留，輸入項目及按鈕色彩維持表單設定。

如果也想顯示表單標題、封面和外框，請選擇保留完整表單設計。獨立頁面不受影響。

[在實際範例中切換兩種顯示效果](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=zh-Hant)

| 僅顯示輸入項目（無外框） | 完整表單設計 |
| --- | --- |
| ![僅顯示輸入項目（無外框）](images/embedded-fields-en.png) | ![完整表單設計](images/embedded-design-en.png) |

![在匯出畫面選擇顯示方式](images/embed-settings-en.png)

## 問題排解

| 症狀 | 首先確認 |
| --- | --- |
| 無法開啟表單頁面 | URL、檔案上傳位置，以及 PHP 和 HTTPS 設定 |
| 初始設定無法繼續 | 安裝金鑰、PHP 版本、儲存位置 |
| 沒有收到郵件 | 收件者地址、垃圾郵件資料夾、[郵件設定和防垃圾郵件指南](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=zh-Hant) |
| 無法送出 | HTTPS、接收期限、必填欄位、Turnstile、附件大小 |

安全措施與回覆、個人資訊的處理方式，請參閱[安全使用表單](../SECURITY.zh-Hant.md)。

## 詳細安裝條件與嵌入方式（開發者專用）

<details>
<summary>伺服器環境、外部 API、既有網站嵌入、錯誤程式碼詳情</summary>

PHP 版要求 PHP 8.2+（sessions、mbstring、fileinfo）、HTTPS、公開目錄之外可寫的私有儲存位置及直接對應真實目錄的 URL。對於靜態代管請選擇外部 API 版。外部 API 版包含專用的 `install.html`，表單和接收端都需要 HTTPS。由接收端設定儲存回覆、郵件通知和授權機制。

請為新的表單使用新目錄，不要將同一舊目錄用於其他表單。妥善管理原有的私有設定和回覆，並提前備份。如果丟失安裝金鑰，在初始設定前重新匯出並使用新的 ZIP。已經完成安裝後，請勿隨意刪除檔案來重復設定。

如果共享伺服器具有嵌套的 public_html 目錄，則儲存位置位於最外層 public_html 之外。請確認任何站點別名均無法存取。從舊版本升級時，設定會因 `storageMigration` 被阻止，直至將既有私有目錄安全遷移到所有公開目錄之外。備份資料，不要刪除或覆蓋。

CSV 的準確儲存位置是私有區域內的 `.portable-…` 資料夾，可能需要顯示隱藏檔案。使用 CSV 時，通過虛構測試回覆驗證僅新增一行。在 WordPress 中，使用可信管理員權限管理自訂 HTML 區塊，將 script 或 iframe 放於 HTML 正文中，不要放在 head 或其他表單內。依照網站調整 iframe 高度。[匯出和資料規範（開發者專用）](CONTRACT.zh-Hant.md)

### 錯誤程式碼詳情

| 症狀 | 處理方式 |
| --- | --- |
| 缺少擴充功能 | 啟用 mbstring 和 fileinfo；對應資料庫使用 PDO SQLite 或 PDO MySQL。Turnstile 和 Webhook 需要 cURL。 |
| 503 或私有資料夾錯誤 | 檢查文件根目錄、open_basedir、所有者及父目錄權限。切勿使用 777 或將資料移入 Web 根目錄。如果虛擬主機不滿足要求，請使用靜態包及可信 API。 |
| 403 / 請求被拒絕 | 檢查 HTTPS、Cookie、安裝金鑰、接收開始及結束時間、Turnstile、會話期限。先檢查是否已受理，再重新加載以獲得新令牌。 |
| 409 或 429 | 檢查接收總數限制、設定鎖定或十分鐘請求窗口。 |
| 422 | 檢查必填欄位、整數範圍、選項及檔案大小。檢查伺服器上傳限制、post_max_size 和 max_input_vars。 |
| 郵件未到 | 檢查私有 delivery.log、許可寄件者、SMTP 憑證及連接埠。儲存回覆後寄送失敗，不會自動再次寄送。 |

更改憑證和刪除回覆需要存取私有檔案。切勿為了重新設定而隨意刪除已完成安裝的檔案。郵件寄送失敗時，請檢查私有儲存區域內的 delivery.log。

</details>
