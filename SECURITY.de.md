# Formulare sicher verwenden

[English](SECURITY.md) · [日本語](SECURITY.ja.md) · [简体中文](SECURITY.zh-Hans.md) · [繁體中文](SECURITY.zh-Hant.md) · [한국어](SECURITY.ko.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · Deutsch · [Português (Brasil)](SECURITY.pt-BR.md)

Mit Portable Form Builder bestimmst du, wo Antworten und personenbezogene Daten gespeichert werden, und verwaltest diese selbst. Der Entwickler erhält weder deine Formulardesigns noch die Antworten.

## Wo werden die Daten gespeichert?

| Daten | Speicher- oder Übertragungsort |
| --- | --- |
| Formulardesign | Der Browser, in dem du es bearbeitest, oder deine gespeicherte JSON-Projektdatei. |
| Antworten und Anhänge | Der von dir konfigurierte Server, die Datenbank, E-Mail oder externe API. |
| Zugangsdaten für E-Mail und Datenbank | Der bei der PHP-Ersteinrichtung festgelegte Speicherort, der nicht direkt über das Web erreichbar ist. |

Um lediglich ein Design auszuprobieren, brauchst du keinen tatsächlichen Empfänger. Bei Verwendung einer externen API, Turnstile oder anderer Dienste erfolgt die Kommunikation entsprechend deinen Einstellungen.

## Eingebaute Sicherheitsmaßnahmen

- **HTTPS:** Auf unverschlüsselten öffentlichen HTTP-Seiten werden keine Antworten angenommen.
- **Geschützte Ersteinrichtung:** Der beim Download erzeugte Einrichtungsschlüssel ist für die Konfiguration erforderlich. Nach Abschluss wird die Einrichtungsseite gesperrt.
- **Schutz der Antworten:** Die PHP-Version speichert Antworten und Anhänge außerhalb der öffentlichen Ordner und prüft Eingaben auch serverseitig.
- **Schutz vor unerwünschten Einsendungen:** Einmalige Sendetoken, Vermeidung doppelter Einsendungen, Begrenzung pro IP-Adresse sowie optional Cloudflare Turnstile.
- **E-Mail-Versand:** Beim Einsatz eines externen SMTP-Servers wird die Kommunikation verschlüsselt und das Zertifikat geprüft.

## Vor der Veröffentlichung prüfen

1. Prüfe, dass sich das Formular über HTTPS öffnen lässt.
2. Bewahre den Einrichtungsschlüssel sicher auf und entferne nach der Einrichtung `setup.php`.
3. Prüfe, dass der Speicherort der Antworten nicht direkt mit einem Webbrowser erreichbar ist.
4. Teste Speicherung, Benachrichtigung und automatische Antwort mit fiktiven Daten. Richte bei Bedarf den Schutz vor unerwünschten Einsendungen ein.
5. Lege Zugriffsrechte, Aufbewahrungsfristen, Lösch- und Sicherungsverfahren für die Antworten fest.

Konkrete Schritte findest du in der [bebilderten Installationsanleitung](docs/INSTALL.de.md).

## Hinweise zum Umgang mit personenbezogenen Daten

- Speicherdateien und Zugangsdaten werden auf dem Server unverschlüsselt gespeichert. Stelle die passenden Zugriffsrechte ein. Es gibt weder eine eigene Verwaltungsoberfläche für Antworten noch eine automatische Löschung nach Ablauf der Aufbewahrungsfrist.
- Hinterlasse keine bearbeiteten Entwürfe im Browser eines gemeinsam genutzten Computers. Deaktiviere die Zwischenspeicherung von Besuchereingaben bei Formularen mit sensiblen Daten.
- Entferne vor dem Import private Metadaten wie Standort oder Urhebername aus Fotos und Logos.
- Dateiformat und Größe von Anhängen werden geprüft, aber es gibt keine Virenprüfung oder Quarantäne. Verzichte bei Bedarf auf Anhänge oder prüfe sie gesondert.
- Im externen API-Modus übernimmt die empfangende Seite die Prüfung, Speicherung und Zugangskontrolle für Antworten.
- Verwende keine echten Antworten oder Zugangsdaten in Fehler- oder Sicherheitsmeldungen.

## Sicherheitsprobleme melden

Allgemeine Fehler kannst du als [Issue](https://github.com/takumi-dev/portable-form-builder/issues) melden. Nutze bei einer Sicherheitslücke auf der [GitHub-Seite Security](https://github.com/takumi-dev/portable-form-builder/security) die Option „Report a vulnerability“, sofern sie verfügbar ist, um vertraulich zu berichten. Andernfalls bitte um einen privaten Kontaktweg, ohne Details in einem öffentlichen Issue zu nennen. Verwende fiktive Daten zur Reproduktion.

## Sicherheitsimplementierung und technische Installationsbedingungen (für Entwickler)

<details>
<summary>Technische Hinweise zu Editor, PHP und externer API</summary>

### Builder

Laden Sie nur vertrauenswürdige Projektdateien. Beim Import werden das v1-Schema, Feld-IDs, geordnete Abhängigkeiten, Bildkodierungen und eingeschränktes CSS validiert. Beschriftungen werden maskiert. Rohes HTML, Ereignisattribute, beliebige Skripte, entfernte Bilder und beliebige Stylesheets sind nicht Teil des Projektformats. Benutzerdefinierte Attribute und Texte müssen dennoch im Kontext der Zielwebsite überprüft werden. Importierte Formulare steuern weder die Ziel-URL ausgehender Anfragen noch Server-Zugangsdaten oder Empfängereinstellungen.

Vom Benutzer bereitgestellte Fotos und Logos behalten ihre ursprünglichen Bytes. Entfernen Sie vor dem Import Standort-, Urheber- und andere private Metadaten. Prüfungen von Bild-Headern sind kein Vertrauensnachweis.

Der Editor speichert den Entwurf automatisch im lokalen Speicher. Die Vorschau benötigt keinen echten Endpunkt. Löschen Sie gespeicherte Entwürfe auf gemeinsam genutzten Geräten. Optionale Entwürfe nutzen den Sitzungsspeicher der Besucher und schließen Dateien, Unterschriften und Wiederholungszeilen aus. Aktivieren Sie keine Entwürfe für sensible Daten; jedes Skript desselben Ursprungs könnte sie lesen. Behandeln Sie exportiertes HTML, JavaScript, Projekt-JSON, Vorlagentexte, Adresswörterbücher und API-URLs als öffentlich. Das exportierte Formular muss von einem sicheren HTTPS-Ursprung bereitgestellt werden. Auf einer öffentlichen, unsicheren HTTP-Seite erscheint ein Hinweis, und Antworten werden nicht entgegengenommen. Dies ersetzt nicht die Konfiguration von HTTPS und vertrauenswürdigem Hosting.

### PHP-Bereitstellung

- HTTPS und ein beschreibbares privates Verzeichnis außerhalb des Dokumentenstammverzeichnisses sind erforderlich. PHP kann eigenständige Host-Aliasse und andere Mandanten nicht erkennen. Prüfen Sie diese vor der Einrichtung. Das übergeordnete Verzeichnis des Dokumentenstammverzeichnisses darf weder für die Gruppe noch für alle beschreibbar sein; das private Verzeichnis darf ausschließlich dem Eigentümer zugänglich sein. Unsichere Pfade müssen zur Ablehnung führen, auch im reinen E-Mail-Modus. Deaktivieren Sie die Anzeige von PHP-Fehlern in der Serverkonfiguration.
- Beim Download wird ein einmaliger Einrichtungsschlüssel erzeugt. Die PHP-Definition enthält dessen SHA-256-Prüfwert. Die Einrichtungsseite erfordert ein passendes Sitzungstoken und einen passenden Schlüssel, bevor die Konfiguration geändert oder eine Test-E-Mail gesendet wird. Eine Konfigurationsdatei schließt die Einrichtung ab. Entfernen Sie setup.php nach erfolgreichem Test. Verwenden Sie kein Verzeichnis mit älterer privater Konfiguration erneut.
- Sitzungscookies, zeitlich begrenzte Einmaltoken, ein Honeypot, eine dateibasierte Begrenzung pro IP und optionales Turnstile schützen den Endpunkt. Automatische Antworten benötigen Turnstile. Turnstile wird serverseitig verifiziert. Verwenden Sie einen auf den vorgesehenen Host beschränkten Site Key. Diese Kontrollen müssen in einer echten Bereitstellung getestet werden. Vertrauen Sie keinen beliebigen Weiterleitungs-Headern.
- PHP validiert Werte unabhängig, ignoriert Antworten in verborgenen und deaktivierten Feldern und berechnet ganzzahlige Summen erneut. SQL-Werte nutzen gebundene Parameter. Behandeln Sie gespeicherte Antworten und CSV als nicht vertrauenswürdig. Importieren Sie CSV in Tabellenkalkulationen als Text. Lokale Dateien enthalten Klartext. Definieren Sie vor der Bereitstellung Regeln für Zugriff, Aufbewahrung, Löschung und Sicherung.
- Hochgeladene Inhalte bleiben nicht vertrauenswürdig, selbst wenn MIME- und Größenprüfungen erfolgreich sind. Binärdateien werden außerhalb des Webstamms aufbewahrt oder als Anhänge gesendet. Es gibt weder Malware-Scan noch Dokumentenbereinigung oder Quarantäne. Deaktivieren Sie Dateieingaben, wenn diese Kontrollen erforderlich sind.
- Webhooks werden serverseitig konfiguriert. Anfragen sind auf HTTPS, öffentliche IPv4-Adressen, festgelegte Adresse, Port 443 und keine Weiterleitungen beschränkt. Blockieren Sie unnötigen ausgehenden Verkehr separat. Verwenden Sie nur einen kontrollierten Empfänger. SMTP ist auf einen öffentlichen IPv4-Host und verifiziertes STARTTLS auf Port 587 oder implizites TLS auf 465 beschränkt. Bei lokaler Zustellung werden SMTP-Zugangsdaten nicht gespeichert. Reply-To ist optional und nur für Administratorbenachrichtigungen vorgesehen. MySQL wird durch den Betreiber konfiguriert. Prüfen Sie vor der Nutzung die Sicherheit der Datenbankverbindung beim Hoster.
- Ein gesperrter Zähler serialisiert die Annahme. Speicherung, Benachrichtigungszustellung und Zähler sind nicht Teil einer einzigen Transaktion. Prüfen Sie delivery.log nach Fehlern. Es gibt keine Warteschlange, keine garantierte exakt einmalige Zustellung und keine automatische Reparatur teilweise geschriebener Datensätze. Testen Sie Prozessunterbrechung und hohe Parallelität, bevor Sie sich auf ein hartes Limit verlassen.
- Namespace und Shadow DOM dienen der visuellen Gestaltung. Isolieren Sie das Formular bei nicht vertrauenswürdigen übergeordneten Seiten auf einem getrennten, gesicherten Ursprung mit geeigneter frame-ancestors-Richtlinie und prüfen Sie das Cookie-Verhalten. Das externe API-Paket überträgt sämtliche Sicherheits- und Autorisierungsaufgaben an seinen Empfänger.

</details>

## Referenzen für die Sicherheitsprüfung

[OWASP CSRF](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · [OWASP Uploads](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [OWASP SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [Turnstile-Validierung](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [PHP-Validierungsfilter](https://www.php.net/manual/de/filter.constants.validation.php)
