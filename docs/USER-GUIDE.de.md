# Erste Schritte mit Portable Form Builder

[English](USER-GUIDE.md) · [日本語](USER-GUIDE.ja.md) · [简体中文](USER-GUIDE.zh-Hans.md) · [繁體中文](USER-GUIDE.zh-Hant.md) · [한국어](USER-GUIDE.ko.md) · [Español](USER-GUIDE.es.md) · [Français](USER-GUIDE.fr.md) · Deutsch · [Português (Brasil)](USER-GUIDE.pt-BR.md)

Erstelle ein Kontakt-, Buchungs- oder Anmeldeformular für deine Website. Diese Anleitung führt dich anhand einer Anmeldung zu einer Probestunde durch Erstellung, Speicherung und Veröffentlichung.

**[Formulareditor öffnen](https://takumi-dev.github.io/portable-form-builder/?ui=de)**

Installation oder Registrierung sind nicht erforderlich. Du kannst direkt in der Online-Demo ein wirklich nutzbares Formular bearbeiten und herunterladen. Das Gestalten allein veröffentlicht es noch nicht und nimmt keine Antworten entgegen. Die Abbildungen zeigen die englische Oberfläche.

## 1. Mit einer Vorlage beginnen

1. Wähle Deutsch in der Sprachauswahl am oberen Bildschirmrand.
2. Öffne Vorlagen und stöbere nach Branche oder Zweck. Eine Buchungs- oder Anmeldevorlage eignet sich als Ausgangspunkt.
3. Wähle eine Vorlage und probiere die Eingabefelder aus. Du kannst zur Smartphone-Ansicht wechseln. Dabei werden keine Antworten übermittelt.
4. Wähle Formular ersetzen, um die Fragen und Einstellungen der Vorlage zu übernehmen. Möchtest du vorhandene Fragen behalten, wähle deine eigenen Felder und übernimm nur das Design.

![Vorlagenauswahl](images/templates-en.png)

Als gestalterische Inspiration dient die [Fotovorlagen-Galerie](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=de).

![Beispiel eines Salon-Buchungsformulars](images/template-1-en.png)

## 2. Fragen hinzufügen und anordnen

Links findest du die Feldtypen, in der Mitte dein Formular und rechts die Einstellungen zum gewählten Element. Auf schmalen Bildschirmen öffnest du die Seitenbereiche mit der Plus- und der Einstellungsschaltfläche oben.

![Editor mit Feldern, Formular und Einstellungen](images/editor-en.png)

1. Öffne Felder und ziehe ein Textfeld in das Formular.
2. Wähle das neue Feld in der Mitte und trage „Name“ als Beschriftung ein. Diese sehen deine Besucher als Frage.
3. Aktiviere Pflichtfeld, wenn eine Antwort notwendig ist. Füge ein E-Mail-Feld hinzu und hinterlege bei Bedarf einen Platzhalter.
4. Füge eine Auswahlliste oder Optionsfelder hinzu. Beschrifte das Feld mit „Wunschzeit“ und trage „Vormittags“ und „Nachmittags“ in getrennten Zeilen in den Optionen ein.
5. Ergänze Datum, Zahl und Absatz für den Wunschtermin, die Teilnehmerzahl und weitere Fragen.

| Feld | Typischer Einsatz |
| --- | --- |
| Text, Absatz | Name oder Freitext; Absatz eignet sich für längere Texte. |
| E-Mail, Telefon | Kontaktdaten |
| Auswahlliste, Optionsfeld | Genau eine Option auswählen |
| Kontrollkästchen | Zustimmung oder Bestätigung |
| Datum, Uhrzeit, Zahl | Termine und Mengen |
| Datei, Unterschrift | Anhänge oder handschriftliche Unterschriften (auch Speicherung konfigurieren) |
| Abschnitt, Hinweis, Trennlinie, Seitenumbruch | Fragen gruppieren und erklären |

Ziehe Felder an ihre neue Position oder nutze die Pfeile im rechten Bereich. Dupliziere ein Feld für eine ähnliche Frage. Wähle überflüssige Felder aus und lösche sie. Mache Fehler über die Werkzeugleiste oder Ctrl / ⌘ + Z rückgängig. Beim Neuladen verschwindet der Bearbeitungsverlauf; speichere daher regelmäßig.

## 3. Design und mobile Darstellung anpassen

Unter Design kannst du Gesamtfarben, Schriftarten, Abstände, Eckenradius und Formularbreite einstellen. Wähle Überschrift oder Absenden-Schaltfläche direkt in der Mitte, um dieses Element individuell zu gestalten.

- Feldbreiten basieren auf zwölf Spalten: 12 entspricht voller Breite, 6 der Hälfte und 4 einem Drittel. Platziere beispielsweise zwei kurze Felder auf Desktop nebeneinander.
- Wähle das Titelbild und ein neues Foto oder lade ein eigenes hoch. Passe Position und Layout an und prüfe, dass darüberliegender Text lesbar bleibt. Eigene Bilder dürfen JPEG, PNG oder WebP sein, jeweils maximal 1 MB.
- Verwende Stil kopieren und Stil einfügen, um das Erscheinungsbild eines Feldes zu übernehmen. Die Zielbreite bleibt erhalten.

Prüfe die Darstellung über die Schaltflächen für Desktop, Tablet und Mobilgeräte. Auf dem Smartphone ist eine einzige Spalte oft übersichtlicher. Breiten und Stile kannst du je Gerät getrennt anpassen.

![Vorschau in Smartphone-Breite](images/mobile-en.png)

## 4. Fragen nur bei Bedarf anzeigen

Ergänze beispielsweise „Sonstige“ bei der Wunschzeit. Eine weitere Frage soll nur erscheinen, wenn jemand diese Option auswählt.

1. Füge nach Wunschzeit ein Absatzfeld hinzu und nenne es „Bitte gib deine Wunschzeit an“.
2. Wähle das neue Feld, öffne Bedingungen und füge eine Bedingung hinzu.
3. Nutze die Feld-ID neben Wunschzeit, wähle den Gleichheitsoperator (=) und gib „Sonstige“ genau so an, wie es in der Auswahlliste steht.
4. Wechsle in der Vorschau zwischen Vormittags und Sonstige und prüfe, dass die zusätzliche Frage nur bei Bedarf erscheint.

Das in der Bedingung referenzierte Feld muss im Formular vor dem abhängigen Feld stehen. Bei mehreren Bedingungen wähle alle (jede Bedingung muss erfüllt sein) oder beliebige (mindestens eine muss erfüllt sein).

## 5. Einen Gesamtbetrag aus Antworten berechnen

Als Beispiel kostet eine Probestunde pro Person 15 $.

1. Füge ein Zahlenfeld „Teilnehmer“ mit Minimum 1 und Maximum 6 hinzu.
2. Füge dahinter ein Berechnungsfeld „Geschätzte Gesamtkosten ($)“ hinzu.
3. Wähle rechts als Quelle die Feld-ID für Teilnehmer. Setze × auf 15 und + auf 0.
4. Gib in der Vorschau 2 Teilnehmer ein und prüfe, ob 30 angezeigt wird.

Eine Berechnung multipliziert einen vorherigen Zahlenwert mit einem gewählten Faktor und addiert eine Konstante. Berechnungen verarbeiten keine Zahlungen. Buchungsformulare reservieren auch keine verfügbaren Zeitfenster automatisch.

## 6. Ablauf der Einsendung prüfen

Öffne die Einstellungen und kontrolliere:

- **Sprache**: steuert die eingebauten Schaltflächen und Meldungen für Besucher. Die Oberflächensprache des Editors ist unabhängig davon. Eigene Beschriftungen, Überschriften und Vorlageninhalte werden nicht automatisch übersetzt.
- **Bestätigungsseite**: zeigt eine Zusammenfassung vor dem Absenden. Bearbeite bei Bedarf Überschriften und Beschreibungen der Bestätigungs-, Erfolgs- und Fehlerseite.
- **Benachrichtigungen**: bearbeite Betreff und Nachricht an Administratoren sowie die automatische Antwort. Tatsächliche Empfänger und Versandmethode richtest du bei der Installation ein.
- **Verfügbarkeit**: lege Startzeit, Endzeit und Antwortlimit fest. Datums- und Zeitangaben verwenden die im Editor angezeigte Zeitzone Asia/Tokyo. Eine Grenze von 0 bedeutet unbegrenzt.

Probiere in der Vorschau leere Pflichtfelder, unterschiedliche Antworten, Bestätigungs- und Abschlussseiten und die mobile Darstellung aus. Die Vorschau sendet keine echten E-Mails und zeichnet keine Antworten auf. Teste nochmals auf deinem Hoster, bevor du echte Einsendungen annimmst.

## 7. Arbeit speichern

Öffne links oben das Menü und wähle JSON speichern. Bewahre diese Datei auf deinem Computer auf. Zum späteren Weiterbearbeiten wähle im gleichen Menü JSON importieren.

Die JSON-Datei enthält Fragen, Gestaltung und Einstellungen. Sie ist das bearbeitbare Projekt, keine Antwortdatei und kein Installations-ZIP. Der Browser speichert das aktuelle Projekt automatisch; beim Löschen der Browserdaten oder beim Gerätewechsel kann die Kopie aber verloren gehen. Sichere wichtige Arbeit als JSON.

Erscheint eine Warnung zur automatischen Speicherung, lass die Seite geöffnet und nutze die Aktion zum Speichern der JSON-Datei in der Warnung.

### Eigene Vorlage erstellen

Für wiederverwendbare Formulare öffne Vorlagen, füge eine Vorlage hinzu und wähle das aktuelle Formular. Gib ihr einen verständlichen Namen, wähle Branche und Zweck und speichere sie in deinen Vorlagen.

Öffne deine Vorlagen, um sie erneut zu verwenden. Auch von anderen erstellte JSON-Vorlagen lassen sich importieren. Siehe die [Anleitung zur Erstellung und Wiederverwendung von Vorlagen](TEMPLATES.de.md).

## 8. Dateien für deine Website herunterladen

Wähle Exportieren am oberen Bildschirmrand.

![Installations-ZIP exportieren](images/export-en.png)

Für das erste Formular wähle Webhosting · PHP. Voraussetzung sind PHP 8.2 oder neuer, HTTPS und beschreibbarer privater Speicher für Antworten. Lade das ZIP herunter und bewahre den angezeigten Einrichtungsschlüssel sicher auf.

- ZIP: Dateien zum Betrieb des Formulars auf einer Website. Entpacke es und lade den Inhalt hoch.
- JSON: bearbeitbares Projekt für später. Lade es nicht auf die Website hoch.
- Einrichtungsschlüssel: erlaubt die Ersteinrichtung auf dem Hoster. Veröffentliche ihn nicht.

Wenn du bereits einen eigenen Dienst zur Entgegennahme von Antworten betreibst, steht die externe API-Option zur Verfügung. Siehe [Integrations- und API-Vertrag für Entwickler](CONTRACT.de.md).

## 9. Dein Formular online stellen

### Formular als eigene Seite verwenden

1. Entpacke das ZIP. Lege im Hosting-Kontrollpanel oder FTP-Programm einen neuen Ordner an, zum Beispiel contact. Überschreibe keine bestehende Website.
2. Lade alle entpackten Dateien in den Ordner hoch.
3. Öffne `setup.php` unter der bereitgestellten Webadresse. Gib den Einrichtungsschlüssel ein und wähle den Antwortspeicher und gegebenenfalls E-Mail-Versand und Empfänger. Antworten und Zugangsdaten müssen gegen direkten Download aus dem Internet geschützt sein.
4. Öffne das bereitgestellte `index.html` und sende eine fiktive Testantwort. Prüfe die Speicherung und den Mailversand vor der Einladung echter Besucher.

![Assistent zur Ersteinrichtung](images/setup-en.png)

### Formular in eine bestehende Seite einbetten

Wähle beim Export die optionale Einbettung in eine bestehende Seite. Wähle den Darstellungsmodus und den Pfad zum Formularordner. Kopiere das erzeugte Fragment. Sobald du die entpackten Dateien hochgeladen hast, füge das Fragment an der gewünschten Stelle im Body deiner bestehenden Seite ein, nicht im HTML-head oder in einem anderen Formular.

Vollständige Schritte findest du in der [Installationsanleitung](INSTALL.de.md) und der [interaktiven Installationshilfe](https://takumi-dev.github.io/portable-form-builder/install.html?ui=de).

![Installationshilfe](images/install-en.png)

## Nur Eingabefelder auf einer bestehenden Website anzeigen

Öffnen Sie beim Export die Einbettung und wählen Sie **Nur Felder (ohne äußeren Rahmen)**. Titel, Titelbild, Hintergrund, Außenrahmen und Schatten des Formulars werden ausgeblendet, der Seitenhintergrund bleibt sichtbar. Das Formular nutzt die verfügbare Breite und übernimmt die grundlegende Schrift der Website. Beschriftungen, Felder, Absenden, Validierung und Bestätigung bleiben erhalten; die gewählten Farben für Felder und Schaltflächen bleiben bestehen.

Wählen Sie Vollständiges Formulardesign beibehalten, wenn auch Titel, Titelbild und Rahmen sichtbar sein sollen. Die eigenständige Seite bleibt unverändert.

[Beide Darstellungen im Beispiel ausprobieren](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=de)

| Nur Felder (ohne Rahmen) | Vollständiges Design |
| --- | --- |
| ![Nur Felder (ohne Rahmen)](images/embedded-fields-en.png) | ![Vollständiges Design](images/embedded-design-en.png) |

![Anzeige beim Export auswählen](images/embed-settings-en.png)

## 10. Checkliste vor der Veröffentlichung

- [ ] Das bereitgestellte Formular öffnet sich über HTTPS.
- [ ] Texte und Schaltflächen sind auf Computer und Mobilgerät gut lesbar.
- [ ] Pflichtfelder, Optionen, Berechnungen sowie Bestätigungs- und Abschlussseiten funktionieren wie vorgesehen.
- [ ] Eine Testantwort ist am richtigen Speicherort eingegangen und erforderliche E-Mails wurden zugestellt.
- [ ] Anhänge, Antworten, Einstellungen und Passwörter sind nicht direkt über eine öffentliche URL zugänglich.
- [ ] Der Schutz vor Spam ist eingerichtet und Besucher wissen, wie ihre personenbezogenen Daten verwendet werden.
- [ ] Die bearbeitbare JSON-Datei und der Einrichtungsschlüssel sind sicher gespeichert.

Kommt keine E-Mail an, folge der [Anleitung zu Mail-Einrichtung und Zustellproblemen](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=de).

Jeder Webhoster hat unterschiedliche Speicher-, Mailauthentifizierungs- und Servereinstellungen. Eine erfolgreiche Vorschau beweist nicht, dass das bereitgestellte Formular echte Antworten entgegennehmen kann.

[Installationsanleitung](INSTALL.de.md) · [Vorlagenerstellung](TEMPLATES.de.md) · [Datenschutz und Sicherheit](../SECURITY.de.md)
