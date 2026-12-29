# Portable Form Builder

[English](README.md) · 日本語 · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[オンラインデモでフォームを作る](https://takumi-dev.github.io/portable-form-builder/?ui=ja)**

[公式サイト・使い方](https://takumi-dev.github.io/portable-form-builder/site/?lang=ja) · [実際のホームページへの埋め込み見本](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=ja) · [画像付きの使い方マニュアル](https://takumi-dev.github.io/portable-form-builder/site/guide/ja.html)

デモから直接フォームを作り、設置用のZIPファイルをダウンロードできます。パソコンへのインストールは不要です。

お問い合わせ・予約・申込みなどのフォームを、ブラウザで自由に作成できます。作ったフォームを自分のホームページやレンタルサーバーに設置して使えます。

会員登録なしで、フォームの作成から書き出しまで、すべての機能を利用できます。

## パソコンでフォームを作る（ダウンロード版）

オンライン版の代わりに、自分のパソコンでビルダーを使うこともできます。

1. [すぐ使えるZIPをダウンロード](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip)します。
2. ダウンロードしたZIPファイルを展開（解凍）します。
3. 展開したフォルダにある `index.html` をダブルクリックし、ブラウザで開きます。

Node.jsやnpmのインストール、コマンドの入力は不要です。このZIPは編集用のビルダー本体です。作ったフォームの設置用ZIPは、ビルダーの「出力」から別にダウンロードします。

## できること

- **デザインも項目も自由に。** 項目の配置、余白、配色、文字、スマホ表示を細かく調整できます。84種類の見本のほか、[自分で作ったフォームを独自テンプレートとして追加・保存](https://takumi-dev.github.io/portable-form-builder/site/templates/ja.html)し、再利用できます。
- **既存サイトにそのまま組み込む。** 作ったフォームを今あるホームページの中に表示したり、独立したフォームページとして設置したりできます。[設置・埋め込み手順](https://takumi-dev.github.io/portable-form-builder/site/install/ja.html)
- **個人情報を自分で管理する。** 設置したフォームの回答は、メールで受け取るほか、MySQLデータベースやCSVファイル、SQLiteにも保存できます。自分で管理するサーバーに設置するセルフホスティング方式で、適切な設定のもとで個人情報を管理しながら利用できます。
- **受付機能も備える。** 回答内容に応じた質問の切替、自動計算、確認画面、ファイル添付、回答の保存、メール通知に対応。出力回数の制限や強制的なロゴ表示はありません。

実際の回答を受け付ける前に、ご自身の設置環境でHTTPS、データ保存先、迷惑送信対策、メール到達性を確認してください。

[画像付きの使い方](https://takumi-dev.github.io/portable-form-builder/site/guide/ja.html) ・ [設置手順](https://takumi-dev.github.io/portable-form-builder/site/install/ja.html) ・ [個人情報の取り扱いと安全対策](https://takumi-dev.github.io/portable-form-builder/site/security/ja.html)

[メールの設定・迷惑メール対策](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=ja)

編集画面とフォームの標準表示は、日本語・英語・中国語（簡体字・繁体字）・韓国語・スペイン語・フランス語・ドイツ語・ブラジルポルトガル語の9言語に対応します。編集画面の言語は上部から、フォームの言語は設定から個別に選択できます。テンプレートの文章や入力した内容は自動翻訳されません。設置・メール設定のガイドも9言語に対応しています。

## スクリーンショット

**フォームの作成画面**。項目を選んでレイアウト・配色・文字を調整でき、画面上部の言語選択から編集画面の表示言語をすぐに切り替えられます。

![日本語のフォーム編集画面](docs/images/editor-ja.png)

| スマートフォン表示 | ZIPの出力・設置方法 |
| --- | --- |
| ![日本語フォームのスマホプレビュー](docs/images/mobile-ja.png) | ![日本語の出力画面](docs/images/export-ja.png) |

| テンプレート一覧 | PHPフォームの初期設定 |
| --- | --- |
| ![日本語のテンプレート選択画面](docs/images/templates-ja.png) | ![日本語の初期設定ウィザード](docs/images/setup-ja.png) |

| ヘアサロンの予約 | 温泉旅館の宿泊相談 |
| --- | --- |
| ![日本語の美容室予約フォーム](docs/images/template-1-ja.png) | ![日本語の宿泊相談フォーム](docs/images/template-2-ja.png) |

## 既存のホームページに入力欄だけを載せる

フォームをすでにあるページに入れる場合は、出力画面の「既存ページに埋め込む」で **入力欄だけ（外枠なし・おすすめ）** を選ぶと、フォーム独自のタイトル、カバー画像、背景、枠線と影が消え、サイト側の背景がそのまま見えます。ページに合わせて横幅が広がり、文字の基本設定もサイトから引き継ぎます。質問のラベル・入力欄・送信ボタン・入力チェック・確認画面は残り、入力欄やボタンの色はフォームで選んだ設定のままです。

フォームのタイトルやカバーも表示したい場合は「フォーム全体のデザインを維持」を選択してください。単独ページの表示には影響しません。

[実際の見え方を切り替えて試す](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=ja)

| 入力欄だけ（外枠なし） | フォーム全体のデザイン |
| --- | --- |
| ![入力欄だけ（外枠なし）](docs/images/embedded-fields-ja.png) | ![フォーム全体のデザイン](docs/images/embedded-design-ja.png) |

## 業種別テンプレートを使う

**写真付きの見本は[テンプレートギャラリー](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=ja)で試せます。** 80種類を収録し、スマホ幅での確認や、ビルダーでの写真の差し替えができます。[写真の選び方](https://takumi-dev.github.io/portable-form-builder/site/templates/ja.html)

全84種類のうち66種類が日本語です。美容、医療、飲食、宿泊、不動産、建築、士業、教育、保育・介護、IT、製造、小売、イベント、スポーツ、自動車、ペットの16業種に各4種類を追加しました。業種・用途・フォーム言語を組み合わせて探せます。

**テンプレート → ＋ テンプレート追加** から編集中のフォームや外部のJSONを保存できます。「AI用の依頼書をコピー」には見本と仕様書が入ります。編集中の内容は含みません。マイテンプレートはブラウザ内に保存されるため、大切なものはJSONを控えてください。

[追加マニュアルとAIへの依頼例](https://takumi-dev.github.io/portable-form-builder/site/templates/ja.html) ・ [見本JSON](docs/template-example.json) ・ [作成仕様（開発者向け）](docs/TEMPLATE-AGENT.ja.md)

## まず試す

**[オンラインデモでフォームを作る](https://takumi-dev.github.io/portable-form-builder/?ui=ja)** — インストール・アカウント登録・ビルドは不要です。ブラウザ上でテンプレートを選んで編集し、プレビューで動作やスマホ表示を確認できます。閲覧だけのデモではなく実際のビルダーなので、編集用JSONの保存や「出力」から設置用ZIP（PHP版または外部API連携版）のダウンロードまで、そのまま行えます。出力しただけではフォームは公開されません。ZIPを展開してご自身のサーバーへ転送・初期設定してください。PHP版では出力時に表示されるセットアップキーも控えてください。

1. 画面上部の言語選択で「日本語」を選びます。編集中の資料は先に「JSONを保存」で控えを作ります。「テンプレート」で「見積もり」と検索し、「見積もり依頼」→「フォームを置き換え」を選びます。
2. プレビューで Hours に 12 を入力します。80倍の960が表示されます。Scope の Other を選ぶと補足欄が現れます。プレビューでは実送信しません。
3. 編集に戻り、項目を選んで名前や幅を変更します。幅は12分割で、6なら半分です。Shiftを押しながら複数選択できます。狭い画面では上部の＋と調整ボタンで左右のパネルを開きます。
4. 設定で確認画面や送信後の文面を編集します。編集画面の言語と、フォームに表示される標準UIの言語は別設定です。入力したラベルや文章、テンプレート内容の自動翻訳は行いません。
5. 左上のメニューで「JSONを保存」を選びます。再編集は「JSONを読込」です。自動保存は同じブラウザの1案件分です。テンプレートを切り替える前にも保存してください。
6. 「出力」→「レンタルサーバーに設置」→「設置用ZIPを保存」を選び、画面を閉じる前にキーを控えます。「設置の流れを詳しく見る」で、転送から動作確認までの手順が開きます。ZIPを展開して install.html を開いても読めます。[設置条件とトラブル対処](https://takumi-dev.github.io/portable-form-builder/site/install/ja.html)もご覧ください。

**自動保存の警告が出たら**、ページを閉じずに警告内の「JSONを保存」を押し、ダウンロードしたファイルを確認してください。別のタブで保存内容が変わった場合も、開いているタブの編集内容をJSONで控えられます。

[公開前の一括検査（開発者向け）](docs/LOCAL.ja.md)も用意しています。書き出したZIPを使い、Dockerとブラウザの検査結果を別々に記録します。

## フォームの内容を残してデザインを試す

左の「テンプレート」から「ホテル」や「署名」などの用途で検索します。カードを押すと、送信せずに入力やステップ移動を試せます。「今の項目で試す」に切り替えて、スマホ幅で文字の折り返しも確認できます。

| 選択 | 反映する内容 |
| --- | --- |
| デザインだけ反映 | テーマ、カバー、カスタムCSSを入れ替えます。項目、項目ごとのスタイル、条件、計算、ロゴ、通知設定は残ります。 |
| フォームを置き換え | 項目や設定を含む見本全体に切り替えます。 |

どちらも編集中は ⌘ / Ctrl + Z で元に戻せます。再読み込みすると操作履歴は消えます。

- 見出しや送信ボタンを直接クリックすると、右側に専用の設定が開きます。色はスウォッチまたは6桁のカラーコードで指定します。
- 「スタイルをコピー」→別の項目を選択→「貼り付け」で、選択中の端末に明示した設定を移します。貼り付け先の幅は維持します。Shiftを押しながら複数選択すると、一度に反映できます。
- 項目の上半分にドロップすると手前、下半分にドロップすると直後に入ります。選択して Alt / Option + ↑・↓ でも移動できます。

## 動作確認環境

フォームの作成から設置まで、次の環境で動作を確認しています。

- **パソコン・スマートフォンの表示：** MacのChrome・Firefox・Safariで、パソコンとスマートフォンの画面幅を確認しました。自動検査でもChromium・Firefox・WebKitを使用しています。
- **レンタルサーバーへの設置：** HTTPSに対応した共有レンタルサーバーでの設置のほか、PHP 8.2〜8.5、Apache、nginx/PHP-FPMを使った環境で検証しました。
- **回答の保存：** CSVファイル、SQLite、MySQL・MariaDBデータベースへの保存を確認しました。
- **既存サイトへの埋め込み：** 通常のHTMLページやWordPress、Bootstrap、Tailwindを使ったページで確認しました。
- **開発者向けのビルド確認：** Node.js 22.23.4・26.15.1でビルドと自動検査を確認し、24系もGitHub Actionsで検証しています。詳しくは [開発者向け手順](docs/LOCAL.ja.md)をご覧ください。

実際に回答受付を始める前に、ご自身のホームページに設置して、送信やメールの受信などをお試しください。

不具合や改善のご提案は、使用ブラウザ・PHPのバージョン・再現手順とともに[Issue](https://github.com/takumi-dev/portable-form-builder/issues)へご投稿ください。利用者の個人情報や認証情報は記載しないでください。脆弱性は[非公開の報告手順](https://takumi-dev.github.io/portable-form-builder/site/security/ja.html)をご利用ください。

## ソースコードからビルドする（開発者向け）

ソースコードを変更してビルダーを作り直したい場合は、次の手順で準備します。ダウンロード版を利用するだけなら必要ありません。

1. [GitHubリポジトリ](https://github.com/takumi-dev/portable-form-builder)の「Code」→「Download ZIP」からソースコードをダウンロードして展開するか、`git clone https://github.com/takumi-dev/portable-form-builder.git` で取得します。
2. [Node.js公式サイト](https://nodejs.org/)からLTS（長期サポート版）をダウンロードしてインストールします。通常、npmも一緒にインストールされます。
3. ターミナル（WindowsではPowerShellなど）を開き、次のコマンドでインストールできたことを確認します。

   ```sh
   node -v
   npm -v
   ```

4. ターミナルで `package.json` があるプロジェクトフォルダに移動し、次のコマンドを順番に実行します。

   ```sh
   npm ci
   npm run build
   ```

5. ビルドが終わったら、生成された `dist/index.html` をブラウザで開きます。

npmを利用している場合は `npm install portable-form-builder` で導入し、`node_modules/portable-form-builder/dist/index.html` をブラウザで開けます。ビルドは不要です。JavaScriptのimport APIではなく、ビルド済みのブラウザ用ファイルを配布しています。


## 既存サイトへの設置例（開発者向け）

設置するページはHTTPSにしてください。HTTPの公開ページでは、安全のためフォームの回答を受け付けません。

専用フォルダ `contact/` に展開したファイルを置き、HTMLの本文（body）の表示したい位置に次を挿入します。headや別のフォームの中には置かないでください。

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

ページ側のCSSを反映したい場合は「出力」→「既存ページに埋め込む」で「サイトの文字設定に合わせる」 を選びます。完全に別ページとして管理したい場合は iframe を選びます。詳細は[出力とデータ仕様（開発者向け）](docs/CONTRACT.ja.md)を参照してください。

独自コードはMITです。[同梱ライブラリのライセンスと著作権表示](docs/THIRD-PARTY.ja.md)は保持してください。

[ローカル実行・Docker・テスト手順（開発者向け）](docs/LOCAL.ja.md)
