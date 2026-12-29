# データと出力の仕様（開発者向け）

[English](CONTRACT.md) · 日本語 · [简体中文](CONTRACT.zh-Hans.md) · [繁體中文](CONTRACT.zh-Hant.md) · [한국어](CONTRACT.ko.md) · [Español](CONTRACT.es.md) · [Français](CONTRACT.fr.md) · [Deutsch](CONTRACT.de.md) · [Português (Brasil)](CONTRACT.pt-BR.md)

| モジュール | API | 戻り値・動作 |
| --- | --- | --- |
| src/templates.ts | template(index = 0) | 項目IDが重複しない新規Project。インデックスは0〜83。従来の0〜19の順序は維持しています。 |
| src/model.ts | field(type, label?, hint?, width = 12) | 固定ID、配置幅、必要に応じた選択肢を持つField。 |
| src/model.ts | parse(json) | 検証済みv1 Project。不正なら例外。UTF-8で6,000,000バイト、300項目、項目ごとに条件10件まで。 |
| src/render.ts | render(root, project, key, editing?, endpoint?, external?, hills?, instance?) | HTMLElementに描画。endpointがなければ外部送信しません。keyには他と重複しない安全なCSSクラスを使います。 |
| src/render.ts | visible(field, values), calculate(field, input) | 表示可否の真偽値、または整数の文字列。値がない場合や安全でない結果は空文字。 |
| src/style.ts | styles(project, key, hills, inherit?, device?) | スコープ付きCSS。最後のdevice指定はエディター用です。 |
| src/export.ts | buildZip(project, api, mode, setupLang?) | ZIPのバイト列と初期設定キーを返すブラウザ用Promise。PHP版はapiにnullを指定。省略時のsetupLangはフォーム言語。エディターはUI言語を指定し、公開フォームの言語とは独立させます。ビルド時素材とWeb Cryptoが必要です。 |
| src/export.ts | snippet(path, mode, api) | 埋め込み用文字列。パス末尾にスラッシュを付け、利用者由来の実行コードは入れません。 |

フォーム言語とエディターのUI言語は独立しています。Projectのlangには `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR` を指定できます。生成フォームの標準操作欄と検証・ステータスメッセージはフォーム言語に従います。既存のラベル、選択肢、見出し、任意文言、メール内容は自動翻訳されません。目的の言語で作成してください。

Project JSONは[生成済みスキーマ](../src/schema.json)と項目間の参照規則で検証します。[schema.mjs](../src/schema.mjs)を変更した場合はJSONも再生成します。条件と計算の参照先は前の項目に限定しています。演算子は完全一致、不一致、数値の大小、部分一致で、条件の結合は全件一致またはいずれか一致です。計算は整数の値、係数、加算値を使います。項目はステップ内で順序付けられます。GridとFlexは12分割で、有効幅768px・480pxでタブレット・スマホ向けの上書き指定が適用されます。エディターではタブレット表示を強制できます。

文字列の検証プリセットは数字、半角英字、半角英数字、カタカナ、7桁の数字です。住所補完は「7桁の郵便番号、半角空白、住所」を1行ずつ登録します。全国辞書の同梱や外部照会はありません。適切な利用許諾のあるデータのみ使用してください。ふりがなは手入力です。繰り返し項目はテキスト入力10件、ファイルと署名は合わせて添付5件までです。署名は画像であり、本人性や法的効力を保証するものではありません。

旧v1の追加テーマキーは省略できます。見出しは `titleFont`、`titleWeight`、`titleColor`。送信ボタンは `buttonAlign`（stretch、left、center、right）、`buttonRadius`、`buttonHeight`（最小高さ）、`buttonSize`、`buttonText`（文字の16進色）、`gradientAngle`（度）で設定します。ボタンの文言はルートの `button` です。項目ごとのデバイス別スタイルでは `font`、`labelSize`、`labelWeight`、`labelColor`、`inset`（上下の入力余白）、`lineWidth` に対応しています。値の単位はCSSピクセルです。スタイルのコピーでは12列の幅を除く対象デバイスの上書き指定だけを置き換えます。他のデバイスは変更しません。

スタイルはフォントプリセット、色、間隔、枠線、角丸、影、見出しの装飾、ロゴ、ボタングラデーションに対応します。許可するルートのCSS宣言は line-height、letter-spacing、word-spacing、font-weight、text-transform、border-style、text-decoration、font-style、background-color、--pf-* 変数などです。例：`--pf-gap: 24px; --pf-focus: #1d4ed8;`。任意のセレクター、スクリプト、SVG、生HTMLは受け付けません。テキスト項目には `autocomplete=given-name` のように1行につき属性1個を設定できます。data属性に基づくスクリプトが動くサイトへ埋め込む場合は、確認済みデザインだけ使用してください。

## テンプレートファイル

[個人用テンプレート](TEMPLATES.ja.md)には通常のバージョン1 Projectを使用します。読み込み上限は同じく6,000,000バイトです。整形すると上限を超える検証済みProjectには、`projectJSON(project)` がコンパクトJSONを返します。スナップショットごとに検証済みProject、業種キー、用途番号を別のブラウザ保存キーで管理します。JSONバックアップにはProjectのみ含まれます。画面見本はマイテンプレートを読み込みません。ダウンロードできるエージェント用依頼書は文書、公開用の見本、スキーマからビルド時に生成し、各対応言語版を用意しています（[作成仕様](TEMPLATE-AGENT.ja.md)）。

省略可能なtheme.presentationは stack（既定）、side（幅設定が許せば680pxから項目とカバーの左右分割）、band、ruled、panorama、spotlight、round、folio、jacket、archwayです。省略可能なeyebrowは80文字以内の平文。theme.coverX、theme.coverYは0〜100の整数（%）でカバー位置を指定します。データURIのカバーは編集用JSONに保存され、設置ZIPには相対パスのcover.webp、cover.png、cover.jpegのいずれかとして書き出されます。ロゴや画像項目も相対パスです。同一の画像URLはZIP内で1ファイルを共有します。読み込み時はbase64デコードと基本的なファイル形式を検証しますが、画像全体のデコードや埋め込みメタデータの除去は行いません。明朝・ゴシックは端末のシステムフォントを使います。使用端末の代替フォントと改行を確認してください。

## 復旧と複数埋め込み

エディターは保存前に別タブが保存データを変更していないか確認します。保存失敗または内容が違うときはメモリ上のデザインを保持し、JSONバックアップを案内してブラウザの離脱警告を要求します。ブラウザ警告はベストエフォートです。並行書き込みはアトミックではないため、閉じる前にファイルを保存してください。

任意の下書きはProjectキー、送信先、ページパス、埋め込みインデックスごとに分離します。同じスクリプトURLの埋め込みを文書順に数えます。下書きを復元するため、その順序は固定してください。`render` を直接呼び出す場合は0始まりのインスタンス番号を指定できます。下書きに繰り返し、ファイル、署名、非表示項目は含みません。この版では下書きキーが変更されているため、旧版の下書きは引き継ぎません。

## 受付処理の流れ

- 同じオリジンのsubmit.phpへのGETで1時間有効なセッショントークンと公開チャレンジキーを返します。POSTではID名のmultipartフィールド、トークン、ハニーポット、任意のチャレンジを送ります。繰り返しは配列、署名はbase64 PNGのデータURLです。PHPの受理時にはokがtrueのJSONを返します。
- クライアントは文書内で同じ送信先への初回リクエストを順番待ちさせます。未使用トークンは55分後に更新し、確認後にPOSTします。セッション拒否時は次の送信操作で新しいトークンを要求できます。タイムアウトや受付応答の消失時は自動で再POSTしません。再送前に受付先に確認してください。外部APIは別途重複防止が必要です。
- 非表示・無効項目は送信しません。PHPが計算を再実行します。非表示の参照元は依存先も非表示にします。任意の数値が空なら任意の計算も空、必須計算には参照元の値が必要です。積と和はどちらもJavaScriptの安全な整数範囲内でなければなりません。受付時刻はAsia/Tokyo、開始は含み終了は含みません。ロック付き受付カウンターは設置フォルダ単位です。IP単位でトークン確認後のPOST試行を10分12回までに制限します。
- CSVは項目IDをキーにし、SQLite/MySQLは受付ID、時刻、JSONを保存します。非公開添付ファイル名は受付IDと項目IDを組み合わせます。直接配信しないでください。管理者通知先の振り分けは単一項目IDと回答の完全一致1条件です。返信先には最初の入力済みメールを使います。メールの変数は `{{answers}}` または実際のIDを使う `{{fieldId}}` です。自動返信にはエスケープ済みHTMLの見出し・本文・フッター・配色とプレーンテキスト版が含まれます。
- 任意のHTTPS Webhookには受付IDと回答のJSONを送ります。バイナリ添付はローカルに残ります。静的API版はハニーポット等の制御欄も含む生のmultipartを送るため、送信先で信頼判定をすべて行ってください。成功応答はリダイレクトなしのHTTP 2xxにします。
- 既定のPHP版は同一オリジンのフォルダを必要とします。別オリジンiframeではCookieがブロックされる場合があります。namespaceは自フォームのCSSの影響範囲を限定しますが、埋め込み先のCSSはlight DOMへ影響し得ます。Shadow DOMは継承属性を許しつつ自フォームのスタイルを分離します。inheritでは埋め込み先の文字設定を使います。PHP includeはDOCUMENT_ROOTで解決します。スクリプト・iframeの埋め込みコードはheadでなくbodyの目的の場所に置き、フォームの入れ子は避けます。
