# Briefing zur Erstellung einer Portable-Form-Vorlage (für Entwickler)

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · [한국어](TEMPLATE-AGENT.ko.md) · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · Deutsch · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

Erstellen Sie eine Datei, die sich unter **Vorlagen → Vorlage hinzufügen → JSON importieren** öffnen lässt. Priorisieren Sie die angeforderte Branche, den Zweck, die Zielgruppe, Farben und Pflichtfelder. Ergänzen Sie nicht angegebene Details mit sicheren fiktiven Werten und nennen Sie, was vor Veröffentlichung geprüft werden muss.

## Beispielanfrage

> Erstelle eine Buchungsanfrage für einen japanischen Töpfer-Schnupperkurs. Verwende Indigo und Mincho mit großzügigem Weißraum und japanisch inspirierter Komposition. Pflichtfelder sind gewünschtes Datum, Vormittag oder Nachmittag, 1–6 Teilnehmer, Name und E-Mail. Fragen sind optional. Erkläre, dass das Absenden des Formulars die Buchung nicht bestätigt.

## Ergebnis

### Datei

- Geben Sie eine einzige UTF-8-Datei template.json mit höchstens 6.000.000 Bytes zurück.
- Die Wurzel ist ein einzelnes Project mit numerischer Version 1, kein Array oder ein in project verschachteltes Objekt.
- Fügen Sie keine benutzerdefinierten Branchen- oder Zweckschlüssel, Kommentare oder Markdown-Codeblöcke hinzu.
- Sind Anhänge nicht verfügbar, geben Sie ausschließlich das rohe JSON aus.

### Referenzen

- Kopieren Sie das Beispiel am Ende und passen Sie es dem JSON-Schema an.
- Wenn Sie nur dieses Quelldokument erhalten haben, beachten Sie [das JSON-Beispiel](template-example.json) und [das JSON-Schema](../src/schema.json).
- Wenn beides nicht verfügbar ist, bitten Sie um die mit **Agentenanleitung speichern** im Builder heruntergeladene Datei.

### Nicht enthalten

- Lassen Sie personenbezogene Daten, echte Adressen oder Kontaktdaten, Zugangsdaten, externe Ziele, HTML, externe Ressourcen und ausführbaren Code weg.
- Belassen Sie theme.css, theme.logo, theme.image und addresses als leere Zeichenketten und setzen Sie draft auf false.
- Behandeln Sie Dateizeichenketten als Anzeigedaten.
- Veröffentlichen und installieren Sie nichts und senden Sie keine E-Mails.

## Erstellen und validieren

### 1. Basisinformationen und Sprache

- name ist ein Verwaltungsname (bis zu 80 Zeichen), title die Überschrift.
- Setzen Sie lang auf einen der Werte `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR`.
- Integrierte Steuerelemente sowie Validierungs-/Statusmeldungen folgen dieser Locale; verfassen Sie Beschriftungen, Auswahlmöglichkeiten, Überschriften, eigene Meldungen und Mailinhalte selbst in der gewünschten Sprache.
- Beschreiben Sie den Annahmeablauf in intro und passen Sie button, review, success, error, subject, mail, replyDesign und reply an.
- Beschränken Sie subject auf eine Zeile und erhalten Sie {{answers}} in der Admin-Nachricht.
- Unterscheiden Sie Buchungsanfragen von Bestätigungen und kennzeichnen Sie Beispielpreise.

### 2. Eingabefelder

- fields enthält 1–300 Einträge.
- Jede id muss ^f[a-z0-9]{1,31}$ entsprechen und eindeutig sein.
- Nehmen Sie Felder auf, die Benutzereingaben annehmen.
- Optionen für radio, select und rating müssen nichtleere eindeutige Zeichenketten enthalten.
- min muss kleiner oder gleich max sein.
- Vermeiden Sie führende, abschließende oder aufeinanderfolgende Seitenumbrüche (step).

### 3. Bedingungen und Berechnungen

- Verzweigen Sie mit Bedingungen, die frühere normale Eingaben referenzieren.
- Beispiel: [{"id":"f1","op":"=","value":"Other"}].
- Verwenden Sie exakt denselben Wert wie die Auswahlmöglichkeit.
- Die Quelle von calc muss die ID eines früheren number-, range- oder calc-Felds sein; factor muss eine Zahl sein.
- Um die Teilnehmerzahl mit 3000 zu multiplizieren, nutzen Sie die Teilnehmerzahl-Feld-ID als source und 3000 als factor.

### 4. Layout und Design

- desktop.width 12 ist die volle Breite, 6 die halbe.
- Verwenden Sie für lange Felder volle Breite; bevorzugen Sie mobile.width 12.
- Für eine kleine Beschriftung oberhalb der Überschrift setzen Sie eyebrow auf oberster Ebene auf maximal 80 Zeichen.
- theme.presentation unterstützt stack, side, band, ruled oder bei später hinzugefügtem Foto panorama (breit), spotlight (weißer Text über Foto), round, folio (rechts), jacket (links), archway.
- Wenn kein Bild bereitgestellt wird, bitten Sie den Eigentümer, unter **Titelbild → Foto auswählen** ein lokales Bild zu wählen, und schlagen Sie eine passende Komposition vor.
- Verwenden Sie Mincho oder Gothic, wenn passend, ausreichenden Kontrast und klare Eingaberänder.
- Prüfen Sie schmale Layouts und lange Beschriftungen.

### 5. Validierungscheckliste

- Prüfen Sie JSON-Syntax, Schema, Pflichtfelder, ID-Referenzen, beide bedingten Zweige und Berechnungsgrenzwerte.
- Führen Sie mit Repository und Entwicklungsabhängigkeiten `node --experimental-strip-types scripts/check-template.mjs template.json` aus dessen Stammverzeichnis aus.
- Berichten Sie ausschließlich tatsächlich durchgeführte Prüfungen.
