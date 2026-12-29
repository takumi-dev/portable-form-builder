# Portable Form 用テンプレートの作成依頼（開発者向け）

[English](TEMPLATE-AGENT.md) · 日本語 · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Portable Form の「テンプレート追加 → JSONを読み込む」で開けるファイルを1件作成してください。業種・用途・対象者・配色・必須項目は依頼者の指定を優先します。未指定の内容は安全な仮データで補い、公開前の確認事項を納品時に伝えてください。

## 依頼例

> 日本語で、陶芸教室の体験申込フォームを作ってください。明朝体と藍色、余白の広い和風デザイン。希望日、午前か午後、参加人数（1〜6人）、お名前、メールアドレスを必須に。質問は任意。送信だけでは予約が確定しないことを案内してください。

## 納品形式

### ファイル

- UTF-8 の `template.json` 1件（6,000,000バイト以内）。ルートは `version: 1`（数値）の Project オブジェクト。
- 配列、`project` でのラップ、業種・用途の独自キー、コメント、Markdown の囲みは不要です。添付できない場合は JSON 本文のみ返します。

### 参照する仕様

- 末尾の見本を複製し、JSON Schema に従って変更します。
- この文書だけを受け取った場合は [JSON見本](template-example.json) と [JSON Schema](../src/schema.json) を参照します。両方なければ、ビルダーの「AI用の依頼書を保存」で取得したファイルを依頼してください。

### 含めないもの

- 個人情報、実在の住所・連絡先、認証情報、外部送信先、HTML、外部素材、実行コード。
- `theme.css`、`theme.logo`、`theme.image`、`addresses` は空文字、`draft` は false。
- 文字列は表示用データとして扱います。公開・設置・メール送信は行いません。

## 作成と検証

### 1. 基本情報と言語

- `name` は管理用名称（80文字以内）、`title` は見出し。
- `lang` は `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR` のいずれか。
- 標準操作欄、検証・ステータスメッセージはその言語に従います。ラベル、選択肢、見出し、任意文言、メール内容は依頼された言語で作成します。
- `intro` に受付の流れを記載し、`button`、`review`、`success`、`error`、`subject`、`mail`、`replyDesign`、`reply` も用途に合わせます。
- `subject` は1行、管理者メールには `{{answers}}` を残します。予約受付と予約確定を区別し、単価例は明記します。

### 2. 入力項目

- `fields` は1〜300件。各 `id` は `^f[a-z0-9]{1,31}$` に一致し、重複不可。入力可能な項目を必ず含めます。
- `radio`、`select`、`rating` の `options` は空文字・重複のない文字列。 `min` ≤ `max`。
- 改ページ（`step`）は先頭・末尾・連続を避けます。

### 3. 条件分岐・計算

- `conditions` は先にある通常入力を参照し、選択肢と完全に同じ値を使います。例：`[{"id":"f1","op":"=","value":"その他"}]`
- `calc` の `source` は先にある `number`、`range`、`calc` の ID、`factor` は数値。人数×3000なら `source` に人数の ID、`factor` に 3000 を指定します。

### 4. レイアウト・デザイン

- `desktop.width` は12で全幅、6で半幅。長い項目は全幅にし、`mobile.width` は12を推奨します。
- 見出しの上の短い英字はルートの `eyebrow`（80文字以内）。
- `theme.presentation` の種類：

  | 写真なしでも使える構成 | 後から写真を設定する構成 |
  | --- | --- |
  | `stack` / `side` / `band` / `ruled` | `panorama`（横長） / `spotlight`（白文字） / `round`（円形） / `folio`（右） / `jacket`（左） / `archway`（アーチ形） |

- 写真が未指定なら「カバー → 写真を選ぶ」からローカル画像を選ぶよう案内し、適した構成を提案します。
- Mincho または Gothic、十分な文字コントラスト、明瞭な入力枠を選びます。狭い画面や長い日本語で確認します。

### 5. 納品前のチェック

- JSON 構文・Schema・必須項目・ID参照・分岐の両側・計算の境界値を検証。
- リポジトリと開発用依存があれば、プロジェクト直下で実行します。

~~~sh
node --experimental-strip-types scripts/check-template.mjs template.json
~~~

実際に行った検証だけを報告してください。
