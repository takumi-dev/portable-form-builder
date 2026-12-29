# Ein Formular erstellen und veröffentlichen

[English](INSTALL.md) · [日本語](INSTALL.ja.md) · [简体中文](INSTALL.zh-Hans.md) · [繁體中文](INSTALL.zh-Hant.md) · [한국어](INSTALL.ko.md) · [Español](INSTALL.es.md) · [Français](INSTALL.fr.md) · Deutsch · [Português (Brasil)](INSTALL.pt-BR.md)

Erstelle ein Formular direkt im Browser und binde es ohne zusätzliche Software auf deiner eigenen Website ein.

**[Jetzt ein Formular in der Online-Demo erstellen](https://takumi-dev.github.io/portable-form-builder/?ui=de)**

Die Demo ist der vollständige Editor. Du kannst dein erstelltes Formular direkt als Installations-ZIP herunterladen, ohne dich zu registrieren. Die folgenden Abbildungen zeigen die englische Oberfläche.

## 1. Formular erstellen

Wähle eine Vorlage und passe Fragen, Farben und Anordnung an. Prüfe in der Vorschau auch die Smartphone-Ansicht.

![Vorlagenübersicht](images/templates-en.png)

![Formulareditor](images/editor-en.png)

## 2. Formular herunterladen

Öffne Exportieren, wähle die PHP-Webhosting-Variante und lade das Installations-ZIP herunter.

![Installationsart beim Export auswählen](images/export-en.png)

Bewahre den angezeigten **Einrichtungsschlüssel (Setup key)** sicher auf. Du benötigst ihn später zur Einrichtung auf dem Server. Das ZIP enthält nur die Daten zur Überprüfung des Schlüssels, nicht den Schlüssel selbst. Ist der Schlüssel vor der Einrichtung verloren gegangen, exportiere ein neues ZIP.

## 3. Dateien zum Webhoster übertragen

Du benötigst:

- Webhosting mit PHP ab 8.2 (Sessions, mbstring und fileinfo).
- Eine HTTPS-Adresse (SSL).
- Einen beschreibbaren Speicherort, der nicht direkt über das Internet erreichbar ist.

Aktiviere PHP und SSL im Kontrollpanel des Webhosters. SSH, npm und Composer sind nicht erforderlich. Ein vorhandener Hosting-Vertrag und ein bestehendes Konto können genutzt werden. Wenn der Hoster kein PHP ausführt, verwende die Version mit externer API.

Entpacke das ZIP auf deinem Computer und öffne den Dateimanager deines Webhosters oder ein Übertragungsprogramm (verschlüsseltes FTPS oder SFTP empfohlen). Lege einen neuen Ordner, beispielsweise `contact`, an, ohne bestehende Seiten zu überschreiben. **Lade alle entpackten Dateien hoch.**

```text
public_html/
  contact/
    index.html      ← Formular
    setup.php       ← Ersteinrichtung
    mail/           ← E-Mail-Komponenten
    …               ← Alle weiteren enthaltenen Dateien
```

Behalte das Original-ZIP, das bearbeitbare JSON, den Einrichtungsschlüssel und deine Passwörter auf deinem Computer. Diese Dateien müssen nicht im Internet zugänglich sein.

Die Installationsanleitung im Export-Bereich oder die Datei `install.html` im ZIP begleitet dich in fünf Schritten. Das URL-Feld hilft dir, die Beispieladresse durch deine eigene Adresse zu ersetzen.

![Installationsschritte und URL](images/install-en.png)

## 4. Formular einrichten

Liegt dein Formular etwa unter `https://example.org/contact/`, öffne `https://example.org/contact/setup.php` im Browser. Ersetze example.org durch deine eigene Domain.

1. Prüfe die Ergebnisse für PHP und den Speicherort.
2. Gib den zuvor notierten Einrichtungsschlüssel ein.
3. Wähle den Speicher für Antworten. CSV ist für den ersten Versuch empfehlenswert und lässt sich in einem Tabellenprogramm öffnen.
4. Trage bei Bedarf eine E-Mail-Adresse für Benachrichtigungen ein. Andernfalls wähle Keine E-Mail. Bei ausschließlicher Speicherung per E-Mail ist eine Versandmethode erforderlich.

**Antworten, Anhänge und Konfigurationen dürfen nicht direkt über eine öffentliche URL erreichbar sein.** Prüfe dies auch bei mehreren Websites auf einem Server. Bei Unsicherheit frage deinen Webhoster.

## 5. E-Mail-Versand einrichten (optional)

| Auswahl | Wann sie passt |
| --- | --- |
| Webhoster | Der Webhoster stellt die PHP-mail-Funktion bereit. |
| Externes SMTP | Ein Anbieter stellt Mailserver, Benutzernamen und weitere Zugangsdaten bereit. |
| Keine E-Mail | Antworten werden nur gespeichert. |

Nutze entsprechend den Vorgaben des Anbieters Port 587 mit STARTTLS oder Port 465 mit implizitem TLS. Gib das Passwort ausschließlich in der Einrichtung ein. Zugangsdaten werden unverschlüsselt außerhalb des öffentlichen Verzeichnisses gespeichert. Nutze einen erlaubten Absender; Antworten können über Reply-To an den Besucher gerichtet werden.

![E-Mail-Versand in der Ersteinrichtung auswählen](images/setup-en.png)

Sende eine Testmail an den Administrator und prüfe deinen Posteingang. Die Schaltfläche sendet genau eine feste Testnachricht an die Admin-Adresse, ohne automatische Antwort auszulösen. Falls nichts ankommt, prüfe auch den Spamordner.

**[Anleitung zu E-Mail-Einstellungen und zur Vermeidung von Spam-Einstufungen](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=de)**

![Hilfe bei fehlenden E-Mails](images/mail-help-en.png)

## 6. Unerwünschte automatisierte Anfragen verhindern (Turnstile)

Cloudflare Turnstile hilft, automatische und unerwünschte Einsendungen zu reduzieren. Für automatische Antworten ist Turnstile erforderlich. Deine Domain muss dazu nicht bei Cloudflare verwaltet werden.

### Zwei Schlüssel erhalten

1. Melde dich im [Cloudflare-Dashboard](https://dash.cloudflare.com/) an oder erstelle ein Konto.
2. Öffne Turnstile und wähle **Add widget** (Widget hinzufügen).
3. Gib einen Namen ein, beispielsweise Kontaktformular. Für Einsatzgebiete außerhalb Chinas wähle Rest of World.
4. Trage den Hostnamen der Formularseite ein: bei `https://example.org/contact/` ist das `example.org`, ohne https:// oder /contact/.
5. Wähle normalerweise den Modus **Managed** (Verwaltet) und klicke auf Create (Erstellen).
6. Bewahre den **Site key** (Website-Schlüssel) und den **Secret key** (geheimen Schlüssel) auf. Veröffentliche den geheimen Schlüssel niemals.

Aktuelle Schritte und Ansichten findest du in der [offiziellen Cloudflare-Anleitung](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/).

### Formular konfigurieren

Öffne in der letzten Einrichtungsstufe Cloudflare Turnstile / Webhook und füge beide Schlüssel in die passenden Felder ein. Lass den Webhook leer, wenn du ihn nicht nutzt.

![Felder für beide Turnstile-Schlüssel](images/turnstile-en.png)

Prüfe mit einer fiktiven Antwort, ob die Einsendung funktioniert. Die [offiziellen Testschlüssel](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) sind nur für isolierte Tests ohne E-Mail-Versand gedacht und erkennen keine echten Bots. Benutze für veröffentlichte Formulare deine eigenen Widget-Schlüssel.

## 7. Formular veröffentlichen

Bestätige den privaten Speicherort mit dem Kontrollkästchen und speichere. Die Einrichtungsseite ist danach nicht mehr zugänglich (HTTP 404).

Öffne die Formularadresse (z. B. `https://example.org/contact/index.html`) und sende eine fiktive Antwort, um Speicherung und E-Mail-Versand zu prüfen. Verwende bei automatischer Antwort eine E-Mail-Adresse, deren Postfach du selbst kontrollierst.

![Beispiel eines Formulars auf dem Smartphone](images/mobile-en.png)

Entferne anschließend `setup.php`. Nun kannst du die Formularadresse auf deiner Website oder in sozialen Netzwerken teilen. Verschiebe die Antwort-CSV nicht in den öffentlichen Ordner.

## Nur Eingabefelder auf einer bestehenden Website anzeigen

Öffnen Sie beim Export die Einbettung und wählen Sie **Nur Felder (ohne äußeren Rahmen)**. Titel, Titelbild, Hintergrund, Außenrahmen und Schatten des Formulars werden ausgeblendet, der Seitenhintergrund bleibt sichtbar. Das Formular nutzt die verfügbare Breite und übernimmt die grundlegende Schrift der Website. Beschriftungen, Felder, Absenden, Validierung und Bestätigung bleiben erhalten; die gewählten Farben für Felder und Schaltflächen bleiben bestehen.

Wählen Sie Vollständiges Formulardesign beibehalten, wenn auch Titel, Titelbild und Rahmen sichtbar sein sollen. Die eigenständige Seite bleibt unverändert.

[Beide Darstellungen im Beispiel ausprobieren](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=de)

| Nur Felder (ohne Rahmen) | Vollständiges Design |
| --- | --- |
| ![Nur Felder (ohne Rahmen)](images/embedded-fields-en.png) | ![Vollständiges Design](images/embedded-design-en.png) |

![Anzeige beim Export auswählen](images/embed-settings-en.png)

## Bei Problemen

| Symptom | Zuerst prüfen |
| --- | --- |
| Seite öffnet sich nicht | URL, Ablageort der Dateien, PHP und HTTPS. |
| Einrichtung geht nicht weiter | Einrichtungsschlüssel, PHP-Version, Speicherort. |
| E-Mail fehlt | Empfänger, Spamordner, [E-Mail-Einstellungen und Spam-Hilfe](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=de). |
| Formular lässt sich nicht absenden | HTTPS, Annahmezeitraum, Pflichtfelder, Turnstile, Dateigröße. |

Siehe auch [Sicherheit und Datenschutz](../SECURITY.de.md) und die [Bedienungsanleitung](USER-GUIDE.de.md).

## Technische Installationsbedingungen und Einbettung (für Entwickler)

<details>
<summary>Serverumgebung, externe API, Einbettung und Fehlercodes</summary>

Das PHP-Paket erfordert PHP ab 8.2 (Sessions, mbstring, fileinfo), HTTPS, ein beschreibbares privates Verzeichnis außerhalb aller öffentlichen Wurzeln und eine URL, die direkt einem echten Verzeichnis entspricht. Bei statischem Hosting nutze die externe API-Version mit eigener `install.html`. Sowohl Formularseite als auch Ziel-Endpunkt benötigen HTTPS. Der API-Betreiber ist für Speicherung, Benachrichtigungen und Authentifizierung zuständig.

Verwende für ein anderes Formular kein bestehendes Verzeichnis erneut. Ein wiederverwendetes Verzeichnis kann das alte Ziel und den Antwortzähler übernehmen. Sichere und deaktiviere eine Installation vor ihrer Ersetzung.

Bei verschachtelten Domain-Verzeichnissen im Shared Hosting liegt der Speicher oberhalb des äußersten public_html. Prüfe seine Nichterreichbarkeit über sämtliche Website-Aliasse. Bei einem Versionswechsel bleibt die Einrichtung mit `storageMigration` blockiert, bis das private Verzeichnis sicher außerhalb aller öffentlichen Wurzeln liegt. Sichere die vorhandenen Daten; lösche oder überschreibe sie nicht.

CSV-Daten werden im privaten Verzeichnis `.portable-…` gespeichert. Blende gegebenenfalls versteckte Dateien ein und prüfe, dass durch die Testantwort genau eine Zeile hinzugekommen ist. Bei WordPress kann ein vertrauenswürdiger Administrator einen Custom-HTML-Block nutzen. Platziere script/iframe-Fragmente im Body, nicht im head oder in einem anderen Formular. Passe die iframe-Höhe an deine Website an. Siehe [Laufzeitvertrag](CONTRACT.de.md).

### Fehlercodes

| Symptom | Maßnahme |
| --- | --- |
| Fehlende Erweiterung | Aktiviere mbstring und fileinfo, PDO SQLite oder PDO MySQL für die Datenbank sowie cURL für Turnstile und Webhooks. |
| 503 oder privater Ordnerfehler | Prüfe Webwurzel, open_basedir, Eigentümer und Rechte des Elternverzeichnisses. Nutze niemals 777 und verschiebe keine Daten in die Webwurzel. Alternativ nutze das statische Paket mit einer vertrauenswürdigen API. |
| 403 / Anfrage abgelehnt | Prüfe HTTPS, Cookies, Schlüssel, Annahmezeit, Turnstile und Sitzungsablauf. Prüfe zunächst, ob die Antwort gespeichert wurde, und lade dann neu für ein frisches Token. |
| 409 oder 429 | Prüfe Antwortlimit, Einrichtungssperre und Zehn-Minuten-Anfragefenster. |
| 422 | Prüfe Pflichtfelder, Ganzzahlbereiche, Auswahllisten, Dateigrößen und Serverlimits, post_max_size sowie max_input_vars. |
| Keine E-Mail | Prüfe private delivery.log, erlaubte Absenderadresse, SMTP-Daten und Port. Ein Fehler nach dem Speichern löst keinen erneuten Versand aus. |

Änderungen von Zugangsdaten und Datenlöschungen erfordern Zugriff auf private Dateien. Lösche nach der Einrichtung nicht leichtfertig Dateien zur erneuten Konfiguration.

</details>
