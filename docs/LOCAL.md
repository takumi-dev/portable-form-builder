# Local review (for developers)

English · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## View the editor

### Files and previews

- Open `dist/collection.html` to compare the photo templates.
- Keep index.html beside it for the builder link.
- Open `dist/gallery.html` for a self-contained tour of the desktop editor, templates, phone preview, both mail modes, the email guide, Export and the installation guide.
- The tour uses isolated frames.
- Use `dist/index.html` to edit, export and save designs.
- Choose the editor language in the header without altering the form language.
- Built-in runtime controls and messages follow the independent form language; authored text is not translated.
- The sample setup in `dist/setup-preview.html` has no live key, will not accept a password and cannot save or send mail.

### Start and stop the editor

For development only, install npm and unzip with Node.js. The browser builder and exported forms do not need Node.js.

- **Full automated test requirements (current lockfile):** Node.js 22.22.2 or later in the 22.x series, 24.15.0 or later in the 24.x series, or 26.0.0 or later. These ranges come from the DOM test dependencies.
- **Verified locally:** Node 22.23.4 and 26.15.1 (build, model and DOM tests, and site generation). Node 22.18.0 passed the build and model tests only; it is outside the DOM test dependency range.
- CI uses Node 24 in the PHP-version matrix and separately checks builds, automated tests and site generation with Node 22 and 26. None is a mandatory fixed version.

For a clean checkout, run:

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- Open [the builder](http://127.0.0.1:4173/), [gallery](http://127.0.0.1:4173/gallery.html) or [setup preview](http://127.0.0.1:4173/setup-preview.html).
- Stop the local editor with `docker compose stop editor`.
- If Docker cannot allocate a network, use `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist` instead.
- Its HTTP port binds to loopback.
- Only the dist folder is served.

## Run the release checks

- Use a development machine with the dependencies above, a working Docker Compose installation and the matching Playwright browsers.
- The browser installation command is needed once per Playwright version.
- Container images and browsers may require a download.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### What the release checks cover

- The command builds the editor, checks project files, creates fresh ZIP fixtures, checks Compose, runs the isolated PHP CLI and HTTPS/SMTP test containers, starts the three browser engines and reviews all 84 static ZIPs at two viewport sizes.
- It also runs the nginx/FPM, PHP include, bounded concurrency, framework and WordPress fixtures below.
- For MySQL, provide a free private Docker subnet (for example, `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release` after checking that subnet against host and Docker routes), and cache the required MySQL and Apache images first.
- One failed or skipped stage makes the command exit with a nonzero status.
- Independent checks still run.
- Only stage names and results go into `.tmp/verification.json`.
- Browser screenshots go into `.tmp/screens/`.
- The 300-field browser import/ZIP test also records timing and sizes.
- Use only images from the current run.
- Keep the remainder of `.tmp/` private.
- It contains a temporary setup key.
- A green result still requires visual review and separate host and mail tests.

## Test the PHP export

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### PHP CLI and HTTPS tests

- The DOM suite creates an archive in .tmp and extracts it before this step.
- The PHP 8.4 CLI container reads this export, lints PHP files, simulates setup and submissions with CSV and SQLite, constructs messages with both SMTP encryption options and passes a local message to an isolated test sink.
- There is no external mail call.
- The additional verify-http fixture serves the actual ZIP over HTTPS and tests local mail capture and certificate-verified SMTP STARTTLS/SMTPS using synthetic credentials; no real provider or public endpoint is involved.
- Pulling images requires connectivity on first run.

### Running without Docker

- To run the same request fixture without Docker, use PHP 8.2+ with mbstring, fileinfo, sessions, pdo_sqlite and proc_open.
- Run `php tests/requests.php` from the repository root.
- The CLI fixture runs only on a development machine.
- The exported form does not require proc_open.
- Use a dedicated staging host with HTTPS to complete the real installation steps in [INSTALL.md](INSTALL.md).

## Capture screen images

```sh
npm run screens
```

### Screen output

- This starts a fresh, offline Playwright context and renders the local build using in-memory responses.
- It writes editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png and setup.png to .tmp/screens.
- It checks the bounds of every thumbnail at both desktop and phone widths.
- On macOS the script can use installed Chrome.
- On other platforms install the Playwright browser with `npx playwright install chromium` first.
- Only use sample data in the screenshots.
- The test never loads your personal browser profile.

## Additional compatibility and bounded concurrency fixtures

Use fresh ZIP fixtures from `npm test && npm run test:dom`. No public endpoint is exposed.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM and bounded concurrency

- The FPM fixture uses the cached PHP 8.3.36 FPM and nginx:alpine images, a dedicated volume and a shared loopback namespace with no network.
- It runs real HTTPS setup/submit, CSV, SQLite, local PHP mail, private data checks and PHP includes on an existing page, including a URL-encoded subfolder.
- Its bounded concurrency check launches 12 independent cookie sessions against a limit of 10, verifies both accepted and rejected results and compares the exact stored receipt set in CSV/SQLite.
- This is not a maximum throughput or load test.

### Embedding in existing pages

- The embed test creates actual ZIPs through the editor for namespace, inherit, shadow and iframe, extracts them, and loads the generated snippets in plain HTML and official locked Bootstrap 5.3.9/Tailwind 4.3.5 CSS fixtures at desktop and phone widths.
- The framework dependencies are test-only in .tmp/frameworks.
- It checks overflow, host styling, duplicate label IDs, typography inheritance and two independent form submissions; the external API receiver is mocked.
- Use `--system-chrome` only for a limited locally installed browser run.

### WordPress

- WordPress uses a disposable internal network and a synthetic local page created with the cached WP-CLI.
- The browser reads actual HTTPS WordPress-generated HTML and resources through a certificate-validating persistent CLI-only bridge in the isolated container, with no published ports.
- WordPress 7.1.5 with Twenty Twenty-Five was exercised.
- Custom HTML blocks containing scripts require permission to save unfiltered HTML; do not change public roles to work around WordPress filtering.
- The four static form embeds are tested with a mocked HTTPS API, not live PHP storage on WordPress.
- The host must still provide a safe writable private parent for the PHP package.
- These are optional local compatibility fixtures; they never modify a live WordPress installation.

## Provider acceptance

- Use a private, disposable HTTPS installation with its own document root.
- Verify that the path does not alias a live site.
- Use only authorized addresses and a sender permitted by the provider.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### Prepare the test exports

- The second command runs the local editor and creates two distinct one-response ZIPs and matching private keys below `.tmp/acceptance/`.
- It sends nothing.
- Keep the key files off the web server.
- The filenames identify the intended test.
- Select local mail or SMTP in the respective wizard.
- Test these independently.

1. Extract only the intended ZIP. Put it on a separate test installation that does not share the live site's public directory, and restrict access to authorized parties.
2. To test administrator notification first, leave the setup test delivery and auto-reply off. Save setup, enter authorized test addresses and sample data, then submit once from the confirmation screen. Setup test delivery is a separate email.
3. Check the inbox and spam folder for the subject's test marker. If no message arrives, do not resend; inspect provider logs and bounces. Inspect the authentication headers added by the receiving mail server.
4. To test auto-reply separately, configure Turnstile in a fresh test environment. Verify both recipient and reply addresses and plan for two messages.
5. Remove the dedicated test installation when finished. Handle associated private data and credentials using the administrator's procedure. Never retain actual mail source, keys or addresses in the repository.

### Optional offline inspection

- For optional offline inspection, run `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` with the exact printed marker and the receiving mail system's authentication service ID.
- Use `--expect-reply` with both messages for replies and `--expect-reply-to` when that option was enabled.
- This checks message roles, encoding and structure.
- It summarizes matching Authentication-Results headers without verifying signatures.
- An unknown result is inconclusive.
- Check delivery location, reported results and address accuracy separately.

## Add a language

- Register the locale and native-language label in `src/ui-locales.ts`.
- Translate editor strings, dialog strings in `src/dialog-locales.ts`, and built-in form messages in `src/runtime-locales.ts`.
- Keep `FORM_LOCALES` and `src/schema.mjs`/`src/schema.json` in sync; leave authored labels and template text unchanged.
- Add a README and document variants, navigation links, localized setup, installation and mail guide text and the localized agent brief.
- Then run `npm test`, `npm run test:dom`, and `npm run browser`.
