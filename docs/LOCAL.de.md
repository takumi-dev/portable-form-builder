# Lokale Überprüfung (für Entwickler)

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · [한국어](LOCAL.ko.md) · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · Deutsch · [Português (Brasil)](LOCAL.pt-BR.md)

## Editor anzeigen

### Dateien und Vorschau

- Öffnen Sie `dist/collection.html`, um Fotovorlagen zu vergleichen.
- Belassen Sie index.html daneben für den Builder-Link.
- Öffnen Sie `dist/gallery.html` für eine eigenständige Tour durch den Desktop-Editor, die Vorlagen, die Mobilvorschau, beide Mailmodi, die Mailanleitung, den Export und die Installationsanleitung.
- Die Tour nutzt isolierte Frames.
- Verwenden Sie `dist/index.html` zum Bearbeiten, Exportieren und Speichern von Entwürfen.
- Wählen Sie die Editorsprache im Header ohne Änderung der Formularsprache.
- Integrierte Laufzeit-Steuerelemente und Meldungen folgen der unabhängigen Formularsprache; verfasste Texte werden nicht übersetzt.
- Einrichtung, Installations- und Mailanleitungen sind in den neun unterstützten Sprachen verfügbar.
- Die Beispielkonfiguration in `dist/setup-preview.html` hat keinen echten Schlüssel, akzeptiert kein Passwort und kann weder speichern noch E-Mails senden.

### Editor starten und stoppen

Nur für die Entwicklung benötigen Sie Node.js, npm und unzip. Der Editor im Browser und exportierte Formulare benötigen kein Node.js.

- **Voraussetzungen für alle automatischen Tests (aktuelle Lockdatei):** Node.js ab 22.22.2 in der Reihe 22.x, ab 24.15.0 in der Reihe 24.x oder ab 26.0.0. Die DOM-Testabhängigkeiten bestimmen diesen Bereich.
- **Lokal geprüfte Versionen:** Node 22.23.4 und 26.15.1 (Build, Modell- und DOM-Tests sowie Seitengenerierung). Node 22.18.0 besteht nur Build und Modelltests; es liegt außerhalb des DOM-Abhängigkeitsbereichs.
- CI nutzt Node 24 in der PHP-Versionsmatrix und prüft Build, automatische Tests und Seitengenerierung separat mit Node 22 und 26. Eine bestimmte Version muss nicht festgelegt werden.

Führen Sie bei einem frischen Checkout folgende Befehle aus.

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- Öffnen Sie [den Builder](http://127.0.0.1:4173/?ui=de), die [Galerie](http://127.0.0.1:4173/gallery.html?ui=de) oder die [Einrichtungsvorschau](http://127.0.0.1:4173/setup-preview.html?ui=de).
- Stoppen Sie den lokalen Editor mit `docker compose stop editor`.
- Kann Docker kein Netzwerk zuweisen, verwenden Sie stattdessen `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`.
- Der HTTP-Port wird an Loopback gebunden.
- Nur der dist-Ordner wird ausgeliefert.

## Release-Prüfungen ausführen

- Verwenden Sie einen Entwicklungsrechner mit den obigen Abhängigkeiten, funktionierendem Docker Compose und passenden Playwright-Browsern.
- Der Browser-Installationsbefehl ist einmal pro Playwright-Version nötig.
- Container-Images und Browser können einen Download erfordern.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### Umfang der Release-Prüfung

- Der Befehl erstellt den Editor, prüft Projektdateien, erstellt frische ZIP-Testdaten, prüft Compose, führt isolierte PHP-CLI- und HTTPS/SMTP-Testcontainer aus, startet die drei Browser-Engines und überprüft alle 84 statischen ZIPs bei zwei Fenstergrößen.
- Er führt auch die unten beschriebenen nginx/FPM-, PHP-Include-, begrenzten Parallelitäts-, Framework- und WordPress-Testszenarien aus.
- Geben Sie für MySQL ein freies privates Docker-Subnetz an (etwa `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release` nach Prüfung des Subnetzes gegen Host- und Docker-Routen) und cachen Sie zuerst die erforderlichen MySQL- und Apache-Images.
- Schlägt eine Stufe fehl oder wird übersprungen, endet der Befehl mit einem Exitstatus ungleich null.
- Unabhängige Prüfungen werden dennoch ausgeführt.
- Nur Stufenbezeichnungen und Ergebnisse landen in `.tmp/verification.json`.
- Browser-Screenshots landen in `.tmp/screens/`.
- Der Browser-Import/ZIP-Test mit 300 Feldern zeichnet zudem Zeit und Größe auf.
- Verwenden Sie ausschließlich Bilder aus dem aktuellen Durchlauf.
- Halten Sie den Rest von `.tmp/` privat; er enthält einen temporären Einrichtungsschlüssel.
- Ein grünes Ergebnis erfordert weiterhin visuelle Prüfung und separate Hosting- und Mailtests.

## PHP-Export testen

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### PHP-CLI- und HTTPS-Tests

- Die DOM-Suite erstellt ein Archiv in .tmp und entpackt es vor diesem Schritt.
- Der PHP 8.4 CLI-Container liest diesen Export, prüft die Syntax der PHP-Dateien, simuliert Einrichtung und Übermittlungen mit CSV und SQLite, erstellt Nachrichten mit beiden SMTP-Verschlüsselungsoptionen und gibt eine lokale Nachricht an einen isolierten Testempfänger weiter.
- Es erfolgt kein externer Mailaufruf.
- Das zusätzliche verify-http-Szenario stellt das echte ZIP über HTTPS bereit und prüft lokale Mailerfassung und zertifikatsverifiziertes SMTP STARTTLS/SMTPS mit synthetischen Zugangsdaten; kein realer Anbieter und kein öffentlicher Endpunkt sind beteiligt.
- Das Herunterladen der Images beim ersten Lauf erfordert Konnektivität.

### Tests ohne Docker

- Um dasselbe Anfrage-Testverfahren ohne Docker auszuführen, verwenden Sie PHP 8.2+ mit mbstring, fileinfo, sessions, pdo_sqlite und proc_open.
- Führen Sie `php tests/requests.php` aus dem Repository-Stammverzeichnis aus.
- Das CLI-Szenario läuft ausschließlich auf einem Entwicklungsrechner.
- Das exportierte Formular benötigt proc_open nicht.
- Verwenden Sie einen dedizierten HTTPS-Staging-Host, um die realen Installationsschritte in [INSTALL.md](INSTALL.de.md) durchzuführen.

## Bildschirmbilder aufnehmen

```sh
npm run screens
```

### Bildschirmausgabe

- Dies startet einen frischen Offline-Playwright-Kontext und rendert den lokalen Build mit Antworten aus dem Arbeitsspeicher.
- Es schreibt editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png und setup.png nach .tmp/screens.
- Geprüft werden die Grenzen jeder Miniatur sowohl bei Desktop- als auch bei Mobilbreite.
- Unter macOS kann das Skript installiertes Chrome verwenden.
- Auf anderen Plattformen installieren Sie zunächst den Playwright-Browser mit `npx playwright install chromium`.
- Verwenden Sie für Screenshots ausschließlich Beispieldaten.
- Der Test lädt niemals Ihr persönliches Browserprofil.

## Zusätzliche Kompatibilitäts- und begrenzte Parallelitätstests

Verwenden Sie frische ZIP-Testdaten aus `npm test && npm run test:dom`. Es wird kein öffentlicher Endpunkt freigegeben.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM und begrenzte Parallelität

- Das FPM-Szenario verwendet gecachte PHP 8.3.36 FPM- und nginx:alpine-Images, ein eigenes Volume und einen gemeinsamen Loopback-Namespace ohne Netzwerk.
- Es führt reale HTTPS-Einrichtung und -Übermittlung, CSV, SQLite, lokale PHP-Mail, Prüfungen privater Daten und PHP-Includes auf einer bestehenden Seite einschließlich eines URL-kodierten Unterordners aus.
- Die begrenzte Parallelitätsprüfung startet 12 unabhängige Cookie-Sitzungen bei einem Limit von 10, überprüft angenommene und abgelehnte Ergebnisse und vergleicht die exakt gespeicherten Empfangs-IDs in CSV/SQLite.
- Dies ist kein maximaler Durchsatz- oder Lasttest.

### Einbettung in bestehende Seiten

- Der Einbettungstest erstellt echte ZIPs über den Editor für namespace, inherit, shadow und iframe, entpackt sie und lädt die erzeugten Fragmente in einfaches HTML und offizielle festgeschriebene Bootstrap 5.3.9/Tailwind 4.3.5 CSS-Testumgebungen bei Desktop- und Mobilbreite.
- Framework-Abhängigkeiten dienen ausschließlich Tests in .tmp/frameworks.
- Geprüft werden Überlauf, Host-Stile, doppelte Label-IDs, Typografievererbung und zwei unabhängige Formularübermittlungen; der externe API-Empfänger wird simuliert.
- Verwenden Sie `--system-chrome` nur für einen begrenzten Test des lokal installierten Browsers.

### WordPress

- WordPress verwendet ein wegwerfbares internes Netzwerk und eine synthetische lokale Seite aus dem gecachten WP-CLI.
- Der Browser liest tatsächliches per HTTPS bereitgestelltes WordPress-HTML und Ressourcen über eine zertifikatsvalidierende persistente CLI-only-Brücke im isolierten Container ohne veröffentlichte Ports.
- WordPress 7.1.5 mit Twenty Twenty-Five wurde erprobt.
- Custom-HTML-Blöcke mit Skripten erfordern die Berechtigung, ungefiltertes HTML zu speichern; ändern Sie keine öffentlichen Rollen zur Umgehung der WordPress-Filterung.
- Die vier statischen Formular-Einbettungen werden mit einer simulierten HTTPS-API getestet, nicht mit realem PHP-Speicher auf WordPress.
- Der Host muss weiterhin einen sicheren beschreibbaren privaten Elternordner für das PHP-Paket bereitstellen.
- Dies sind optionale lokale Kompatibilitätstests; sie ändern niemals eine echte WordPress-Installation.

## Anbieter-Abnahmetest

- Verwenden Sie eine private wegwerfbare HTTPS-Installation mit eigenem Dokumentenstammverzeichnis.
- Stellen Sie sicher, dass der Pfad kein Alias einer Live-Website ist.
- Verwenden Sie nur autorisierte Adressen und einen vom Anbieter erlaubten Absender.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### Testexporte vorbereiten

- Der zweite Befehl führt den lokalen Editor aus und erstellt zwei unterschiedliche Ein-Antwort-ZIPs und dazugehörige private Schlüssel unter `.tmp/acceptance/`.
- Es sendet nichts.
- Halten Sie Schlüsseldateien vom Webserver fern.
- Die Dateinamen identifizieren den beabsichtigten Test.
- Wählen Sie im jeweiligen Assistenten lokale Mail oder SMTP.
- Testen Sie beides unabhängig.

1. Entpacken Sie nur das gewünschte ZIP. Platzieren Sie es in einer separaten Testinstallation, die kein öffentliches Verzeichnis mit der Live-Website teilt, und beschränken Sie den Zugriff auf autorisierte Personen.
2. Für den ersten Test der Administratorbenachrichtigung lassen Sie Testzustellung der Einrichtung und automatische Antwort deaktiviert. Speichern Sie die Einrichtung, geben Sie autorisierte Testadressen und Beispieldaten ein und übermitteln Sie einmal über die Bestätigungsseite. Die Testzustellung der Einrichtung ist eine separate E-Mail.
3. Prüfen Sie Posteingang und Spamordner auf den Testmarker im Betreff. Trifft keine Nachricht ein, senden Sie nicht erneut; prüfen Sie Anbieterprotokolle und Rückläufer. Prüfen Sie vom empfangenden Mailserver hinzugefügte Authentifizierungsheader.
4. Um die automatische Antwort separat zu testen, konfigurieren Sie Turnstile in einer frischen Testumgebung. Prüfen Sie Empfänger- und Antwortadressen und planen Sie zwei Nachrichten.
5. Entfernen Sie nach Abschluss die dedizierte Testinstallation. Behandeln Sie zugehörige private Daten und Zugangsdaten nach dem Verfahren des Administrators. Bewahren Sie niemals tatsächliche Mailquellen, Schlüssel oder Adressen im Repository auf.

### Optionale Offline-Prüfung

- Führen Sie zur optionalen Offline-Prüfung `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml` mit dem exakt ausgegebenen Marker und der Authentifizierungsdienst-ID des Empfangssystems aus.
- Nutzen Sie `--expect-reply` mit beiden Nachrichten bei Antworten und `--expect-reply-to`, wenn diese Option aktiviert war.
- Geprüft werden Nachrichtenrollen, Kodierung und Struktur.
- Passende Authentication-Results-Header werden zusammengefasst, ohne Signaturen zu verifizieren.
- Ein unbekanntes Ergebnis ist nicht aussagekräftig.
- Prüfen Sie Zustellort, gemeldete Ergebnisse und Adresskorrektheit separat.

## Sprache hinzufügen

- Registrieren Sie Locale und muttersprachliche Sprachbezeichnung in `src/ui-locales.ts`.
- Übersetzen Sie Editor-Zeichenketten, Dialogtexte in `src/dialog-locales.ts` und integrierte Formularmeldungen in `src/runtime-locales.ts`.
- Halten Sie `FORM_LOCALES` und `src/schema.mjs`/`src/schema.json` synchron; verfasste Beschriftungen und Vorlagentexte bleiben unverändert.
- Fügen Sie eine README-Variante und Navigationslinks hinzu, dann führen Sie `npm test`, `npm run test:dom` und `npm run browser` aus.
- Einrichtungsassistent, Installations- und Mailanleitungen sowie Agenten-Briefings benötigen separate Übersetzungen.
