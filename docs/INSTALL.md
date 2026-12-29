# Create and publish your form

English · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · [Français](INSTALL.fr.md) · [Deutsch](INSTALL.de.md) · [Português (Brasil)](INSTALL.pt-BR.md)

**[Create a form in the online demo](https://takumi-dev.github.io/portable-form-builder/?ui=en).** The demo is a working builder. Design a form and download a ZIP ready for your own website, without installing software or registering.

## 1. Create your form

Choose a template, change the fields, colors and arrangement, and preview the mobile layout.

![Template gallery](images/templates-en.png)

![Form editor](images/editor-en.png)

## 2. Download your form

Open Export, choose the web hosting (PHP) option and save the ZIP.

![Choose an export option](images/export-en.png)

Keep the **setup key** shown during download somewhere secure on your computer. You'll enter it on the setup page later. The ZIP includes a hash of the key, not the key itself. If you lose it before setup, export a new ZIP and use its new key.

## 3. Upload the files to your web host

You can use an existing hosting account. The PHP package requires HTTPS, PHP 8.2 or later (sessions, mbstring and fileinfo), a URL that corresponds to a real directory, and a writable storage location outside the public web root. Enable PHP and SSL in your hosting control panel. SSH, npm, Composer and a background process are not required. Use the external API package on static-only hosting.

Unzip the downloaded file on your computer. Create a **new** folder such as `contact` under your website's public directory. Use your hosting file manager or an FTP client (prefer encrypted FTPS or SFTP). Upload all the extracted files, without overwriting an existing form.

```text
public_html/
  contact/
    index.html     ← your form
    setup.php      ← setup page
    mail/          ← bundled mail component
    …              ← all other extracted files
```

Keep the original ZIP, editable project JSON, setup key and passwords on your own computer. They do not belong in the public folder.

In the builder, open the installation guide from Export, or open the included `install.html` on your computer. Follow the five-step checklist. The URL helper shows examples, but does not automatically check your hosting environment.

![Installation checklist](images/install-en.png)

## 4. Set up your form

If you uploaded to `https://example.org/contact/`, open `https://example.org/contact/setup.php` in your browser (replace the sample domain with yours).

1. Check the PHP and storage results.
2. Enter the setup key from your download.
3. Choose how to store answers. CSV is a convenient starting point.
4. Choose how to send notifications, or disable email if you do not need it. Mail-only storage requires a delivery method.

Confirm the storage location is not accessible from any website URL, including other sites or aliases on shared hosting. Ask your hosting provider if unsure.

## 5. Set up email (optional)

| Option | When to use it |
| --- | --- |
| Hosting mail | Your provider supports PHP mail |
| External SMTP | Your provider supplies a mail server, username and password |
| No email | You only need to store responses |

For external SMTP use your provider's settings: STARTTLS on port 587 or TLS on port 465. Enter credentials only on the setup page; they are stored as plaintext outside the public root.

![Mail configuration](images/setup-en.png)

Send a test to the administrator and check your inbox and spam folder. The test sends a fixed message only to the administrator. For delivery problems, see the [email setup and spam prevention guide](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=en).

![Email troubleshooting](images/mail-help-en.png)

## 6. Reduce spam submissions with Turnstile

Cloudflare Turnstile helps reduce automated or abusive submissions. It is required for automatic replies, and can be used even if your domain is hosted elsewhere.

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com/) or create an account.
2. Open Turnstile and add a widget.
3. Give it a recognizable name; choose the appropriate region.
4. Add the hostname where your form will run. For `https://example.org/contact/`, enter `example.org`, without the scheme or path.
5. Choose Managed mode for typical use and create the widget.
6. Copy the site key and secret key. Keep the secret key confidential.

See [Cloudflare's official widget setup guide](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/) for the latest dashboard steps.

On your form's setup page, expand **Cloudflare Turnstile / Webhook** under the final step. Paste both keys in their respective fields. Leave the webhook field empty unless needed.

![Turnstile configuration](images/turnstile-en.png)

Test with the actual form. [Official test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) are for testing only; use your own widget keys on a live form.

## 7. Publish the form

After checking the private storage location, tick the confirmation box and save. The setup page is locked and returns 404 afterward. Open the form's URL (for example, `https://example.org/contact/index.html`), submit fictitious data once and check storage and email. For auto-reply, use an email address you control. Remove setup.php after successful testing.

![Mobile form preview](images/mobile-en.png)

Share your form URL from your website or social media. Keep stored answers outside the public directory.

## Show only the fields on an existing website

For an existing page, open Embed in an existing page under Export and choose **Fields only (no outer frame)**. The form's own title, cover, background, border and shadow disappear; the host page's background remains visible. The form fills the available width and inherits the site's basic typography. Question labels, inputs, the submit button, validation and confirmation remain, with the configured input and button colors.

Choose Keep the full form design if you also want the title, cover and frame. The standalone form page is unchanged.

[Try both appearances in the live sample](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=en)

| Fields only (no frame) | Full form design |
| --- | --- |
| ![Fields only (no frame)](images/embedded-fields-en.png) | ![Full form design](images/embedded-design-en.png) |

![Choose the display mode in Export](images/embed-settings-en.png)

## Troubleshooting

| Problem | Check first |
| --- | --- |
| Page cannot be opened | URL, upload folder, HTTPS and PHP |
| Setup does not complete | Setup key, PHP version and storage path |
| Email does not arrive | Recipient, spam folder and the [mail guide](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=en) |
| Cannot submit | HTTPS, submission period, required fields, Turnstile, attachments |

Read [security and privacy](../SECURITY.md) for data handling and protection.

## Technical details (for developers)

<details>
<summary>Hosting requirements, embedding, migration and error codes</summary>

The PHP package needs HTTPS, PHP 8.2+ with sessions, mbstring and fileinfo, a writable private parent of the document root (above the outermost `public_html` on nested shared-host layouts) and a URL that maps directly to a real directory. PHP must execute on this host. No SSH, npm, Composer or daemon is needed on the destination. Use a new installation folder, and keep the setup key, project JSON and credential files on your computer.

### Troubleshooting and additional configuration

| Symptom | Action |
| --- | --- |
| Missing extension | Enable mbstring and fileinfo. Use PDO SQLite or PDO MySQL for the corresponding database. Enable cURL for Turnstile and webhooks. |
| 503 or private folder error | Check document root, open_basedir, ownership and private parent permissions. Never use 777 or move data into the web root. If web hosting cannot meet this requirement, use the static package with a trusted API. |
| 403 / request rejected | Check HTTPS, cookies, setup key, start and end times, Turnstile and session expiry. After checking whether a record exists, reload for a fresh token. |
| 409 or 429 | Check the total limit, setup lock, or the ten-minute request window. |
| 422 | Check required values, integer ranges, choice lists and file size. Inspect server upload limits, post_max_size and max_input_vars. |
| No email | Check the private delivery.log, allowed sender, SMTP credentials and port. Failure after storage does not retry the message. |

Changing credentials and deleting data require access to private files. Keep the original installation URL and its private directory together. Do not overwrite an existing installation with a new form. A folder reused for another export can inherit its previous destination and response count. Back up and retire a deployment before replacing it.

For WordPress, a Custom HTML block may require a trusted administrator allowed to save scripts. Adjust the sample iframe height and alignment for your site. Paste script/iframe snippets at the desired location in the HTML body, not in the head or inside another form. Verify each hosting environment before accepting real responses.

On a shared host with nested domain roots inside `public_html`, storage is placed above the outermost `public_html`; verify it is unreachable via all site aliases. If upgrading from an earlier build that wrote to the nested root’s parent, setup fails closed with `storageMigration` until the administrator safely migrates the existing private directory outside every public root. Back up the data; do not delete or overwrite it.

### Turnstile testing keys

Use Cloudflare [official test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) only in isolated, mail-disabled test installations. Test secrets do not detect actual bots. Create your own production widget and restrict its allowed hostnames to the actual form website; keep the secret server-side.


</details>
