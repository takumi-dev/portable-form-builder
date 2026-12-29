# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · Deutsch · [Português (Brasil)](README.pt-BR.md)

**[Online-Formulareditor öffnen](https://takumi-dev.github.io/portable-form-builder/?ui=de)**

[Offizielle Website](https://takumi-dev.github.io/portable-form-builder/site/?lang=de) · [Eingebettetes Formular ausprobieren](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=de) · [Bebilderte Anleitung](https://takumi-dev.github.io/portable-form-builder/site/guide/de.html)

Erstelle direkt in der Demo ein Formular und lade es als fertiges Installations-ZIP herunter. Eine Softwareinstallation ist nicht nötig.

Erstelle Kontaktformulare, Reservierungen, Anträge und mehrstufige Fragebögen im Browser. Du kannst das fertige Formular auf deiner eigenen Website oder bei deinem Webhoster nutzen. Es sind weder ein Konto noch ein Exportlimit oder ein verpflichtender Markenhinweis vorgesehen. Die Antworten verarbeitet dein eigener Server oder HTTPS-Endpunkt.

Nutze alle Funktionen von der Formularerstellung bis zum Export ohne Registrierung.

## Den Formulareditor auf deinem Computer nutzen (Download-Version)

Statt den Online-Editor zu öffnen, kannst du ihn auch lokal auf deinem Computer verwenden.

1. [Lade die fertige ZIP-Datei herunter](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip).
2. Entpacke die heruntergeladene ZIP-Datei.
3. Doppelklicke auf `index.html` im entpackten Ordner, um die Datei im Browser zu öffnen.

Node.js, npm und Kommandozeilenbefehle sind dafür nicht nötig. Das ZIP enthält den Editor selbst. Die ZIP-Datei zur Installation eines erstellten Formulars lädst du separat über **Exportieren** herunter.

## Was du damit machen kannst

- **Gestalte nach deinen Vorstellungen.** Passe Felder, Abstände, Farben, Typografie und responsive Layouts an. Wähle aus 84 Vorlagen oder [füge eigene wiederverwendbare Vorlagen hinzu, importiere und speichere sie](https://takumi-dev.github.io/portable-form-builder/site/templates/de.html).
- **Binde Formulare auf deiner Website ein.** Zeige dein Formular auf einer bestehenden Seite oder als separate Formularseite an. [Installation und Einbindung](https://takumi-dev.github.io/portable-form-builder/site/install/de.html).
- **Behalte die Kontrolle über deine Daten.** Antworten aus dem installierten Formular kannst du per E-Mail empfangen oder in einer MySQL-Datenbank, einer CSV-Datei oder SQLite speichern. Beim Selbsthosting behältst du die Daten auf deinem eigenen Server unter Kontrolle, sofern du ihn sicher einrichtest.
- Bedingte Felder, Berechnungen, Bestätigung, Anhänge, Speicherung und E-Mail-Benachrichtigungen ohne Exportlimit oder erzwungenes Branding.
- Die Sprache der Editoroberfläche und die Laufzeitsprache des Formulars werden unabhängig voneinander gewählt. Jeweils neun Sprachen stehen zur Verfügung: Englisch, Japanisch, Chinesisch (vereinfacht und traditionell), Koreanisch, Spanisch, Französisch, Deutsch und brasilianisches Portugiesisch. Das Ändern der Oberfläche übersetzt weder eigene Texte noch bestehende Vorlagen automatisch. Auch Einrichtungsassistent und E-Mail-Anleitung unterstützen alle neun Sprachen.

## Screenshots (englischsprachige Oberfläche)

![Desktop-Formulareditor](docs/images/editor-en.png)

| Mobilvorschau | Installations-ZIP exportieren | Ersteinrichtung |
| --- | --- | --- |
| ![Mobilvorschau](docs/images/mobile-en.png) | ![ZIP-Export](docs/images/export-en.png) | ![Assistent zur Ersteinrichtung](docs/images/setup-en.png) |

Prüfe vor der Annahme echter Antworten HTTPS, privaten Datenspeicher, Missbrauchsschutz und E-Mail-Zustellung in deiner eigenen Umgebung. Speichere keine Passwörter, Schlüssel oder andere sensible Daten im Editor oder in der Projekt-JSON-Datei.

[Bedienungsanleitung](https://takumi-dev.github.io/portable-form-builder/site/guide/de.html) · [Installationsanleitung](https://takumi-dev.github.io/portable-form-builder/site/install/de.html) · [Sicherheit](https://takumi-dev.github.io/portable-form-builder/site/security/de.html) · [E-Mail-Einstellungen und Spam-Hilfe](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=de)

## Nur Eingabefelder auf einer bestehenden Website anzeigen

Öffnen Sie beim Export die Einbettung und wählen Sie **Nur Felder (ohne äußeren Rahmen)**. Titel, Titelbild, Hintergrund, Außenrahmen und Schatten des Formulars werden ausgeblendet, der Seitenhintergrund bleibt sichtbar. Das Formular nutzt die verfügbare Breite und übernimmt die grundlegende Schrift der Website. Beschriftungen, Felder, Absenden, Validierung und Bestätigung bleiben erhalten; die gewählten Farben für Felder und Schaltflächen bleiben bestehen.

Wählen Sie Vollständiges Formulardesign beibehalten, wenn auch Titel, Titelbild und Rahmen sichtbar sein sollen. Die eigenständige Seite bleibt unverändert.

[Beide Darstellungen im Beispiel ausprobieren](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=de)

| Nur Felder (ohne Rahmen) | Vollständiges Design |
| --- | --- |
| ![Nur Felder (ohne Rahmen)](docs/images/embedded-fields-en.png) | ![Vollständiges Design](docs/images/embedded-design-en.png) |

## Vorlagen

84 bearbeitbare Vorlagen sind enthalten, davon 80 mit Fotos. Filtere nach Branche, Zweck und Formularsprache, prüfe eine Vorschau und übernimm nur das Design oder das gesamte Formular. Vorlagen behalten ihre ursprüngliche Sprache; Texte lassen sich individuell anpassen.

**[Interaktive Vorlagengalerie](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=de)** · [Anleitung zu Fotos und Vorlagen](https://takumi-dev.github.io/portable-form-builder/site/templates/de.html)

![Vorlagenübersicht](docs/images/templates-en.png)

| Unternehmensanfrage | Konferenzanmeldung |
| --- | --- |
| ![Formularvorlage für Unternehmensanfragen](docs/images/template-1-en.png) | ![Formularvorlage für Konferenzanmeldungen](docs/images/template-2-en.png) |

## Erste Schritte

**[Online-Editor öffnen](https://takumi-dev.github.io/portable-form-builder/?ui=de)**. Keine Installation, Registrierung oder lokale Erstellung nötig. Wähle eine Vorlage, bearbeite das Formular und prüfe die Vorschau im Browser. Es ist der vollständige Editor und keine schreibgeschützte Demo: Speichere die bearbeitbare Projektdatei und lade über Exportieren direkt ein einsatzbereites PHP- oder statisches/API-ZIP herunter. Die Vorschau sendet keine Antworten und der Export veröffentlicht das Formular noch nicht. Entpacke die Dateien und lade sie auf deinen Server; bewahre den Einrichtungsschlüssel der PHP-Version auf.

1. Wähle eine Vorlage und bearbeite Felder, Beschriftungen, Pflichtangaben, Breiten und Gestaltung.
2. Prüfe die Vorschau auch auf kleinen Bildschirmgrößen. In der Vorschau werden keine echten Antworten versendet.
3. Speichere die bearbeitbare Projektdatei auf deinem Computer und lade über Exportieren das Installations-ZIP herunter.
4. Entpacke das ZIP und lade alle Dateien in einen neuen Ordner bei deinem Webhoster hoch. Folge der [Installationsanleitung](https://takumi-dev.github.io/portable-form-builder/site/install/de.html) und bewahre den beim Export angezeigten Einrichtungsschlüssel sicher auf.

[Schritt-für-Schritt-Bedienungsanleitung](https://takumi-dev.github.io/portable-form-builder/site/guide/de.html)

## Getestete Umgebungen

Diese Umgebungen wurden während der Entwicklung geprüft:

- **Bildschirmgrößen und Browser:** Darstellung auf Desktop- und Mobilbreiten in Chrome, Firefox und Safari auf einem Mac; automatische Tests auch mit Chromium, Firefox und WebKit.
- **Webhosting:** Installation auf HTTPS-Shared-Hosting sowie Tests mit PHP 8.2–8.5, Apache und nginx/PHP-FPM.
- **Antworten speichern:** CSV-Dateien, SQLite, MySQL und MariaDB.
- **Einbindung:** Normale HTML-Seiten, WordPress, Bootstrap und Tailwind.
- **Build aus dem Quellcode (für Entwickler):** Build und automatisierte Prüfungen mit Node.js 22.23.4 und 26.15.1 bestanden, zusätzlich Node.js 24 in GitHub Actions getestet. Details siehe [Entwickleranleitung](docs/LOCAL.de.md).

Prüfe die Installation und das Absenden auf deinem eigenen Webhosting, bevor du echte Antworten annimmst.

Bei Problemen [öffne ein Issue](https://github.com/takumi-dev/portable-form-builder/issues) mit Browser, PHP-Version und Schritten zur Reproduktion. Keine echten Antworten oder Zugangsdaten posten. Sicherheitslücken bitte gemäß [Sicherheit](https://takumi-dev.github.io/portable-form-builder/site/security/de.html) vertraulich melden.

## Für Entwickler

<details>
<summary>Lokale Ausführung, Einbettung und Spezifikationen</summary>

### Aus dem Quellcode erstellen (für Entwickler)

Wenn du den Quellcode ändern und den Editor selbst erstellen möchtest, gehe wie folgt vor. Für die fertige Download-Version brauchst du diese Schritte nicht.

1. Wähle im [GitHub-Repository](https://github.com/takumi-dev/portable-form-builder) Code → Download ZIP und entpacke den Quellcode oder führe `git clone https://github.com/takumi-dev/portable-form-builder.git` aus.
2. Installiere die LTS-Version (Langzeitunterstützung) von der [offiziellen Node.js-Website](https://nodejs.org/). npm ist normalerweise enthalten.
3. Öffne ein Terminal (unter Windows zum Beispiel PowerShell) und überprüfe die Installation:

   ```sh
   node -v
   npm -v
   ```

4. Wechsle im Terminal in den Projektordner mit `package.json` und führe die Befehle aus:

   ```sh
   npm ci
   npm run build
   ```

5. Öffne nach dem Build die erzeugte Datei `dist/index.html` im Browser oder stelle `dist/` über HTTPS bereit. Siehe die [Anleitung zur lokalen Ausführung und Docker](docs/LOCAL.de.md).

### Bereitstellung und Einbettung

Lade die entpackten Dateien in einen HTTPS-Pfad gleichen Ursprungs hoch, zum Beispiel `contact/`. Füge Folgendes in den HTML-Body ein, nicht innerhalb eines anderen Formulars:

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

Mit `data-mode="shadow"` kannst du das CSS der Hostseite isolieren; alternativ ist ein iframe möglich. Der statische API-Modus sendet multipart/form-data. Der Endpunkt muss Validierung, Missbrauchsschutz, Ratenbegrenzung, Speicherung und Benachrichtigungen übernehmen. API-Geheimnisse dürfen nicht in die URL gelangen.

### Technische Referenzen

[Laufzeitvertrag](docs/CONTRACT.de.md) · [JSON-Schema Version 1](src/schema.json) · [Regeln zur Vorlagenerstellung (für Entwickler)](docs/TEMPLATE-AGENT.de.md) · [Drittlizenzen](docs/THIRD-PARTY.de.md) · [Änderungsprotokoll](CHANGELOG.de.md)

Der eigene Projektcode steht unter der MIT-Lizenz. Drittanbieterkomponenten behalten ihre jeweiligen Lizenzen, darunter PHPMailer mit LGPL-2.1. Bei Weitergabe müssen die zutreffenden Lizenz- und Urheberrechtshinweise erhalten bleiben. [MIT](LICENSE) · [PHPMailer](vendor/mail/LICENSE)

</details>

Führe in einem npm-Projekt `npm install portable-form-builder` aus und öffne `node_modules/portable-form-builder/dist/index.html` im Browser. Kein Build nötig: Das Paket enthält fertige Browserdateien, keine JavaScript-Import-API.
