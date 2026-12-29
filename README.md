# Portable Form Builder

English · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[Create a form in the online demo](https://takumi-dev.github.io/portable-form-builder/?ui=en)**

[Official website](https://takumi-dev.github.io/portable-form-builder/site/?lang=en) · [Try an embedded form](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=en) · [Illustrated user guide](https://takumi-dev.github.io/portable-form-builder/site/guide/en.html)

The demo is a working builder. Create your form and download the installation ZIP directly, without installing anything.

**Design freely. Export everything. Host anywhere.**

Build a contact form, quote request or multi-step application in your browser. Save the design as JSON. Export HTML, CSS and JavaScript with either a PHP handler for shared hosting or your own HTTPS endpoint. No account, export quota, required badge or builder API.

Use every feature, from designing a form to exporting it, without creating an account.

## Use the builder on your computer (download version)

You can also use the builder locally instead of opening the online version.

1. [Download the ready-to-use ZIP](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip).
2. Extract (unzip) the downloaded file.
3. Double-click `index.html` in the extracted folder to open it in your browser.

There is no need to install Node.js or npm, or type commands. This ZIP contains the builder itself. To install a form you create, download its separate deployment ZIP from **Export** in the builder.

## What you can do

- **Make it your own.** Fine-tune field placement, typography, colors and responsive layouts. Start with 84 templates or [create, import and save your own reusable templates](https://takumi-dev.github.io/portable-form-builder/site/templates/en.html).
- **Use it on an existing website.** Export HTML, CSS and JavaScript with scoped styles, Shadow DOM, an iframe or a PHP include. [Embedding instructions](https://takumi-dev.github.io/portable-form-builder/site/install/en.html).
- **Keep control of your data.** Responses from an installed form can be delivered by email or stored in a MySQL database, a CSV file or SQLite. Self-hosting lets you manage the data on your own server, provided it is configured securely.
- **Build complete forms.** Confirmation screens, conditional fields, calculations, attachments, data storage and email notifications are available, with no export quota or mandatory branding.

Test your own HTTPS, private storage, anti-abuse and email settings before accepting real responses.

[Illustrated user guide](https://takumi-dev.github.io/portable-form-builder/site/guide/en.html) · [Setup](https://takumi-dev.github.io/portable-form-builder/site/install/en.html) · [Security and privacy](https://takumi-dev.github.io/portable-form-builder/site/security/en.html)

[Email setup and spam prevention](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=en)

The editor and built-in form controls support English, Japanese, Simplified Chinese, Traditional Chinese, Korean, Spanish, French, German and Brazilian Portuguese. Choose the editor language directly in the header and the form language separately in Settings. Existing template text and custom labels retain their original language; installation and mail setup guides are also available in all nine languages.

## Screenshots

**Visual editor** — select fields, adjust layout, appearance and styling, and change the editor language directly from the header.

![English editor with a live form preview and styling controls](docs/images/editor-en.png)

| Mobile preview | Export and installation options |
| --- | --- |
| ![English phone-width preview](docs/images/mobile-en.png) | ![English export dialog](docs/images/export-en.png) |

| Template browser | Server setup |
| --- | --- |
| ![English template browser filtered to English content](docs/images/templates-en.png) | ![English PHP setup wizard](docs/images/setup-en.png) |

| Enterprise inquiry | Conference registration |
| --- | --- |
| ![English business inquiry template](docs/images/template-1-en.png) | ![English conference registration template](docs/images/template-2-en.png) |

## Show only the fields on an existing website

For an existing page, open Embed in an existing page under Export and choose **Fields only (no outer frame)**. The form's own title, cover, background, border and shadow disappear; the host page's background remains visible. The form fills the available width and inherits the site's basic typography. Question labels, inputs, the submit button, validation and confirmation remain, with the configured input and button colors.

Choose Keep the full form design if you also want the title, cover and frame. The standalone form page is unchanged.

[Try both appearances in the live sample](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=en)

| Fields only (no frame) | Full form design |
| --- | --- |
| ![Fields only (no frame)](docs/images/embedded-fields-en.png) | ![Full form design](docs/images/embedded-design-en.png) |

## Templates

Open the [interactive template gallery](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=en) (or **dist/collection.html** locally) for 80 photo layouts. Try the controls, switch to a phone width and open a design in the editor. Use **Cover → Choose a photo** to swap the image. [Photo guide](https://takumi-dev.github.io/portable-form-builder/site/templates/en.html)

Browse 84 starting points, including 66 Japanese-language forms. The new set covers 16 industries, from salon appointments and inn requests to machining quotes. Filter by industry, purpose and form language. Under **Templates → Add template**, save your current form or import a JSON file without replacing your work. **My templates** lives in this browser. Keep a separate JSON backup.

[Add a template or brief an agent](https://takumi-dev.github.io/portable-form-builder/site/templates/en.html) · [Example JSON](docs/template-example.json) · [Authoring rules (for developers)](docs/TEMPLATE-AGENT.md). The **Copy agent brief** and **Save agent brief** buttons include the example and schema, without your project data.

## Try it

**[Try the online builder](https://takumi-dev.github.io/portable-form-builder/?ui=en)** — no installation, account or local build is needed. Choose a template, edit your form and preview it in the browser. This is the full builder, not just a screenshot or read-only demo: you can save the editable project JSON and download a ready-to-deploy PHP or static/API ZIP directly from **Export**. Preview does not send responses, and exporting does not publish your form; unzip and upload it to your own host. Keep the setup key for PHP exports.

Select **Templates → Estimate → Replace form** to start a quote request. Save your current design as JSON first. Choose **Preview**, set Hours to 12, and check that the estimate becomes 960. Choose Other to reveal the additional brief. Preview never delivers a response.

1. Choose the editor language in the header. Select a field to edit its label, 12-column span and appearance. Shift-click to select several fields. Drag from Fields or Layers, or use the up/down buttons. Use the device buttons for field overrides.
2. Select Settings for review screens, draft opt-in, notifications and acceptance dates. Form language switches built-in runtime controls independently of the editor language. Your entered labels, messages and template text are not automatically translated.
3. Save JSON to keep an editable copy. The browser also stores the current design locally. Never enter passwords or private routing information in the design.
4. Choose Export → Web hosting → Download ZIP. Keep the matching setup key separately. Use Open installation guide or open install.html from the extracted archive. Expand Embed only when placing the form inside an existing page. Follow [installation](https://takumi-dev.github.io/portable-form-builder/site/install/en.html) before accepting any input.

**If autosave stops**, keep the tab open and use **Save JSON** in the warning. Check the download before leaving. If a different saved project is found, this tab keeps your edits in memory so you can back them up without replacing the other copy.

To check a build before deployment, see the [local release checks](docs/LOCAL.md#run-the-release-checks). The command exercises real exported archives and reports the Docker and browser stages separately.

### Try a design on your own form

Open **Templates** in the left panel and search for “hotel” or “signature”. Select a card to try the sample without sending any data. Use **My fields** to see your existing content in that theme, then check the phone view. **Apply design** replaces the theme, cover and custom CSS while retaining your fields, per-field overrides, rules, logo and messages. **Replace form** loads the entire example instead. Either action can be undone during this session.

Click a heading or submit button on the canvas to open its controls. Enter a six-digit hex color or use the swatch. For a matching pair of fields, select one, choose **Copy style**, select the other and choose **Paste style**. This replaces explicit overrides for the active device and leaves the destination width intact.

| Keys | Action |
| --- | --- |
| Ctrl/⌘ + S | Save project JSON |
| Ctrl/⌘ + D | Duplicate selected fields |
| Ctrl/⌘ + Z or Shift + Ctrl/⌘ + Z | Undo or redo |
| Alt/Option + ↑ or ↓ | Move selected fields up or down |
| Delete / Escape | Remove selection / leave preview or deselect |

## Tested environments

We checked the following during development so you can see what has been tried:

- **Screen sizes and browsers:** Form editing and display in Chrome, Firefox and Safari on a Mac, including desktop and phone widths. Automated checks also used Chromium, Firefox and WebKit.
- **Web hosting:** Installation on HTTPS shared hosting, plus PHP 8.2–8.5 with Apache and nginx/PHP-FPM.
- **Saving responses:** CSV files, SQLite, MySQL and MariaDB databases.
- **Embedding:** Ordinary HTML pages, WordPress, Bootstrap and Tailwind.
- **Building from source (for developers):** Build and automated checks passed on Node.js 22.23.4 and 26.15.1; Node.js 24 was also tested in GitHub Actions. See the [developer guide](docs/LOCAL.md) for details.

Before accepting real responses, test installation and submissions in your own hosting environment.

If something does not work, please [open an Issue](https://github.com/takumi-dev/portable-form-builder/issues) with your browser, PHP version and reproduction steps. Please do not include real form responses or credentials. Report security vulnerabilities privately via [Security](https://takumi-dev.github.io/portable-form-builder/site/security/en.html).

## Embed an exported form (for developers)

Upload a namespace-mode package to a same-origin folder named `contact`. Insert this at the desired location in the page body, not the head or inside another form.

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

Use `data-mode="shadow"` for Shadow DOM. Choose Inherit at export for host typography. For strict visual isolation, use an iframe. Script embeds resolve their assets relative to the script URL. Use a PHP include only inside a document root that maps to the same public URL path.

```html
<iframe src="./contact/index.html" title="Contact" style="width:100%;height:860px;border:0"></iframe>
```

```php
<?php include __DIR__ . '/contact/embed.php'; ?>
```

Serve the static form page over HTTPS. The package posts `multipart/form-data` to a public HTTPS endpoint with no cookies. Insecure HTTP pages show a setup notice rather than collecting responses. Return a 2xx response without redirect and configure CORS. The endpoint owns validation, anti-abuse controls, rate limits, storage, and delivery. Use field IDs from the project. Never put an API secret in the URL.

## Build from source (for developers)

Use these steps if you want to modify the source code and build the editor yourself. They are not needed for the ready-to-use download version.

1. In the [GitHub repository](https://github.com/takumi-dev/portable-form-builder), choose Code → Download ZIP and extract the source, or run `git clone https://github.com/takumi-dev/portable-form-builder.git`.
2. Install the LTS (long-term support) release from the [official Node.js website](https://nodejs.org/). npm is normally included.
3. Open a terminal (for example, PowerShell on Windows) and check the installation:

   ```sh
   node -v
   npm -v
   ```

4. In the terminal, navigate to the project folder containing `package.json` and run:

   ```sh
   npm ci
   npm run build
   ```

5. When the build finishes, open the generated `dist/index.html` in your browser, or serve `dist/` over HTTPS.

To use the prebuilt editor in an npm project, run `npm install portable-form-builder` and open `node_modules/portable-form-builder/dist/index.html` in your browser. No build is required. The package contains the built browser assets, not a JavaScript import API.


## Developer reference (for developers)

[Local build, testing and Docker](docs/LOCAL.md)

[Version 1 schema](src/schema.json) · [Runtime contract](docs/CONTRACT.md) · [Security and privacy](https://takumi-dev.github.io/portable-form-builder/site/security/en.html)

The TypeScript modules are source interfaces. This repository is a buildable application, with no published npm API. The following runs with Node.js from the project folder.

```sh
node --experimental-strip-types --input-type=module <<'JS'
import { template } from './src/templates.ts'
import { parse } from './src/model.ts'
import { calculate } from './src/render.ts'
const quote = template(11)
quote.fields[1].factor = 95
quote.theme.css = '--pf-gap: 24px; letter-spacing: 0.01em;'
const project = parse(JSON.stringify(quote))
console.log(calculate(project.fields[1], '12')) // 1140
JS
```

Original source is [MIT](LICENSE). Third-party code retains its own licenses, including LGPL-2.1 for the bundled PHP mail components. See [third-party notices](docs/THIRD-PARTY.md). Retain the applicable license files when redistributing.
