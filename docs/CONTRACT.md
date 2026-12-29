# Project and runtime contract (for developers)

English · [日本語](CONTRACT.ja.md) · [简体中文](CONTRACT.zh-Hans.md) · [繁體中文](CONTRACT.zh-Hant.md) · [한국어](CONTRACT.ko.md) · [Español](CONTRACT.es.md) · [Français](CONTRACT.fr.md) · [Deutsch](CONTRACT.de.md) · [Português (Brasil)](CONTRACT.pt-BR.md)

| Module | API | Result |
| --- | --- | --- |
| src/templates.ts | template(index = 0) | Fresh Project with unique field IDs. Indices 0–83. The original 0–19 retain their order. |
| src/model.ts | field(type, label?, hint?, width = 12) | Field with stable ID, layout span and optional choices. |
| src/model.ts | parse(json) | Validated v1 Project or exception. Input limited to 6,000,000 UTF-8 bytes, 300 fields and ten conditions per field. |
| src/render.ts | render(root, project, key, editing?, endpoint?, external?, hills?, instance?) | Mounts into an HTMLElement. No endpoint means no network submission. Use a distinct safe CSS class for key. |
| src/render.ts | visible(field, values), calculate(field, input) | Boolean visibility or integer string. Empty on missing or unsafe result. |
| src/style.ts | styles(project, key, hills, inherit?, device?) | Scoped CSS. The final device override is for the editor. |
| src/export.ts | buildZip(project, api, mode, setupLang?) | Browser Promise for bytes and setup secret. Pass null for PHP. The optional setup language defaults to the form language. The editor passes its UI language; the setup language stays independent of the public form language. Requires build-time assets and Web Crypto. |
| src/export.ts | snippet(path, mode, api) | Embedding string. Use a trailing slash, no user-supplied executable content. |

The form and editor language are independent. The supported Project lang codes are `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`. Built-in controls and validation/status messages follow the form language. Existing labels, options, headings, custom messages and mail content are not translated automatically; author them in the intended language.

Project JSON is checked against [the generated schema](../src/schema.json) and ordered dependency rules. Edit [schema.mjs](../src/schema.mjs) and regenerate the JSON together. Rules can reference earlier answers only. Operators are exact equality, inequality, numeric greater/less and substring. Conditions combine using all/any. Calculations accept an integer source, multiplier and offset. Fields are ordered within steps. Grid and Flex use 12 spans, with tablet and mobile overrides at 768px and 480px of available width. The editor can force the tablet view.

Text validation presets are digits, ASCII letters, alphanumeric, Japanese katakana and seven digits. The local address dictionary accepts one seven-digit key followed by a space and public address per line. It ships empty. Use licensed data only. Furigana is manually entered. Repeats contain up to ten text inputs. File and signature fields share five attachments. A signature is an image and makes no claim about identity or legal effect.

Older v1 files can omit the additional theme keys. Use `titleFont`, `titleWeight` and `titleColor` for headings. The submit button accepts `buttonAlign` (stretch, left, center or right), `buttonRadius`, `buttonHeight` (minimum height), `buttonSize`, `buttonText` (foreground hex color) and `gradientAngle` (degrees). The button caption is the top-level `button` string. Field device styles also support `font`, `labelSize`, `labelWeight`, `labelColor`, `inset` (vertical input padding) and `lineWidth`. Dimensions use CSS pixels. Copying a style replaces the target device overrides except the 12-column span. Other device overrides remain intact.

Styling accepts font presets, colors, spacing, borders, radius, shadow, header art, logos and button gradients. Permitted root declarations include line-height, letter-spacing, word-spacing, font-weight, text-transform, border-style, text-decoration, font-style, background-color and --pf-* variables. Examples include `--pf-gap: 24px; --pf-focus: #1d4ed8;`. Arbitrary selectors, scripts, SVG and raw HTML imports are rejected. Text fields accept one attribute per line such as `autocomplete=given-name`. Use verified designs only when embedding into sites with data-attribute-driven scripts.

## Template files

Use a plain version 1 Project for a [personal template](TEMPLATES.md). The import panel enforces the same 6,000,000-byte file limit. `projectJSON(project)` falls back to compact JSON when indentation would push a validated project over the limit. It stores the validated project, industry key and purpose number under a separate browser storage key per snapshot. JSON backup includes the project only. The visual tour does not read this collection. The downloadable agent brief is assembled from static documentation, the public example and the schema at build time and is available in all supported locales (see [the authoring brief](TEMPLATE-AGENT.md)).

The optional theme.presentation selects stack (default), side (a cover beside the fields from 680px when the configured width also allows it), band, ruled, panorama, spotlight, round, folio, jacket or archway. The optional eyebrow is plain text with an 80-character limit. Integer theme.coverX and theme.coverY position the cover from 0 to 100 percent. Data URI covers remain in editable JSON and become a relative cover.webp, cover.png or cover.jpeg file in the deployment ZIP. Logos and image fields use relative paths too. Identical image URLs share a single file in the ZIP. The importer checks base64 decoding and basic container markers. It does not fully decode the image or remove embedded metadata. Mincho and Gothic use local system fonts. Inspect fallback fonts and wrapping on target devices.

## Recovery and repeat embeds

The editor checks whether another tab has changed the stored project before saving. If storage fails or the saved content differs, the editor keeps the in-memory design, offers a JSON backup and requests a browser exit warning. Browser warnings are best effort. Concurrent writes are not atomic. Save a file before closing the tab.

The optional draft is scoped by project key, endpoint, page path and embed index. The script counts copies with the same script URL in document order. Keep that order stable for draft restoration. A direct call to `render` accepts an explicit zero-based instance number. Drafts exclude repeats, files, signatures and hidden answers. The draft key changed in this version. Earlier drafts are not migrated.

## Response lifecycle

- A same-origin GET to submit.php returns a one-hour session token and public challenge key. POST uses multipart fields named by ID, a token, honeypot and optional challenge. Repeats use an array. A signature is a base64 PNG data URL. A successful PHP response returns JSON with ok set to true.
- The client queues initial requests for the same endpoint within a document, refreshes an unused token after 55 minutes and waits for verification before posting. A rejected session can request a fresh token on the visitor’s next submit. A timeout or lost acknowledgement does not trigger a second POST. Ask the recipient to check receipt before retrying. External APIs must implement their own duplicate protection.
- Hidden/disabled fields are omitted. PHP recomputes calculations. A hidden source hides its dependent chain. An empty optional number leaves an optional calculation blank. A required calculation needs a value from its source. Both the product and sum must fit a JavaScript safe integer. Times use Asia/Tokyo, inclusive start, exclusive end. The locked response counter covers the installation folder. The per-IP throttle allows twelve POST attempts per ten minutes after token checks.
- CSV is keyed by field IDs. SQLite/MySQL store a receipt ID, time and JSON. Private attachment names combine receipt and field ID. Never serve them directly. Admin routing compares a single field ID and one exact answer. Reply uses the first provided email. Message variables are `{{answers}}` or `{{fieldId}}` using the actual ID. The auto-reply has an escaped HTML heading, body, footer, colors and a text alternative.
- The optional HTTPS webhook receives JSON with receipt and answers. Binary attachments stay local. The static API version instead sends raw multipart data, including controls for the honeypot. Handle all trust decisions on that API. Successful responses must use HTTP 2xx, without redirects.
- A same-origin folder is required for the default PHP handler. Cross-origin iframe cookies can be blocked. Namespace mode scopes outgoing styles. Host CSS can still affect light DOM. Shadow DOM isolates local styles while allowing inherited properties. Inherit uses host typography. PHP includes resolve via DOCUMENT_ROOT. Put the script/iframe snippet inside the body at the desired position, not the head. Do not nest forms.
