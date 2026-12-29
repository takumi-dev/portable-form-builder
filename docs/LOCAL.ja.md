# ローカルでの確認（開発者向け）

[English](LOCAL.md) · 日本語 · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## エディターを開く

用途に合わせて、`dist/` 内のファイルを開きます。

| ファイル | 内容 |
| --- | --- |
| `index.html` | フォームの編集・書き出し・デザイン保存 |
| `collection.html` | 写真付き80種類のテンプレート比較（同じフォルダに index.html が必要） |
| `gallery.html` | エディター、テンプレート、スマホプレビュー、2種類のメール方式、メールガイド、出力、設置ガイドの8画面を個別フレームで確認 |
| `setup-preview.html` | 初期設定の見本。実際のキー・パスワード、保存、メール送信は不可 |

編集画面の言語とフォーム言語は独立しています。公開フォームの標準操作欄・メッセージはフォーム言語に従い、作成済み文言は自動翻訳されません。

### 開発機で起動する

開発時のみ Node.js、npm、unzip を用意します。ブラウザ版の利用や書き出したフォームの設置に Node.js は不要です。

- **全自動検査の依存条件（現行ロックファイル）：** Node.js 22.22.2 以上の22系、24.15.0 以上の24系、または26.0.0 以上。DOM 検査用の依存ライブラリが定める範囲です。
- **実際の検証済み版：** Node 22.23.4・26.15.1（ビルド、モデル・DOM 検査、紹介サイト生成）。Node 22.18.0 はビルド・モデル検査のみ合格し、DOM 検査の依存条件外です。
- CI は PHP バージョン別の検査に Node 24 を使用し、別途 Node 22・26 でもビルド・自動検査・サイト生成を確認します。特定バージョンへの固定は不要です。

新規チェックアウトでは次を実行します。

~~~sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
~~~

- [ビルダー](http://127.0.0.1:4173/) ・ [画面見本](http://127.0.0.1:4173/gallery.html) ・ [設定プレビュー](http://127.0.0.1:4173/setup-preview.html)
- 停止：`docker compose stop editor`
- Docker がネットワークを割り当てられない場合は `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` を使用します（ループバック・dist のみに限定）。

## リリース前の検査

前述の依存関係、Docker Compose、対応版の Playwright ブラウザが必要です。ブラウザ導入は Playwright 版ごとに初回1回。コンテナイメージやブラウザの取得が必要な場合があります。

~~~sh
npx playwright install chromium firefox webkit
npm run verify:release
~~~

**検査内容**

- ビルド、Project 検証、ZIP 生成、Compose 検査。
- 分離環境での PHP CLI・HTTPS・SMTP 検査。
- 3種類のブラウザ、全84種類の静的 ZIP を2画面幅で確認。300項目の読み込み・ZIP は処理時間・サイズも記録します。
- 後述の nginx/FPM、PHP include、範囲限定並行実行、CSS フレームワーク、WordPress。

MySQL・Apache の必要なイメージを事前取得し、ホストと Docker のルートを確認して未使用の非公開サブネットを指定します（例：`PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`）。

**結果の見方**

| 出力 | 内容 |
| --- | --- |
| `.tmp/verification.json` | 工程名と結果のみ |
| `.tmp/screens/` | 画面画像（最新実行分のみ利用） |

一工程でも失敗・スキップすれば終了コードは非ゼロです。他の独立した検査は続行します。`failed`・`skipped` はログを確認してください。

**注意：** `.tmp/` の残りは一時設定キーを含むため非公開。全工程合格後も、画面の目視、設置環境、メール配送を別途確認します。公開サーバーへの転送や外部へのメール送信は行いません。

## PHP出力の検査

~~~sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# 次のサブネットが使用されていない場合：
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
~~~

DOM 検査で生成・展開済みの ZIP を使います。

- **PHP 8.4 CLI：** PHP 構文、CSV・SQLite での初期設定・受付、2種類の SMTP 暗号化方式のメッセージ生成、分離されたメール受け口へのローカル配送。
- **verify-http：** 実 ZIP の HTTPS 配信、ローカルメール取得、合成認証情報による証明書検証付き SMTP STARTTLS/SMTPS。

外部送信・実事業者・公開送信先は関与しません。初回イメージ取得時はネットワークが必要です。

Docker を使わず同じリクエストを確認するには、PHP 8.2 以上（mbstring、fileinfo、sessions、pdo_sqlite、proc_open）を用意し、リポジトリ直下で `php tests/requests.php` を実行します。CLI 検査は開発機専用で、出力フォームに proc_open は不要です。実設置は HTTPS の専用検証先で [設置手順](INSTALL.ja.md) を実施します。

## スクリーンショットの撮影

~~~sh
npm run screens
~~~

新規のオフライン Playwright コンテキストでローカルビルドを表示し、`.tmp/screens/` に次を出力します。

- エディター：editor.png、editor-ja.png、mobile.png、button-style.png
- テンプレート：templates.png、beauty.png、add-template.png、apply-design.png
- プレビュー：bookings-mobile.png、preview-mobile.png
- 設置・出力：export.png、export-mobile.png、install.png、mail-help.png、setup.png

デスクトップ・スマホ幅で全サムネイルの描画範囲も確認します。macOS はインストール済み Chrome を利用可。他の OS では `npx playwright install chromium` を実行します。見本データのみ使用し、個人のブラウザプロファイルは読み込みません。

## 追加の互換性・範囲限定並行実行の検査

`npm test && npm run test:dom` で生成した新しい ZIP を使用します。公開送信先は使いません。

~~~sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPressでは wordpress:php8.3-apache、wordpress:cli-php8.3、mariadb:10.11 のイメージが必要。
# ホストとDockerのルートを確認し、未使用の非公開サブネットを選択してください。
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
~~~

### nginx/FPM・範囲限定並行実行

- 取得済みの PHP 8.3.36 FPM、nginx:alpine、専用ボリュームを使用し、ネットワークのない共有ループバックで実行します。
- HTTPS 設定・送信、CSV、SQLite、ローカル PHP メール、非公開データ、URL エンコードしたサブフォルダを含む既存ページへの PHP include を検査します。
- 12の独立 Cookie セッションに受付上限10を設定し、受理・拒否の結果と CSV/SQLite の受付番号集合の完全一致を確認します。最大スループット・負荷試験ではありません。

### 既存ページへの埋め込み

- namespace、inherit、shadow、iframe の実 ZIP をエディターで生成・展開し、プレーン HTML と固定版の公式 Bootstrap 5.3.9／Tailwind 4.3.5 CSS に設置（PC・スマホ幅）。
- はみ出し、ホスト側スタイル、ラベル ID 重複、文字設定の継承、2つの独立フォーム送信を検査します。外部 API はモック。
- 依存ライブラリは `.tmp/frameworks/` で検査時のみ使用。インストール済みブラウザでの限定検査には `--system-chrome` を使用します。

### WordPress

- 廃棄可能な内部ネットワーク・取得済み WP-CLI・架空のローカルページを使用。対象は WordPress 7.1.5 と Twenty Twenty-Five。
- 分離コンテナの証明書検証付き CLI 専用ブリッジから、実際の HTTPS HTML・素材を取得（公開ポートなし）。
- スクリプト付きカスタム HTML ブロックには未加工 HTML の保存権限が必要です。フィルタリング回避のため公開側の権限を変更しないでください。
- 4種類の静的埋め込みはモック HTTPS API を使用し、実 PHP 保存ではありません。PHP 版には安全で書き込み可能な非公開親フォルダが必要です。

いずれも任意のローカル互換性検査で、稼働中 WordPress は変更しません。

## 実配送の検査

公開ドキュメントルートが独立した、非公開・廃棄可能な HTTPS 検証先を用意します。本番サイトの別名 URL ではないことを確認し、許可されたアドレスと契約先が認めた送信元だけを使います。

~~~sh
npm run build
node tests/prepare-delivery.mjs
~~~

2番目のコマンドで、ローカルのエディターから1件限定の異なる ZIP と対応する非公開キーが `.tmp/acceptance/` に生成されます。送信はしません。キーはサーバーに置かず、対象 ZIP のファイル名を確認し、ローカルメールと SMTP を別々に検査します。

1. 対象 ZIP だけ展開して、本番と公開フォルダを共有しない検証先へ設置。第三者には非公開にします。
2. 管理者通知を先に試す場合、設定画面のテスト送信と自動返信は無効にします。設定保存後、承認済みアドレスと試験項目を入力し、確認画面から1回だけ送信（設定画面のテスト送信は別メール）。
3. 受信箱・迷惑メールフォルダで件名の試験番号を照合。未達時は再送せず、送信サービスの記録・バウンスを確認します。認証結果は受信側が付けたヘッダーで確認します。
4. 自動返信は新しい検証環境で Turnstile を設定し、通知先・返信先を確認して2通の配送を予定します。
5. 終了後は試験専用の設置物を撤去し、非公開データ・認証情報を管理者の手順で処理します。実メール原本、鍵、アドレスをリポジトリに残しません。

### 任意のオフライン検査

`python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml`

印字された正確な試験番号と、受信メールシステムの認証サービス ID を指定します。返信2通は `--expect-reply`、Reply-To 有効時は `--expect-reply-to` を使用します。

メールの役割、文字コード、構造と、該当 Authentication-Results ヘッダーを集計します。署名そのものは検証しません。不明は不確定です。配送先、記録された判定結果、アドレスの正確さは別途確認します。

## 言語の追加

1. `src/ui-locales.ts` に言語コードと各言語の名称を登録。
2. 編集画面、`src/dialog-locales.ts`、`src/runtime-locales.ts` の標準文言を翻訳。 `FORM_LOCALES`・`src/schema.mjs`・`src/schema.json` を揃えます。利用者のラベル・テンプレート本文は変更しません。
3. README と各文書の翻訳、相互リンク、設定画面・設置・メールガイド・制作依頼書を追加。
4. `npm test`、`npm run test:dom`、`npm run browser` を実行します。
