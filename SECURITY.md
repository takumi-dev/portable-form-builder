# Using your forms securely

English · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Português (Brasil)](SECURITY.pt-BR.md)

Portable Form Builder lets you choose where your forms and responses are stored. Your form designs and responses are not sent to the developer.

## Where is my data stored?

| Data | Where it stays or is sent |
| --- | --- |
| Form design | Your browser or an editable JSON file you save |
| Answers and attachments | Your chosen server, database, email destination or external API |
| Mail and database credentials | In the PHP setup's private storage location, not accessible directly from the web |

You can design and preview a form without a live destination. If you enable an external API, email provider or Turnstile, the relevant service is contacted according to your settings.

## Built-in protections

- The form requires HTTPS for public submissions.
- Setup requires the key generated with your download and is locked after the configuration is saved.
- When configured to store responses or attachments, the PHP package keeps them outside the public web root and checks submitted values on the server.
- Single-use tokens, duplicate-submission prevention and per-IP rate limits help reduce abuse. Cloudflare Turnstile is available as an additional safeguard.
- External SMTP uses encrypted transport with certificate verification.

## Before publishing a form

1. Open the form at its HTTPS address.
2. Keep the setup key somewhere secure and remove setup.php after successful testing.
3. Check that stored answers cannot be downloaded directly from any website.
4. Test storage, notifications and automatic replies with fictitious data, and enable anti-spam protection as appropriate.
5. Decide who can access answers, how long to keep them, and how to delete or back them up.

See the [illustrated installation guide](docs/INSTALL.md) for step-by-step instructions.

## Handling personal information

- Files and credentials are stored without at-rest encryption by the PHP package. Configure hosting access permissions appropriately. There is no authenticated response management UI or automatic retention-based deletion.
- Clear saved designs on shared devices. Avoid enabling visitor drafts for sensitive information.
- Remove private metadata such as location or authorship from your photos before importing them.
- Attachments are checked for size and format, but are not scanned for malware or quarantined. Disable attachments or arrange additional screening when necessary.
- With the external API package, the receiving service is responsible for validation, storage and authorization.
- Do not include actual responses or credentials when reporting a problem.

## Reporting a vulnerability

Report ordinary problems through [Issues](https://github.com/takumi-dev/portable-form-builder/issues). For a vulnerability, use [GitHub Security](https://github.com/takumi-dev/portable-form-builder/security) and its private reporting option when available. Otherwise, ask for a private contact method without posting vulnerability details publicly. Use fictitious data in examples.

## Implementation and hosting details (for developers)

<details>
<summary>Technical details for the builder, PHP deployment and external APIs</summary>

### Builder

Only load trusted project files. The import path validates the v1 schema, field IDs, ordered dependencies, image encodings and constrained CSS. Labels are escaped. Raw HTML, event attributes, arbitrary scripting, remote images and arbitrary stylesheets are outside the project format. Custom attributes and text still need review in the context of the destination site. Imported forms do not control the outbound URL, server credentials or recipient configuration.

User-provided photos and logos retain their original bytes. Remove location, authorship and other private metadata before importing them. Image header checks do not establish trust.

The editor auto-saves the design in local storage. Preview never needs a live endpoint. Delete saved designs on shared devices. Optional drafts use the visitor's session storage and omit files, signatures and repeated rows. Do not turn drafts on for sensitive data. Any script on the same origin might read them. Treat exported HTML, JavaScript, project JSON, template text, address dictionaries and API URLs as public. The exported form must be served from a secure HTTPS origin; a public insecure HTTP page displays a notice and does not collect responses. This is not a substitute for configuring HTTPS and trusted hosting.

### PHP deployment

- HTTPS and a private writable directory outside the document root are required. Independent host aliases and other tenants cannot be inferred from PHP. Check these before setup. Do not grant group or world write access to the parent of the document root; the private directory must be owner-only. Unsafe paths should fail closed, including mail-only mode. Keep PHP error display disabled in server configuration.
- A one-time setup key is generated at download. The PHP definition contains its SHA-256 digest. The setup page requires a matching session token and key before changing configuration or sending test mail. A configuration file closes setup. Remove setup.php after successful testing. Do not reuse a folder with earlier private configuration.
- Session cookies, bounded single-use tokens, a honeypot, a per-IP file-backed limit and optional Turnstile protect the endpoint. Auto-reply needs Turnstile. Turnstile verification is server-side. Use a site key restricted to the intended host. These controls need real deployment testing. Avoid trusting arbitrary forwarding headers.
- PHP validates values independently, ignores hidden/disabled answers and recomputes integer totals. SQL values use bound parameters. Treat stored answers and CSV as untrusted. Import CSV as text in spreadsheet software. Local files contain plaintext. Set access, retention, deletion and backup policies before deployment.
- Uploaded content remains untrusted even when MIME and size checks pass. Binary files are kept outside the web root or sent as attachments. There is no malware scanning, document sanitization or quarantine workflow. Disable file inputs when these controls are required.
- Webhook configuration is server-side. Requests are limited to HTTPS, public IPv4, pinned address, port 443 and no redirects. Block unnecessary egress separately. Only use a controlled receiver. SMTP is restricted to a public IPv4 host and verified STARTTLS on port 587 or implicit TLS on 465. When local delivery is selected, SMTP credentials are excluded from the saved configuration. Reply-To is optional and only used on admin notifications. MySQL is operator-configured. Verify database transport security through the host before use.
- A locked counter serializes acceptance. Storage, notification delivery and the counter are not one transaction. Review delivery.log after failures. There is no queue, guaranteed exactly-once delivery, or automatic repair of partially written records. Test process interruption and heavy concurrency before relying on a hard quota.
- Namespacing and Shadow DOM are visual tools. For untrusted parent pages, isolate the form on a separately secured origin with an appropriate frame-ancestors policy and verify cookie behavior. The external API package delegates all security and authorization to its receiver.

</details>

## Review references

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Turnstile validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [PHP validation filters](https://www.php.net/manual/en/filter.constants.validation.php)
