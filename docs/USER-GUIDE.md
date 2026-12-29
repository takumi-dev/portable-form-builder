# Getting started with Portable Form Builder

English · [日本語](USER-GUIDE.ja.md) · [简体中文](USER-GUIDE.zh-Hans.md) · [繁體中文](USER-GUIDE.zh-Hant.md) · [한국어](USER-GUIDE.ko.md) · [Español](USER-GUIDE.es.md) · [Français](USER-GUIDE.fr.md) · [Deutsch](USER-GUIDE.de.md) · [Português (Brasil)](USER-GUIDE.pt-BR.md)

Create a contact, booking or registration form for your own website. This guide walks through building a trial-class registration form, saving it and putting it online.

**[Open the form builder](https://takumi-dev.github.io/portable-form-builder/?ui=en)**

No installation or account is required. You can edit and download a real form directly from the online demo. Designing a form does not publish it or start accepting submissions.

## 1. Start with a template

1. Choose English in the language selector at the top of the screen.
2. Open **Templates** and browse by industry or purpose. A booking or registration template makes a good starting point.
3. Select a template and try its input fields. You can switch to a phone-sized view. Nothing you enter here will be submitted.
4. Choose **Replace form** to begin with the template's questions and settings. To keep your current questions, choose **My fields → Apply design**.

![Template chooser](images/templates-en.png)

For a visual starting point, browse the [photo template gallery](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=en).

![Example salon booking template](images/template-1-en.png)

## 2. Add and organize questions

The left panel lists field types, the center shows your form, and the right panel contains settings for the selected element. On a narrow screen, use the plus and adjustment buttons at the top to open the side panels.

![Editor showing fields, form and settings panels](images/editor-en.png)

1. Open **Fields** and drag a Text field into the form.
2. Select the new field in the center and enter "Name" in its **Label** setting. The label is the question visitors will see.
3. Turn on **Required** if visitors must answer. Add an Email field for contact details, and set a placeholder if useful.
4. Add a Select or Radio field. Label it "Preferred time", then enter "Morning" and "Afternoon" on separate lines in **Options**.
5. Add Date, Number and Paragraph fields for the preferred date, number of participants and additional questions.

| Field | Typical use |
| --- | --- |
| Text, Paragraph | Name or free-form answers; Paragraph is for longer text |
| Email, Phone | Contact details |
| Select, Radio | Choose one option |
| Checkbox | Agreement or acknowledgement |
| Date, Time, Number | Dates and quantities |
| File upload, Signature | Attachments or handwritten signatures (configure storage as well) |
| Section, Note, Divider, Page break | Organize and explain groups of questions |

Drag fields to reorder them, or use the right panel's up and down arrows. Duplicate a field to create a similar question. Select and **Delete** any unwanted fields. Undo mistakes using the toolbar or Ctrl / ⌘ + Z. Reloading clears the edit history, so save regularly.

## 3. Customize the design and mobile layout

Open **Design** to adjust the overall colors, fonts, spacing, corner radius and form width. Select the heading or submit button directly in the center to customize that element individually.

- Field width uses twelve columns: 12 is full width, 6 is half, and 4 is one-third. On desktop, for example, place two short fields side by side.
- Select the cover and use **Choose a photo** or **Upload cover** to replace the picture. Adjust its position and layout, and make sure overlaid text is readable. Your own images can be JPEG, PNG or WebP, up to 1 MB each.
- To reuse a field's appearance, use **Copy style → Paste style**. This preserves the destination field's width.

Use the desktop, tablet and mobile buttons to check how the form looks at different screen sizes. A single column is often easier to use on phones. Adjust widths and styles for each device independently.

![Phone-width preview](images/mobile-en.png)

## 4. Show questions only when they are needed

For example, add "Other" to the preferred-time options, and show an additional question only when someone chooses it.

1. Add a Paragraph field after Preferred time and label it "Please specify your preferred time".
2. Select this new field, open **Conditions**, and click **Add condition**.
3. Use the field ID shown next to Preferred time, select the equals operator (=), and enter "Other" as the value. Match the spelling of the choice.
4. Open **Preview**, switch between Morning and Other, and check that the extra question appears only when needed.

The field referenced by a condition must appear earlier in the form. If a field has multiple conditions, choose all (every condition must match) or any (at least one must match).

## 5. Calculate a total from a visitor's answer

For example, show an estimated total for a class that costs $15 per participant.

1. Add a Number field called "Participants", with a minimum of 1 and maximum of 6.
2. Add a **Calculation** field after it and label it "Estimated total ($)".
3. In the right panel, select the field ID for Participants as the source. Set × to 15 and + to 0.
4. In Preview, enter 2 participants and verify that the calculated value is 30.

A calculation takes an earlier numeric value, multiplies it by a chosen factor and adds a constant. Calculations do not process payments, and booking forms do not automatically reserve available time slots.

## 6. Review the submission flow

Open **Settings** and review the following:

- **Language**: controls built-in buttons and messages that visitors see. The editor's display language is separate. Your labels, heading and template content are not translated automatically.
- **Show review**: adds a confirmation screen before sending. Edit the confirmation, success and error screen headings and descriptions as needed.
- **Notifications**: edit the administrator notification subject and message, and the automatic reply. You configure actual recipients and the delivery method during installation.
- **Availability**: configure a start time, end time and submission limit. Dates and times use the Asia/Tokyo time zone shown by the editor. A limit of 0 means unlimited.

Open **Preview** to try blank required fields, different answers, the confirmation and completion screens, and phone layout. Preview does not send real email or record submissions. Test again on your own host before accepting real responses.

## 7. Save your work

Open the menu at the top left and select **Save JSON**. Keep this file on your computer. To return and edit it later, choose **Import JSON** from the same menu.

A JSON file contains the form's questions, design and settings. It is an editable project, not a file of visitors' answers or the deployment ZIP. The browser also autosaves the current project, but its copy may disappear if you clear browser data or change devices. Keep a JSON backup of important work.

If an autosave warning appears, keep the page open and use the **Save JSON** action in the warning to preserve your current work.

### Create a template of your own

For forms you need to reuse, open **Templates → + Add template** and choose **Current form**. Give it a recognizable name, select its industry and purpose, and select **Save to My templates**.

Open My templates to use it again. You can also import a template from a JSON file that someone else created. See the [template creation and reuse guide](TEMPLATES.md) for instructions.

## 8. Download the files for your website

Select **Export** at the top of the screen.

![Deployment ZIP export dialog](images/export-en.png)

For a first form, choose **Web hosting · PHP**. This works on a host supporting PHP 8.2 or later and HTTPS, with private writable storage for submitted data. Select **Download ZIP** and keep the setup key displayed during the download in a safe place.

- ZIP: the files that run your form on a website. Extract it and upload its contents.
- JSON: the editable project to keep for later. Do not upload it to the website.
- Setup key: the key that authorizes initial setup on your host. Do not publish it.

If you already run your own service for receiving responses, the external API option is available. See the [developer integration and API contract](CONTRACT.md).

## 9. Put your form online

### Use the form as its own page

1. Extract the ZIP. Use your hosting control panel or FTP application to create a new folder, for example contact. Do not overwrite an existing website.
2. Upload all extracted files into the folder.
3. Open `setup.php` at its deployed web address. Enter the setup key, select response storage, and configure email delivery and recipients if required. Responses and credentials must be stored where they cannot be downloaded directly from the web.
4. Open the deployed `index.html` and send a fictional test submission. Verify storage and email before inviting real visitors.

![Initial setup wizard](images/setup-en.png)

### Embed the form inside an existing page

Open **Embed in an existing page (optional)** in Export. Choose a display mode and the path to the form folder. Copy the generated snippet. Once the extracted files are uploaded, paste the snippet at the intended location in the body of your existing web page, not in its HTML head or inside another form.

See the [installation manual](INSTALL.md) and the [interactive installation guide](https://takumi-dev.github.io/portable-form-builder/install.html?ui=en) for the complete setup procedure.

![Installation guide](images/install-en.png)

## Show only the fields on an existing website

For an existing page, open Embed in an existing page under Export and choose **Fields only (no outer frame)**. The form's own title, cover, background, border and shadow disappear; the host page's background remains visible. The form fills the available width and inherits the site's basic typography. Question labels, inputs, the submit button, validation and confirmation remain, with the configured input and button colors.

Choose Keep the full form design if you also want the title, cover and frame. The standalone form page is unchanged.

[Try both appearances in the live sample](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=en)

| Fields only (no frame) | Full form design |
| --- | --- |
| ![Fields only (no frame)](images/embedded-fields-en.png) | ![Full form design](images/embedded-design-en.png) |

![Choose the display mode in Export](images/embed-settings-en.png)

## 10. Checklist before publication

- [ ] The actual hosted form opens over HTTPS.
- [ ] Text and buttons are readable on desktop and mobile.
- [ ] Required fields, choices, calculations, confirmation and completion screens work as intended.
- [ ] A test response arrives at the chosen storage location, and required emails are delivered.
- [ ] Attachments, responses, settings and passwords cannot be opened directly using a public URL.
- [ ] Spam protection is configured and visitors understand how their personal information will be used.
- [ ] Your editable JSON and setup key have been stored safely.

If email does not arrive, follow the [email setup and delivery troubleshooting guide](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=en).

Every host has different storage, mail authentication and server settings. A successful preview is not proof that your deployed form is ready to accept submissions.

[Installation manual](INSTALL.md) · [Template creation](TEMPLATES.md) · [Privacy and security](../SECURITY.md)
