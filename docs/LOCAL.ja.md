# ローカルでの確認（開発者向け）

[English](LOCAL.md) · 日本語 · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## エディターを開く

写真付き80種類を比較するには `dist/collection.html` を開きます。「ビルダーで開く」のために同じフォルダへindex.htmlも置きます。`dist/gallery.html` はデスクトップのエディター、テンプレート、スマホプレビュー、2種類のメール方式、メールガイド、出力、設置ガイドの8画面を分離したフレームで試せます。編集、書き出し、デザイン保存は `dist/index.html` を使います。編集画面上部の言語切替はフォーム言語を変更しません。公開フォームの標準操作欄とメッセージはフォーム言語に従い、作成済み文言は自動翻訳されません。`dist/setup-preview.html` は入力例で、実際のキー・パスワードを受け付けたり、保存・メール送信をしたりしません。

開発機への新規チェックアウトではNode 24、npm、unzipを導入し、以下を実行します。

~~~sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
~~~

[ビルダー](http://127.0.0.1:4173/)、[画面見本](http://127.0.0.1:4173/gallery.html)、[設定プレビュー](http://127.0.0.1:4173/setup-preview.html)を開きます。停止は `docker compose stop editor` です。Dockerがネットワークを割り当てられない場合は `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` で代替できます。HTTPポートをループバックに限定し、distフォルダだけを配信します。

## リリース前の検査

上記依存関係、Docker Compose、対応するPlaywrightブラウザを用意した開発機で行います。ブラウザ導入はPlaywright版ごとに初回1回必要です。コンテナイメージやブラウザのダウンロードが必要になる場合があります。

~~~sh
npx playwright install chromium firefox webkit
npm run verify:release
~~~

ビルド、Project検証、新しいZIPの生成、Compose検査、分離環境でのPHP CLI・HTTPS・SMTP検査、3ブラウザの起動、全84種類の静的ZIPを2画面幅で確認します。さらに後述のnginx/FPM、PHP include、範囲限定並行実行、CSSフレームワーク、WordPressの検査を実行します。MySQLには空いている非公開Dockerサブネットを指定してください（例：ホストとDockerのルートを確認後 `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`）。必要なMySQL・Apacheイメージは事前に取得します。1工程でも失敗・スキップされれば終了コードは非ゼロです。他の独立した検査は続行します。工程名と結果のみ `.tmp/verification.json` に保存されます。画面は `.tmp/screens/` に出力します。300項目のブラウザ読み込み・ZIP検査も処理時間・サイズを記録します。最新実行の画像のみ利用してください。`.tmp/` の残りは非公開として扱ってください。一時設定キーが含まれます。全工程合格後も、画面の目視と設置環境・メール配送を別途確認してください。

結果が `failed`・`skipped` の場合は該当工程のログを確認します。公開サーバーへの転送や外部へのメール送信は行いません。

## PHP出力の検査

~~~sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# 次のサブネットが使用されていない場合：
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
~~~

DOM検査はここまでに.tmpへZIPを生成して展開します。PHP 8.4 CLIコンテナは展開した出力を読み込み、PHPの構文検査、CSVとSQLiteによる初期設定・受付のシミュレーション、2種類のSMTP暗号化方式のメッセージ生成、分離されたテスト用メール受け口へのローカルメールを検査します。外部へのメール送信はありません。追加のverify-httpでは実際のZIPをHTTPSで配信し、ローカルメール取得と合成認証情報を用いた証明書検証付きSMTP STARTTLS/SMTPSを検査します。実事業者や公開送信先は関与しません。初回はイメージ取得にネットワークが必要です。

Dockerなしで同じリクエスト検査を行う場合はPHP 8.2以上（mbstring、fileinfo、sessions、pdo_sqlite、proc_open）を用意し、リポジトリ直下で `php tests/requests.php` を実行します。CLI検査は開発機専用で、出力フォームはproc_openを必要としません。実設置はHTTPSの専用検証先で[設置手順](INSTALL.ja.md)を実施してください。

## スクリーンショットの撮影

~~~sh
npm run screens
~~~

新規のオフラインPlaywrightコンテキストを起動し、メモリ内応答でローカルビルドを表示します。editor.png、editor-ja.png、mobile.png、templates.png、beauty.png、add-template.png、apply-design.png、bookings-mobile.png、preview-mobile.png、button-style.png、export.png、export-mobile.png、install.png、mail-help.png、setup.pngを.tmp/screensに出力します。デスクトップ・スマホ幅の全サムネイルの描画範囲も確認します。macOSはインストール済みChromeを使用できます。他のOSで先に `npx playwright install chromium` を実行してください。画面にはテスト用の見本だけを使用し、利用者のブラウザプロファイルは読み込みません。

## 追加の互換性・範囲限定並行実行の検査

`npm test && npm run test:dom` で新しく生成したZIPを使用します。公開送信先は使用しません。

~~~sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPressでは wordpress:php8.3-apache、wordpress:cli-php8.3、mariadb:10.11 のイメージが必要。
# ホストとDockerのルートを確認し、未使用の非公開サブネットを選択してください。
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
~~~

FPM検査は取得済みのPHP 8.3.36 FPMおよびnginx:alpine、専用のボリュームを使用し、ネットワークのない共有ループバック名前空間で動作させます。実HTTPSでの設定・送信、CSV、SQLite、ローカルPHPメール、非公開データの検証、URLエンコードしたサブフォルダを含む既存ページへのPHP includeを検査します。範囲限定並行実行では12の独立したCookieセッションから上限10の受付を試し、受理・拒否両方の結果とCSV/SQLiteの受付番号集合の完全一致を検査します。最大スループットや負荷の検査ではありません。

埋め込み検査はエディターでnamespace、inherit、shadow、iframeの実ZIPを生成・展開し、プレーンHTMLと固定版Bootstrap 5.3.9/Tailwind 4.3.5の公式CSSのページにPC・スマホ幅で設置します。フレームワーク依存ライブラリは.tmp/frameworksで検査時だけに使用します。はみ出し、ホスト側スタイル、ラベルIDの重複、文字設定の継承、2つの独立したフォームの送信を検査し、外部API受信はモックです。インストール済みブラウザへの限定検査のみ `--system-chrome` を使います。

WordPress検査は廃棄可能な内部ネットワークと取得済みWP-CLIで生成した架空のローカルページを使用します。ブラウザは分離コンテナ内の証明書検証付きCLI専用ブリッジ（公開ポートなし）を通じ、WordPressが生成した実際のHTTPS HTMLと素材を取得します。対象はWordPress 7.1.5とTwenty Twenty-Fiveです。スクリプト入りカスタムHTMLブロックには未加工HTMLの保存権限が必要です。WordPressのフィルタリングを避けるために公開側の権限を変更しないでください。4種類の静的埋め込みはモックHTTPS APIを使用し、WordPress上で実PHP保存するものではありません。PHP版には別途安全で書き込み可能な非公開親フォルダが必要です。任意のローカル互換性検査で、稼働中WordPressを変更しません。

## 実配送の検査

公開ドキュメントルートが独立した非公開・廃棄可能なHTTPS検証先を使います。本番サイトの別名URLではないことを確認してください。許可されたアドレスと契約先が認めた送信元だけを使います。

~~~sh
npm run build
node tests/prepare-delivery.mjs
~~~

2番目のコマンドはローカルのエディターで1件限定の異なるZIPと対応する非公開キーを `.tmp/acceptance/` に作成します。送信は行いません。キーのファイルはサーバーに置かないでください。ファイル名で検証対象を確認し、対応する設定画面でローカルメールまたはSMTPを選び、別々に検査します。

1. 展開するのは対象のZIPだけです。実サイトと公開フォルダを共有しない検証先に置き、第三者からアクセスできないようにします。
2. 管理者通知の確認を最初に行う場合、設定画面のテスト送信と自動返信はオフのままにします。設定の保存後、承認済みのアドレスと試験項目を入力し、確認画面で1回だけ送信します。設定画面のテスト送信は別のメールです。
3. 受信箱と迷惑メールフォルダで件名の試験番号を照合します。届かない場合は再送せず、送信サービスの記録とバウンスを確認します。認証結果は受信側が付けたヘッダーを確認します。
4. 自動返信を別途試す場合は新しい検証環境でTurnstileを設定します。通知先と返信先の両方を確認し、2通の配送を予定してください。
5. 終了後は試験専用の設置物を撤去し、対応する非公開データと認証情報を管理者の手順で処理します。実メール原本、鍵、メールアドレスはリポジトリに残しません。

任意のオフライン検査では `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` を印字された正確な試験番号と受信メールシステムの認証サービスIDで実行します。返信2通の検査には `--expect-reply`、Reply-Toを有効にした場合は `--expect-reply-to` を使用します。メールの役割、文字コード、構造を検証します。対応するAuthentication-Resultsヘッダーを集計しますが、署名自体を検証するものではありません。不明は不確定です。配送先、記録された判定結果、アドレスの正確さは別途確認してください。

## 言語の追加

`src/ui-locales.ts` に言語コードと各言語での表示名称を登録します。編集画面の文言、`src/dialog-locales.ts` のダイアログ、`src/runtime-locales.ts` のフォーム標準文言を翻訳し、`FORM_LOCALES` と `src/schema.mjs`・`src/schema.json` を揃えます。利用者が入力したラベルやテンプレート本文は変更しません。READMEと各ドキュメントの翻訳・相互リンク、設定画面・設置・メールガイドの翻訳、対応言語の制作依頼書を追加し、`npm test`、`npm run test:dom`、`npm run browser` を実行します。
