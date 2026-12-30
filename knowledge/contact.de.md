## report-bug | Einen Fehler melden
? Wie melde ich einen Fehler? | etwas geht nicht | Fehlerbericht | Issue | sagen, was mich stört, Kritik, Beschwerde
> {{issues}} | {{repoApp}}/issues
**Am einfachsten gleich hier.** Sag mir, was du getan hast, was passiert ist, was du erwartet hast, dazu Versionen und Gerät. Ich schreibe einen kurzen Text, du liest ihn, und erst nach deinem Ja schicke ich ihn mit `send_feedback` an die Entwickler. Kein Konto nötig; du bekommst eine Eingangsnummer.

**Auf GitHub** (öffentlich, Konto nötig, dort bekommst du Antworten): Server {{issues}}, App {{repoApp}}/issues. Am Server schreibt `sudo cinevia-server diagnose --report` einen fertigen Text ohne Tokens, Benutzernamen, Rechnername und Adressen; Filmtitel können darin stehen, also vorher lesen.

**Per E-Mail:** {{support}}. Sicherheitslücken: [[report-vulnerability]].

## suggest-idea | Eine Verbesserung vorschlagen
? Ich habe einen Verbesserungsvorschlag, wo gebe ich ihn ab? | Funktionswunsch | Bitte gib den Entwicklern weiter, dass ich mir eine Android-App wünsche. | Ich finde die Suche schlecht, wem sage ich das?
> {{discussions}}
**Sag es mir:** Welches Problem soll es lösen, und was wünschst du dir? Ich schreibe es auf, zeige dir den Text und schicke ihn nach deinem Ja mit `send_feedback`. Das zählt genauso wie jeder andere Weg.

Möchtest du mit anderen darüber reden oder es verfolgen: {{discussions}} (GitHub-Konto nötig, Deutsch oder Englisch). Wir lesen jeden Wunsch, versprechen aber keine Umsetzung und keinen Termin.

## reach-human | Einen Menschen erreichen, auch ohne GitHub-Konto
? Ich habe kein GitHub-Konto, wie erreiche ich euch? | Wie bekomme ich Hilfe von einem Menschen und wie schnell? | Support | Telefon
**E-Mail: {{support}}**, Antwort meist innerhalb weniger Werktage. Bitte dazuschreiben: was nicht geht, Server- und App-Version, Gerät und möglichst die Ausgabe von `sudo cinevia-server diagnose --report`. Keine Passwörter, Tokens oder Codes.

Telefonischen Support und eine garantierte Antwortzeit gibt es nicht. Für eine schnelle Nachricht ohne Konto gibt es `send_feedback`; hinterlässt du eine E-Mail-Adresse, können wir zurückschreiben. Öffentlich: {{discussions}}.

## known-problem | Ist mein Problem schon bekannt?
? Ist mein Problem schon bekannt? | bekannte Fehler | Issues durchsuchen
> {{issues}} | {{repoApp}}/issues
1. Beschreib es mir; viele Probleme löst `troubleshoot`.
2. Gemeldete Probleme (Lesen geht ohne Konto): Server {{issues}}, App {{repoApp}}/issues. Mit einem Wort aus der Meldung suchen; auch unter „Closed“ schauen, oft ist es in einer neueren Version behoben.
3. Versionshinweise: `latest_version`.

Findest du nichts, melde es ([[report-bug]]). Diese Hilfe kann die Liste auf GitHub nicht für dich durchsuchen.

## support-us | Cinevia bewerten und unterstützen
? Mir gefällt Cinevia, wo kann ich es bewerten oder unterstützen? | spenden | Rezension | Stern
> {{appStore}} | {{repo}}
Danke! Das hilft:

- **Eine Rezension im App Store:** {{appStore}}, „Rezension verfassen“.
- **Ein Stern auf GitHub** und Weitersagen: {{repo}}.
- **Der Kauf der App** finanziert die Entwicklung; ein Spendenkonto gibt es nicht.
- **Meldungen und Ideen,** auch Lob: Ich gebe es gern mit `send_feedback` weiter.

## gave-up | Du hast die Installation abgebrochen
? Ich habe die Installation abgebrochen, weil sie zu kompliziert war, wem sage ich das? | zu schwierig | frustriert
Sag es mir, das ist besonders wertvoll: **Bei welchem Schritt** war Schluss, und was war unklar? Ich schreibe es in ein, zwei Sätzen auf und schicke es nach deinem Ja mit `send_feedback`.

Möchtest du es noch einmal versuchen: Nenn mir die letzte Meldung auf dem Bildschirm, und wir machen dort weiter. Oft wird es leichter mit einem Raspberry Pi und dem geführten Weg ([[first-time-linux]]) oder wenn cinevia-setup die Schritte am Rechner übernimmt ([[which-mcp]]). Alles rückgängig machen: [[uninstall]].

## contribute | Mitentwickeln
? Wie kann ich mitentwickeln? | Pull Request | Pull Requests mit KI, brauche ich Hardware zum Testen | übersetzen | aus dem Quelltext bauen
> {{repo}}/blob/main/CONTRIBUTING.md
- **Code, Server und Protokoll** (Swift 6): `git clone {{repo}}`, `swift build && swift test`, unter Linux auch `libsqlite3-dev`. Pull Request: ein Thema, mit Tests, `git commit -s`, immer nur einer zugleich offen. Server-Hardware und Discs sind nicht nötig: Tests, die Disc-Abbilder brauchen, werden übersprungen. Bei Größerem vorher in den Diskussionen fragen.
- **Apps:** {{repoApp}}, mit einem Mac und aktuellem Xcode ([[build-app]]); das meiste geht im Simulator, Änderungen an der Wiedergabe müssen auf einem echten Gerät geprüft werden.
- **Mit KI geschrieben? Willkommen,** mit Regeln: im Formular angeben, Testlauf mit Ausgabe beilegen, keine Massenänderungen, Rückfragen beantwortet ein Mensch.
- **Ohne Programmieren:** Fehler melden, mit deiner Hardware testen (NAS!), Anleitungen verbessern, Erfahrungen mit Discs in {{repoDiscs}}.
- **Übersetzungen:** Für weitere Sprachen gibt es noch keinen fertigen Ablauf; frag in den Diskussionen.

Nicht angenommen werden: Entschlüsselung, Schlüssel, Telemetrie, Code unter GPL, echte Filminhalte.

**Ausprobieren ohne eigene Discs:** `swift build && swift test` braucht keine; Tests, die Disc-Abbilder brauchen, werden übersprungen. Die App hat eine Demo mit erfundenen Titeln.

## own-client | Einen eigenen Client schreiben
? Kann ich einen eigenen Client für Cinevia schreiben? | API | Protokoll | OpenAPI | Android-Client | eigene Weboberfläche, CORS
> {{repo}}/blob/main/docs/third-party-clients.md
Ja, ausdrücklich. Das Protokoll ist offen (Apache-2.0) und beschrieben: `protocol/openapi.yaml` und die Anleitung `docs/third-party-clients.md` in {{repo}}. Kurz: den Server per Bonjour finden, mit Code koppeln, Token bekommen, REST unter `/api/v2`, Filme mit Range-Anfragen abrufen.

Es gibt drei Stufen: A Wiedergabe, B steuerbar, C Pflege, mit einem Prüfprogramm dafür. Ein fertiges Beispiel ist die Weboberfläche in `clients/reference-web`. „Für Cinevia“ darfst du sagen, die App braucht aber einen eigenen Namen und ein eigenes Symbol. Möchtest du genannt werden, eröffne ein Issue mit dem Prüfbericht.

**Eine eigene Webseite (CORS):** Andere Herkunft erlaubt der Server nur, wenn du sie nennst: `"corsOrigins": ["https://meine-seite.lan:3000"]` in `/etc/cinevia/configuration.json`, dann neu starten. Die Seite schickt ihr Token im Kopf `Authorization`; Cookies gibt es nicht.

## commercial-use | Gewerblich oder im Verein
? Darf ich Cinevia gewerblich oder im Verein einsetzen? | Firma | Schule | Hotel | öffentliche Vorführung
**Die Software: ja.** Apache-2.0 erlaubt die Nutzung zu jedem Zweck, auch gewerblich, ohne Gebühr; beim Weitergeben die Lizenztexte beilegen. Für die App aus dem App Store gelten Apples Bedingungen.

**Die Filme sind etwas anderes:** Gekaufte Discs sind im Allgemeinen fürs private Anschauen lizenziert. Öffentliches Vorführen, im Verein, in Schule oder Hotel, braucht meist die Erlaubnis des Rechteinhabers oder eine Vorführlizenz (in Deutschland zum Beispiel über MPLC). Das klärt Cinevia nicht, und dies ist keine Rechtsberatung.

## press | Pressemappe
? Wo finde ich eine Pressemappe? | Logo | Pressekontakt | Bilder für einen Artikel
> {{website}} | https://github.com/cinevia-app
Eine eigene Pressemappe gibt es noch nicht. Material: Bilder und Fakten auf {{website}} und der App-Store-Seite, Logos unter https://github.com/cinevia-app (dürfen auf Cinevia hinweisen, aber kein eigenes Produkt kennzeichnen). Kontakt für Fragen und Interviews: {{support}}, {{company}}, Heilbronn.

Kurz: Cinevia ist ein quelloffener Heimkino-Server mit Apps für Apple TV, iPhone, iPad und Mac, der eigene Discs in Originalqualität abspielt; Server kostenlos, App einmalig {{price}}.
