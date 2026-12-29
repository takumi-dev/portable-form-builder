# Adding and reusing templates

English · [日本語](TEMPLATES.ja.md) · [简体中文](TEMPLATES.zh-Hans.md) · [繁體中文](TEMPLATES.zh-Hant.md) · [한국어](TEMPLATES.ko.md) · [Español](TEMPLATES.es.md) · [Français](TEMPLATES.fr.md) · [Deutsch](TEMPLATES.de.md) · [Português (Brasil)](TEMPLATES.pt-BR.md)

Choose a starting point from 84 ready-made forms. You can change any question or design and save your own version for next time. No programming or account is needed.

**[Open the form builder](https://takumi-dev.github.io/portable-form-builder/site/builder/index.html?ui=en)** · [Browse the photo gallery](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=en)

Use the editor language selector to choose English. The editor and the form language are set separately: the controls and standard messages follow the form language, but the wording of the built-in Japanese and English templates is not translated automatically. The gallery is for trying designs; use the actual builder to save one.

## 1. Choose and edit a template

![Template chooser with industry, purpose and language filters](images/templates-en.png)

1. Open **Templates** and choose industry and purpose. Beauty & wellness and booking, for example, show hair salon, nail and esthetics templates. The form-language filter lets you focus on the desired language.
2. Select a card and try normal and phone widths. Choose **My fields → Apply design** to keep your existing content. To load the entire project, save your current design as JSON first and choose **Replace form**.
3. Edit headings, questions, required fields and choices. Review dates, prices, review and success screens and auto-reply messages. The booking examples collect date requests; they do not reserve slots or take payment.

![Editing a template in the form builder](images/editor-en.png)

![Check the form at phone width](images/mobile-en.png)

## 2. Choose a design with photos

1. Open [the photo gallery](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=en) and choose the four featured examples (hair salon, ryokan, cake shop or concert), or select from all 80 photo designs using the dropdown. Try entering sample answers or switching to **Phone width**. Nothing is saved or sent externally.
2. **Open in builder** loads a preview. Choose **My fields** to retain your existing content. The current form is changed only when you apply the design.

![Business sales enquiry example](images/template-1-en.png)

![Conference registration example](images/template-2-en.png)

1. To change only the image, select the photo in the editor and open **Cover → Choose a photo** in the right pane. Leave **Use the suggested layout** unchecked to keep the current layout. Upload a local JPEG, PNG or WebP (up to 1 MB) via the background image control.
2. Try round or side-by-side arrangements under **Layout → Composition**. Horizontal and vertical cover positions range from 0 (left/top) through 50 (center) to 100 (right/bottom). Only overflowing image directions affect cropping. Edit headings in the heading pane. Check contrast over dark photos.
3. Photos are saved in editable JSON. Keep the exported `cover.webp` alongside the CSS when uploading the ZIP. Replace illustrative images with accurate, properly licensed imagery for real businesses, facilities or products.

## 3. Save your own reusable template

1. Choose **Templates → Add template → Current form**. Name the snapshot, select industry and purpose, and choose **Save to My templates**. Your actual form title stays unchanged.
2. Use **My templates** to reuse it. Later edits to your working form do not change the saved snapshot. Save revisions under a new name and remove the older snapshot only after checking the revision.

## 4. Ask an AI to create a template

1. Choose **Templates → Add template → Copy agent brief**, paste it into a chat or attach `template-agent.md` downloaded via **Save agent brief** (the file uses the selected editor language, with `template-agent-<code>.md` for non-English locales). It contains the specification, example and validation instructions. The builder never sends information to an AI automatically.
2. Include a request like the following, adapted to your industry. Do not include client data or mail passwords.

> Create a pottery class registration form. Use an indigo heading, Mincho font and one column on phones. Require requested date, morning or afternoon, number of participants (1–6), name and email. Questions are optional. Explain that submitting only requests a booking. Return one template.json file for Portable Form.

3. Save the returned file and choose **Import JSON** to load it. To try first, download **Save example JSON**.
4. Check the heading and field count and assign your preferred management name, industry and purpose before saving. This does not change the form you are currently editing.
5. Open its card and try input, required-field validation, conditional paths, calculations and phone width. After applying it, preview the review and success screens. Verify acceptance and notifications separately in an isolated test environment before actual use.

## 5. Transfer, share and delete

- Saved snapshots are stored for the current browser and origin. A different browser, device or URL might not show them. Private browsing and clearing browser data may remove them.
- Back up each snapshot via **My templates → card → Save JSON**. Use **Import JSON** on another device and select the industry and purpose again.
- JSON contains fields, images, wording and settings. Before sharing, check image rights, private wording and any address dictionary. Response data and deployment setup keys are not needed.
- **Delete** removes the saved snapshot after confirmation. It cannot be undone in the editor.

| Problem | Action |
| --- | --- |
| No Add button | Close the tour and open Templates in the actual builder. |
| Cannot import | Use one UTF-8 JSON file up to 6 MB, not a deployment ZIP. Remove AI commentary and code fences. Give the author the validation error and brief to correct it. |
| Same name | Choose a distinguishable name, such as Trial class 2. |
| Cannot save | Check browser storage permission and space. First back up existing templates as JSON, then reduce large images. |
| Template missing | Clear filters and check that you are using the same browser and URL as when it was saved. |

[Get started with the builder](USER-GUIDE.md) · [Installation guide](INSTALL.md)

## Developer reference

<details>
<summary>View the technical specification and source-code instructions</summary>

[Example JSON](template-example.json) · [Authoring brief](TEMPLATE-AGENT.md) · [JSON Schema](../src/schema.json)

Users do not need to edit source files to add a template. For repository validation with dev dependencies installed, run this from the project root:

~~~sh
node --experimental-strip-types scripts/check-template.mjs docs/template-example.json
~~~

The checker uses the same schema and cross-field validation as the builder. Exit codes are 0 for valid, 1 for invalid or unreadable and 2 for incorrect usage. Visual quality, message accuracy and delivery require separate checks.

To contribute a Japanese built-in, append a recipe before `japaneseProject` in `src/japan.ts`. Keep existing indices stable. Choose a purpose from 1 (contact), 2 (booking), 3 (events), 4 (applications), 5 (surveys). Create fields inside the factory so IDs and references are fresh. Use a distinct composition and domain-specific fields. For example, in that module you can add the following recipe.

~~~ts
add("learning", 3, "陶芸体験の申込", "Pottery class",
  "日程を確認して折り返します。", "体験を申し込む",
  "tea", "23496d", "seigaiha",
  () => [date(), pick("時間帯", "午前・午後", 6), n("人数", 12, 1, 6),
    ...contact(), memo("ご質問")]);
~~~

Run `npm test`, `npm run test:dom` and `npm run browser:templates`. Check desktop and phone widths and the extracted ZIP. The build regenerates `dist/template-agent.md` and localized `dist/template-agent-<code>.md` files from the written instructions, public JSON example and current schema. Regenerate it with `npm run build`. Do not edit generated files.


### Adding a bundled cover

Place a metadata-free WebP in `src/photography/`. Map the exact built-in project name in `src/photography.json` to a unique file stem and composition. Keep this stem stable for preview links. Use a square photo for round, jacket, folio or archway, a wide crop for panorama or spotlight, and a portrait for side. Optional color and type overrides live in `src/collection.ts`. Update the catalog counts and tests when adding new images. The build embeds local files for offline editing. The runtime ZIP uses only the selected cover.

</details>
