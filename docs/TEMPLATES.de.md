# Vorlagen hinzufügen und wiederverwenden

[English](TEMPLATES.md) · [日本語](TEMPLATES.ja.md) · [简体中文](TEMPLATES.zh-Hans.md) · [繁體中文](TEMPLATES.zh-Hant.md) · [한국어](TEMPLATES.ko.md) · [Español](TEMPLATES.es.md) · [Français](TEMPLATES.fr.md) · Deutsch · [Português (Brasil)](TEMPLATES.pt-BR.md)

Beginnen Sie mit einem der 84 fertigen Formulare. Fragen und Design lassen sich ändern und als eigene Vorlage für später speichern. Programmierkenntnisse oder ein Konto sind nicht nötig.

**[Formular-Editor öffnen](https://takumi-dev.github.io/portable-form-builder/site/builder/index.html?ui=de)** · [Fotogalerie durchsuchen](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=de)

Wählen Sie Deutsch im Sprachmenü des Editors. Oberfläche und Formular haben getrennte Spracheinstellungen: Standardbedienelemente und Meldungen folgen der Formularsprache, vorhandene japanische und englische Vorlagentexte werden jedoch nicht automatisch übersetzt. Die Galerie dient zum Ausprobieren; zum Speichern öffnen Sie den eigentlichen Editor.

## 1. Vorlage auswählen und bearbeiten

![Vorlagenauswahl mit Filtern für Branche, Zweck und Sprache](images/templates-en.png)

1. Öffnen Sie **Vorlagen** und wählen Sie Branche und Zweck. Schönheit & Wellness und Buchung zeigen beispielsweise Vorlagen für Friseur, Nagelstudio und Kosmetik. Der Formularsprachfilter ermöglicht die Auswahl der gewünschten Sprache.
2. Wählen Sie eine Karte und testen Sie normale und Mobilbreite. Wählen Sie **Meine Felder → Design anwenden**, um vorhandenen Inhalt beizubehalten. Um das gesamte Projekt zu laden, speichern Sie zuerst den aktuellen Entwurf als JSON und wählen **Formular ersetzen**.
3. Bearbeiten Sie Überschriften, Fragen, Pflichtfelder und Auswahlmöglichkeiten. Prüfen Sie Daten, Preise, Prüf- und Erfolgsbildschirme sowie automatische Antwortnachrichten. Die Buchungsbeispiele sammeln Datumsanfragen; sie reservieren keine Termine und nehmen keine Zahlung entgegen.

![Vorlage im Formular-Editor bearbeiten](images/editor-en.png)

![Formular in Mobilbreite prüfen](images/mobile-en.png)

## 2. Entwurf mit Fotos wählen

1. Öffnen Sie [die Fotogalerie](https://takumi-dev.github.io/portable-form-builder/site/builder/collection.html?ui=de) und wählen Sie die vier hervorgehobenen Beispiele (Friseursalon, Ryokan, Konditorei oder Konzert), oder wählen Sie über die Dropdown-Liste aus allen 80 Fotoentwürfen. Probieren Sie Beispielantworten oder wechseln Sie zu **Mobilbreite**. Nichts wird gespeichert oder extern gesendet.
2. **Im Builder öffnen** lädt eine Vorschau. Wählen Sie **Meine Felder**, um Ihren bestehenden Inhalt beizubehalten. Das aktuelle Formular ändert sich erst beim Anwenden des Entwurfs.

![Beispiel einer geschäftlichen Vertriebsanfrage](images/template-1-en.png)

![Beispiel einer Konferenzanmeldung](images/template-2-en.png)

1. Um nur das Bild zu ändern, wählen Sie das Foto im Editor und öffnen Sie im rechten Bereich **Titelbild → Foto auswählen**. Lassen Sie **Vorgeschlagenes Layout** deaktiviert, um das aktuelle Layout beizubehalten. Laden Sie über die Hintergrundbildsteuerung ein lokales JPEG, PNG oder WebP (bis zu 1 MB) hoch.
2. Probieren Sie runde oder nebeneinander angeordnete Kompositionen unter **Layout → Komposition**. Horizontale und vertikale Titelbildpositionen reichen von 0 (links/oben) über 50 (Mitte) bis 100 (rechts/unten). Nur überlaufende Bildrichtungen beeinflussen den Zuschnitt. Bearbeiten Sie Überschriften im Überschriftenbereich. Prüfen Sie den Kontrast auf dunklen Fotos.
3. Fotos werden im bearbeitbaren JSON gespeichert. Bewahren Sie beim Hochladen des ZIP die exportierte `cover.webp` neben dem CSS auf. Ersetzen Sie illustrative Bilder durch zutreffende und ordnungsgemäß lizenzierte Aufnahmen realer Unternehmen, Einrichtungen oder Produkte.

## 3. Eigene Vorlage speichern

1. Wählen Sie **Vorlagen → Vorlage hinzufügen → Aktuelles Formular**. Benennen Sie den Snapshot, wählen Sie Branche und Zweck und wählen Sie **In meinen Vorlagen speichern**. Der eigentliche Formulartitel bleibt unverändert.
2. Verwenden Sie **Meine Vorlagen** zur Wiederverwendung. Spätere Änderungen am Arbeitsformular ändern den gespeicherten Snapshot nicht. Speichern Sie Überarbeitungen unter einem neuen Namen und entfernen Sie den älteren Snapshot erst nach Überprüfung der Revision.

## 4. KI um eine Vorlage bitten

1. Wählen Sie **Vorlagen → Vorlage hinzufügen → Agentenanleitung kopieren**, fügen Sie es in einen Chat ein oder hängen Sie die über **Agentenanleitung speichern** heruntergeladene `template-agent-de.md` an. Sie enthält Spezifikation, Beispiel und Validierungshinweise in der gewählten Sprache. Der Builder sendet niemals automatisch Daten an eine KI.
2. Fügen Sie eine Anfrage wie die folgende hinzu, angepasst an Ihre Branche. Verwenden Sie keine Kundendaten oder Mailpasswörter.

> Erstelle ein Anmeldeformular für einen Töpferkurs. Verwende eine indigofarbene Überschrift, Mincho-Schrift und eine Spalte auf Mobilgeräten. Pflichtfelder sind gewünschtes Datum, Vormittag oder Nachmittag, Teilnehmerzahl (1–6), Name und E-Mail. Fragen sind optional. Erkläre, dass das Absenden nur eine Buchung anfragt. Gib eine einzige template.json-Datei für Portable Form zurück.

3. Speichern Sie die zurückgegebene Datei und wählen Sie **JSON importieren**, um sie zu laden. Für einen ersten Versuch laden Sie **Beispiel-JSON speichern** herunter.
4. Prüfen Sie die Überschrift und Anzahl der Felder und vergeben Sie vor dem Speichern den gewünschten Verwaltungsnamen, Branche und Zweck. Dadurch wird das derzeit bearbeitete Formular nicht verändert.
5. Öffnen Sie seine Karte und testen Sie Eingaben, Pflichtfeldvalidierung, bedingte Pfade, Berechnungen und Mobilbreite. Nach Anwendung sehen Sie sich Prüf- und Erfolgsbildschirme in der Vorschau an. Prüfen Sie Annahme und Benachrichtigungen separat in einer isolierten Testumgebung vor der tatsächlichen Nutzung.

## 5. Übertragen, teilen und löschen

- Gespeicherte Snapshots werden für den aktuellen Browser und Ursprung gespeichert. Ein anderer Browser, ein anderes Gerät oder eine andere URL zeigen sie möglicherweise nicht an. Privates Surfen und Löschen von Browserdaten kann sie entfernen.
- Sichern Sie jeden Snapshot über **Meine Vorlagen → Karte → JSON speichern**. Verwenden Sie **JSON importieren** auf einem anderen Gerät und wählen Sie Branche und Zweck erneut.
- JSON enthält Felder, Bilder, Texte und Einstellungen. Prüfen Sie vor dem Teilen Bildrechte, private Texte und etwaige Adresswörterbücher. Antwortdaten und Einrichtungsschlüssel der Bereitstellung werden nicht benötigt.
- **Löschen** entfernt den gespeicherten Snapshot nach Bestätigung. Dies kann im Editor nicht rückgängig gemacht werden.

| Problem | Maßnahme |
| --- | --- |
| Keine Hinzufügen-Schaltfläche | Schließen Sie die Tour und öffnen Sie Vorlagen im eigentlichen Builder. |
| Import nicht möglich | Verwenden Sie eine UTF-8-JSON-Datei bis zu 6 MB, kein Bereitstellungs-ZIP. Entfernen Sie KI-Kommentare und Codeblöcke. Geben Sie dem Autor Validierungsfehler und Briefing zur Korrektur. |
| Gleicher Name | Wählen Sie einen unterscheidbaren Namen, z. B. Schnupperkurs 2. |
| Speichern nicht möglich | Prüfen Sie Berechtigung und freien Platz des Browserspeichers. Sichern Sie zuerst vorhandene Vorlagen als JSON und verkleinern Sie dann große Bilder. |
| Vorlage fehlt | Löschen Sie Filter und prüfen Sie, dass Sie denselben Browser und dieselbe URL wie beim Speichern nutzen. |

[Anleitung zur Formularerstellung](USER-GUIDE.de.md) · [Installationsanleitung](INSTALL.de.md)

## Entwicklerreferenz

<details>
<summary>Technische Spezifikationen und Quellcode-Anleitung anzeigen</summary>

[JSON-Beispiel](template-example.json) · [Erstellungs-Briefing](TEMPLATE-AGENT.de.md) · [JSON-Schema](../src/schema.json)

Benutzer müssen keine Quelldateien ändern, um eine Vorlage hinzuzufügen. Zur Repository-Validierung mit installierten Entwicklungsabhängigkeiten führen Sie Folgendes im Projektstamm aus:

~~~sh
node --experimental-strip-types scripts/check-template.mjs docs/template-example.json
~~~

Das Prüfprogramm nutzt dasselbe Schema und dieselbe feldübergreifende Validierung wie der Builder. Exitcodes sind 0 für gültig, 1 für ungültig oder unlesbar und 2 für fehlerhafte Verwendung. Visuelle Qualität, Nachrichtengenauigkeit und Zustellung erfordern separate Prüfungen.

Um eine japanische integrierte Vorlage beizutragen, fügen Sie in `src/japan.ts` vor `japaneseProject` ein Rezept hinzu. Behalten Sie vorhandene Indizes bei. Wählen Sie einen Zweck aus 1 (Kontakt), 2 (Buchung), 3 (Veranstaltungen), 4 (Anträge), 5 (Umfragen). Erstellen Sie die Felder innerhalb der Factory, damit IDs und Referenzen frisch sind. Nutzen Sie eine eigenständige Komposition und bereichsspezifische Felder. Sie können zum Beispiel im Modul folgendes Rezept hinzufügen.

~~~ts
add("learning", 3, "陶芸体験の申込", "Pottery class",
  "日程を確認して折り返します。", "体験を申し込む",
  "tea", "23496d", "seigaiha",
  () => [date(), pick("時間帯", "午前・午後", 6), n("人数", 12, 1, 6),
    ...contact(), memo("ご質問")]);
~~~

Führen Sie `npm test`, `npm run test:dom` und `npm run browser:templates` aus. Prüfen Sie Desktop- und Mobilbreite sowie das entpackte ZIP. Der Build erzeugt die dist/template-agent-Dateien der unterstützten Sprachen aus den schriftlichen Anweisungen, dem öffentlichen JSON-Beispiel und dem aktuellen Schema neu. Erzeugen Sie sie mit `npm run build`. Bearbeiten Sie keine erzeugten Dateien.

### Mitgeliefertes Titelbild hinzufügen

Platzieren Sie ein metadatenfreies WebP in `src/photography/`. Ordnen Sie in `src/photography.json` den exakten Namen des integrierten Projekts einem eindeutigen Dateistamm und einer Komposition zu. Behalten Sie den Stamm für Vorschau-Links stabil. Verwenden Sie ein quadratisches Foto für round, jacket, folio oder archway, einen breiten Ausschnitt für panorama oder spotlight und ein Hochformat für side. Optionale Farb- und Schriftüberschreibungen befinden sich in `src/collection.ts`. Aktualisieren Sie beim Hinzufügen neuer Bilder die Katalogzahlen und Tests. Der Build bindet die lokalen Dateien für Offline-Bearbeitung ein. Das Laufzeit-ZIP verwendet nur das ausgewählte Titelbild.

</details>
