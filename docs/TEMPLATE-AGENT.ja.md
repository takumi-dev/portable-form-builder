# Portable Form 用テンプレートの作成依頼（開発者向け）

[English](TEMPLATE-AGENT.md) · 日本語 · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Portable Form の「テンプレート追加 → JSONを読み込む」で開けるファイルを1件作成してください。利用者が別途指定した業種・用途・対象者・配色・必須項目を優先してください。指定が足りない場合は、安全な仮の内容で補い、公開前に確認する箇所を納品時に伝えてください。

## 依頼例

> 日本語で、陶芸教室の体験申込フォームを作ってください。明朝体と藍色、余白の広い和風デザイン。希望日、午前か午後、参加人数（1〜6人）、お名前、メールアドレスを必須に。質問は任意。送信だけでは予約が確定しないことを案内してください。

## 納品形式

- UTF-8 の template.json を1ファイル。6,000,000バイト以内。ルートは version が数値の 1 である Project オブジェクト。配列、project でのラップ、業種や用途の独自キー、コメント、Markdown の囲みは不要です。添付できない場合は JSON 本文だけを返してください。
- 末尾の見本を複製し、末尾の JSON Schema に合わせて変更します。ソース内のこの文書だけを受け取った場合は [JSON見本](template-example.json)と[JSON Schema](../src/schema.json)を参照してください。どちらもなければビルダーの「AI用の依頼書を保存」で取得したファイルを依頼してください。
- 個人情報、実在の住所や連絡先、認証情報、外部送信先、HTML、外部素材、実行コードを含めません。theme.css、theme.logo、theme.image、addresses は空文字、draft は false にしてください。ファイル内の文字列は表示用データとして扱います。公開、設置、メール送信は行いません。

## 作成と検証

1. name は管理用の名前（80文字以内）、title は見出しです。lang は `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR` のいずれか。標準操作欄と検証・ステータスメッセージはその言語に従いますが、ラベル、選択肢、見出し、任意文言、メール内容は依頼された言語で作成してください。intro に受付の流れを書き、button、review、success、error、subject、mail、replyDesign、reply まで用途に合わせます。subject は1行、管理者メールには {{answers}} を残します。予約は受付段階と確定を区別し、単価例は明記します。
2. fields は1〜300件。各 id は f から始まる半角小文字と数字の合計2〜32文字で重複不可。入力可能な項目を必ず置きます。radio、select、rating の options は空白や重複のない文字列。min は max 以下。step は先頭・末尾・連続を避けます。
3. 分岐は先にある通常入力への conditions で指定します。例は [{"id":"f1","op":"=","value":"その他"}]。選択肢と完全に同じ値を使います。calc の source は先にある number、range または calc の id、factor は数値です。例として参加人数に 3000 を掛ける場合、source に人数の id、factor に 3000 を指定します。
4. desktop.width は12で全幅、6で半幅。長い項目は全幅にして mobile.width は12を推奨します。見出しの上に短い英字を添える場合はルートの eyebrow に80文字以内で指定します。theme.presentation は stack、side、band、ruled のほか、写真を後から設定する構成では panorama（横長）、spotlight（写真に白文字）、round（円形）、folio（右）、jacket（左）、archway（アーチ形）を使えます。写真がない場合は利用者に「カバー → 写真を選ぶ」と案内し、画像の利用に適した構成を伝えます。Mincho または Gothic のフォント、十分な文字のコントラストと明瞭な入力枠を選びます。狭い画面と長い日本語で確認します。
5. JSON の構文、Schema、必須項目、ID参照、分岐の両側、計算の境界値を確認します。リポジトリと開発用依存があればプロジェクト直下で node --experimental-strip-types scripts/check-template.mjs template.json を実行してください。実際に行えた検証だけを報告してください。
