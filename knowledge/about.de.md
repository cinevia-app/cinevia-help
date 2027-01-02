## what-is-cinevia | Was Cinevia ist
? Was ist Cinevia? | Was ist das für eine Lösung? | Was kann Cinevia? | Überblick | Was macht Cinevia? | Was ist Cinevia und was macht es? | kurz erklären | im MCP-Verzeichnis gefunden | warum nicht einfach eine Festplatte an den Fernseher stecken?
Cinevia ist ein Heimkino für Filme, die dir gehören. Es besteht aus zwei Teilen:

- **Einem kleinen Server** zu Hause (Raspberry Pi 4 oder 5, NAS mit Docker oder ein beliebiger Linux-Rechner). Er liest deine Filmdateien, erkennt sie und liefert sie unverändert aus. Kostenlos und quelloffen.
- **Apps** für Apple TV, iPhone, iPad und Mac, die sie in voller Qualität abspielen: 4K, HDR, Dolby Vision, Kapitel, Tonspuren und Untertitel (DTS-HD und TrueHD mit Einschränkung: [[sound-formats]]). Einmalig {{price}} im App Store.

Es spielt Disc-Abbilder (DVD, Blu-ray, 4K UHD), MKV, MP4 und mehr. Kein Konto, kein Abo, keine Werbung, keine Cloud; es läuft ohne Internet. Bedienen kannst du es von Hand oder, wenn du magst, über einen KI-Assistenten per MCP.

**Besser als eine Platte am Fernseher?** Schaust du allein an einem Fernseher, der deine Dateien abspielt, genügt die Platte. Cinevia bringt Poster und Beschreibungen, Weiterschauen auf jedem Gerät, ein Profil je Person, eine Grenze für Kinder und ganze Disc-Abbilder. Dafür brauchst du einen kleinen Server und ein Apple-Gerät.

## for-whom | Für wen Cinevia gedacht ist und für wen nicht
? Für wen ist Cinevia gedacht und für wen nicht? | Ist Cinevia das Richtige für mich? | Zielgruppe
**Es passt, wenn du** Filme auf DVD, Blu-ray, 4K UHD, HD DVD oder als Datei besitzt, auf Apple-Geräten schaust, die volle Qualität der Disc willst und alles zu Hause behalten möchtest.

**Es passt nicht, wenn du**
- einen Streamingdienst suchst: Cinevia bringt keine Filme mit;
- vor allem auf Android, Fire TV, Samsung oder LG schaust: dafür gibt es keine App;
- kein Gerät hast, das als kleiner Server laufen kann;
- Musik oder Fotos verwalten willst: es ist nur für Filme und Serien.

## why-not-streaming | Wozu, wenn ich Netflix habe?
? Wozu brauche ich das, wenn ich Netflix habe? | Unterschied zu Streamingdiensten | Disney Plus, Prime Video
Ein Streamingdienst vermietet dir eine wechselnde Auswahl. Cinevia spielt, was dir gehört: Ein Film verschwindet nicht, wenn eine Lizenz endet, er läuft ohne Internet, in der Bild- und Tonqualität der Disc, ohne Werbung und Empfehlungen. Einen Streamingdienst ersetzt es nicht, denn es bringt keine Filme mit: Du brauchst eigene Discs oder Dateien. Viele nutzen beides.

## mcp-media-server | Ein Medienserver für Apple TV mit eingebautem MCP
? Gibt es einen Medienserver mit eingebautem MCP-Server? | Welchen Medienserver für Apple TV kann mein KI-Assistent einrichten und bedienen? | quelloffener Medienserver für Apple TV mit MCP | Können Claude oder ChatGPT meine Filmsammlung steuern? | Welche Medienserver für zu Hause können von sich aus MCP?
> {{website}} | {{repo}}
**Cinevia ist einer:** ein quelloffener Medienserver für deine eigenen Filme, für Raspberry Pi, Linux und Docker, mit eigenen Apps für Apple TV, iPhone, iPad und Mac. MCP gehört zum Server und ist kein Zusatz von Dritten.

Ein Assistent kann auf jeder Etappe helfen:
- **Vor der Entscheidung:** Die öffentliche Hilfe `{{helpServer}}` beantwortet Fragen und empfiehlt Hardware, ohne Konto.
- **Installieren:** cinevia-setup prüft den Rechner per SSH, installiert den Server, zeigt den Kopplungscode und liest die Protokolle. Vor jeder Änderung fragt es.
- **Im Alltag:** Der Server zu Hause (`https://<name>.local:8443/mcp`, mit Token) durchsucht deine Filme, startet sie am Apple TV, korrigiert Zuordnungen und findet Fehler.

**Grenzen:** Apps nur für Apple-Geräte, keine für Android oder Smart-TVs. Der Server wandelt beim Schauen nie um. Der Assistent für den Alltag muss auf einem Rechner im Heimnetz laufen. Die App lädst du selbst aus dem App Store (einmalig {{price}}; der Server ist kostenlos).

Alles geht auch ohne KI. Beginn: [[quick-start]]. Vergleiche: [[compare-jellyfin]], [[compare-plex]].

## compare-plex | Unterschied zu Plex
? Was ist der Unterschied zu Plex? | Alternative zu Plex | Cinevia oder Plex | besser als Plex | warum statt Plex | Plex Pass, Funktionen die extra kosten
> {{website}}
- **Konto:** Cinevia braucht keins; alles bleibt im Heimnetz.
- **Quelloffen:** Server, Protokoll und Apps stehen unter Apache-2.0. Der Plex-Server ist nicht quelloffen.
- **Umwandeln:** Der Cinevia-Server wandelt beim Schauen nie um; die App spielt das Original. Darum reicht ein Raspberry Pi. Plex kann während der Wiedergabe umwandeln und erreicht dadurch mehr Gerätearten.
- **Disc-Abbilder:** Cinevia spielt Blu-ray- und 4K-Abbilder (ISO) direkt, mit Kapiteln. DVD-Abbilder spielt der Mac direkt; für Apple TV, iPhone und iPad macht der Umwandler einmal eine Kopie.
- **Geräte:** Cinevia hat nur Apps für Apple-Geräte, Plex für fast jede Plattform. Plex verwaltet auch Musik und Fotos.

Brauchst du viele Plattformen oder teilst mit vielen Leuten, ist Plex die bessere Wahl. Cinevia ist für eigene Discs in voller Qualität auf Apple-Geräten. Aktuelle Funktionen und Preise von Plex stehen auf dessen Webseite.

**Keine Bezahl-Zusätze:** So etwas wie einen Plex Pass gibt es nicht. Server kostenlos, App einmalig {{price}}, alle Funktionen enthalten.

## compare-jellyfin | Unterschied zu Jellyfin und Emby
? Was ist der Unterschied zu Jellyfin oder Emby? | Alternative zu Jellyfin | Emby | Cinevia-App mit meinem Jellyfin-Server verbinden
Jellyfin ist wie Cinevia ein freier, quelloffener Server ohne Konto. Unterschiede:

- Jellyfin kann während der Wiedergabe umwandeln, läuft auf vielen Plattformen, auch Fernsehern und Android, und verwaltet auch Musik und Fernsehen. Cinevia wandelt beim Schauen nie um und hat nur Apps für Apple-Geräte.
- Cinevia unterstützt Disc-Abbilder (ISO von DVD, Blu-ray, 4K UHD) offiziell; bei Jellyfin sollen sie gehen, sind aber nicht offiziell unterstützt. Dafür unterstützt Jellyfin entpackte DVD- und Blu-ray-Ordner.
- In Cinevia siehst du zu jeder Zuordnung die Begründung und kannst sie korrigieren.
- Cinevia lässt sich auf Wunsch zu großen Teilen über einen Assistenten per MCP bedienen.

Emby ist im Umfang ähnlich wie Jellyfin, in den aktuellen Versionen aber nicht quelloffen. Einen geprüften Vergleich Funktion für Funktion haben wir nicht; den aktuellen Stand zeigen deren Webseiten. Beide können neben Cinevia denselben Filmordner nutzen.

**Die Cinevia-App arbeitet nur mit einem Cinevia-Server,** nicht mit einem Jellyfin-, Emby- oder Plex-Server. Umziehen: [[plex-library]].

## compare-infuse | Unterschied zu Infuse
? Was ist der Unterschied zu Infuse? | Alternative zu Infuse | Brauche ich Infuse noch? | Ich habe schon Infuse, wozu ein Server | Kann Infuse vom Cinevia-Server abspielen?
Infuse ist ein Abspieler für Apple-Geräte, der aus vielen Quellen liest (Netzlaufwerke, Plex, Jellyfin, Cloud) und keinen eigenen Server braucht. Cinevia ist Server **und** App, die zusammengehören: Der Server führt Zuordnung, Fortschritt und Merkliste für alle Geräte, prüft Dateien auf Schäden und wandelt DVDs für das Apple TV einmal um. Alles ist quelloffen, die App kostet einmalig {{price}}.

Auch Infuse spielt Disc-Abbilder, DVDs sogar ohne Umwandlung, und gleicht in der kostenpflichtigen Pro-Version den Fortschritt über iCloud ab. Es ist bequemer, wenn du nur Dateien von einem Netzlaufwerk öffnen willst. Cinevia liest nicht aus Plex, Jellyfin oder Cloudspeichern. Infuse kann nicht direkt von einem Cinevia-Server abspielen, beide können aber denselben Filmordner nutzen.

Der Server lohnt sich also nur zusammen mit der Cinevia-App (oder seiner Weboberfläche im Browser), nicht als Ergänzung zu Infuse.

## brings-no-content | Bringt Cinevia Filme mit?
? Kann Cinevia Filme streamen oder verkaufen, liefert es Inhalte mit? | Sind Filme enthalten?
Nein. Cinevia verkauft, vermietet und streamt keine Filme und verlinkt auch keine. Es spielt die Filme, die du auf deine eigene Platte legst. Zum Ausprobieren ohne eigene Filme hat die App eine Demo mit erfundenen Titeln und kurzen Testclips.

## cost | Was Cinevia kostet
? Was kostet Cinevia insgesamt, einmalig und laufend? | Gibt es ein Abo, Werbung oder In-App-Käufe? | Preis | Ist es kostenlos?
> {{appStore}}
- **App:** einmalig {{price}} für Apple TV, iPhone, iPad und Mac zusammen. Kein Abo, keine In-App-Käufe, keine Werbung. Die Familienfreigabe ist an. In anderen Ländern kann der Preis abweichen. {{macNote}}
- **Server, Umwandler, Einrichtungshilfe:** kostenlos.
- **Laufende Kosten:** keine an uns; nur der Strom für deinen Server.
- **Von dir:** ein Rechner für den Server und eine Platte (siehe [[hardware-minimum]]), für Discs ein Laufwerk. MakeMKV, ein verbreitetes Programm für Blu-rays, ist ein eigenes Produkt mit eigenem Preis.

Die App kannst du auch kostenlos selbst aus dem Quelltext bauen.

## account-internet | Konto und Internet
? Brauche ich ein Konto? | Brauche ich Internet? | Funktioniert es offline? | Registrierung | Brauche ich ein Konto mit E-Mail und Passwort? | funktioniert ohne Internet | Router hat kein Internet
**Kein Konto.** Geräte werden einmal mit deinem eigenen Server gekoppelt; Benutzernamen und Passwörter gibt es nicht. Außerhalb von Cinevia brauchst du einen Apple-Account, um die App zu kaufen, und für Poster von TMDB ein kostenloses TMDB-Konto.

**Internet** brauchst du zum Installieren, für Poster und Beschreibungen und für Updates. Zu Hause schauen geht ohne. Nachschlagen und Update-Prüfung lassen sich in der Konfigurationsdatei des Servers abschalten ([[outgoing-connections]]).

## open-source | Quelloffen und Lizenz
? Ist es Open Source, unter welcher Lizenz? | Wo ist der Quelltext? | Wo ist die Webseite? | GitHub
> {{website}} | {{repo}} | {{repoApp}}
Ja, alles steht unter Apache-2.0: Server und Protokoll ({{repo}}), Apps ({{repoApp}}), Einrichtungshilfe ({{repoSetup}}) und die Anleitung für Discs ({{repoDiscs}}). Du darfst den Code nutzen, ändern und weitergeben. Am Namen „Cinevia“ und am Logo gibt die Lizenz kein Recht: Eine eigene Fassung braucht einen eigenen Namen und ein eigenes Symbol. Webseite: {{website}}

## who-makes-it | Wer dahintersteckt und was passiert, wenn es endet
? Wer steckt dahinter? | Wer ist der Hersteller? | Was passiert, wenn der Hersteller aufhört? | Wie lange wird es weiterentwickelt? | Firma oder Hobbyprojekt | Entwickler, Hersteller | wer liest mein Feedback | Wie viele Leute nutzen Cinevia, wie finanziert es sich?
> {{repo}}
Cinevia kommt von der **{{company}}** in Heilbronn. Eine Zusage über eine feste Dauer der Entwicklung gibt es nicht. Was dich schützt, falls sie einmal endet:

- Deine Filme bleiben gewöhnliche Dateien auf deiner Platte; Cinevia schließt sie nie ein.
- Server und App laufen weiter: Sie brauchen keinen Dienst von uns, kein Konto und keine Lizenzprüfung.
- Der Quelltext ist offen; jeder darf ihn unter anderem Namen fortführen.

**Geld und Nutzer:** Der Preis der App bezahlt die Entwicklung; es gibt keine Werbung und keinen Datenverkauf. Wie viele Leute Cinevia nutzen, wissen wir nicht, denn weder App noch Server melden etwas.

## languages | Sprachen
? Welche Sprachen kann Cinevia? | Gibt es Cinevia auf Deutsch? | Französisch, Spanisch
Die App spricht ab Version {{timesApp}} **alle 24 Amtssprachen der EU**, darunter Deutsch, Englisch, Französisch, Spanisch, Italienisch und Polnisch; ältere Versionen nur Deutsch und Englisch. Sie folgt der Sprache des Geräts. Weboberfläche und Assistenten-Werkzeuge gibt es auf **Deutsch und Englisch**; die Weboberfläche hat oben einen Umschalter. Auch Beschreibungen und Genres der Filme kommen nur auf Deutsch oder Englisch. Tonspuren und Untertitel deiner Filme funktionieren in jeder Sprache.

## try-demo | Ausprobieren
? Kann ich es vorher ausprobieren? | Gibt es eine Demo oder Testversion? | Gibt es Bilder oder ein Video davon?
> {{appStore}} | {{website}}
Die App hat eine Demo, die keinen Server braucht, nur ein Apple-Gerät mit {{minOS}}: auf dem ersten Bildschirm **Demo ansehen** wählen. Sie zeigt erfundene Titel und kurze Testclips, auch in 4K HDR. Beenden in den Einstellungen mit „Demo beenden“. Eine eigene kostenlose Testversion gibt es nicht; die App kostet {{price}}.

Der **Server ist kostenlos**, du kannst ihn also erst ganz ausprobieren und deine Mediathek im Browser ansehen. Bilder gibt es auf der App-Store-Seite und auf {{website}}.

## cannot-do | Was Cinevia nicht kann
? Was kann Cinevia nicht? | Einschränkungen | fehlende Funktionen | Nachteile | Netflix und Disney+ in einer Oberfläche | Trakt, Kodi-Add-on | Gesehen-Status aus Infuse übernehmen
Ehrlich gesagt gibt es heute:

- keine App für Android, Fire TV, Samsung oder LG;
- kein Herunterladen zum Offline-Schauen, keinen AirPlay-Knopf;
- keine Disc-Menüs: Der Hauptfilm startet direkt;
- kein AV1 und kein VC-1 mit Halbbildern; DTS-HD und TrueHD spielen nur über ihren Kern oder eine Dolby-Spur vom Umwandler (siehe [[sound-formats]]);
- kein Umwandeln beim Schauen: Was ein Gerät nicht spielen kann, muss vorher umgewandelt oder auf einem anderen Gerät geschaut werden;
- keine eigenen Sammlungen oder Playlists, nur die Merkliste;
- keine eigenen Poster, keine Übernahme von NFO-Dateien;
- keine Musik, Fotos, kein Live-TV und keine Aufnahmen (keine TV-Karte);
- keine Streamingdienste in der Oberfläche (Netflix, Disney+), kein Herunterladen von Filmen (Radarr, Torrents), keine Trailer vor dem Film;
- kein Chromecast, keine Verbindung mit Home Assistant oder Trakt;
- kein Entschlüsseln von Discs: Das ist ein eigener Schritt mit anderen Programmen.

Fehlt dir etwas, sag es uns mit `send_feedback`.

**Nicht mit anderen Programmen verbunden:** kein Trakt, kein Kodi-Add-on, keine Übernahme des Gesehen-Status aus Infuse, Plex oder anderen. Kodi kann denselben Filmordner neben Cinevia lesen, aber nicht vom Cinevia-Server abspielen; für Infuse gilt dasselbe.

## news | Was neu ist
? Was ist neu in der aktuellen Version? | Änderungen | Versionshinweise
> {{serverReleases}} | {{appStore}}
Das Werkzeug `latest_version` zeigt die gerade veröffentlichten Versionen mit Hinweisen.

- **Server 2.1:** findet beschädigte Dateien, erkennt HD-DVD-Abbilder, hält Bild und Ton bei UHD-Discs zusammen.
- **Server {{awayServer}}** (vielleicht noch nicht veröffentlicht): unterwegs schauen per Einladung, Filme über einen Assistenten starten und steuern.
- **App {{remoteApp}}** (vielleicht noch nicht veröffentlicht): VC-1, iPhone und iPad als Fernbedienung, Pause beim Verlassen der App.

## roadmap | Was geplant ist
? Was ist geplant? | Fahrplan | Kommt eine Android-App? | künftige Funktionen
> {{discussions}}
Einen öffentlichen Fahrplan gibt es nicht, und wir versprechen keine Termine. Fertige, noch nicht veröffentlichte Änderungen stehen im Changelog unter „unreleased“. Wünsche zählen: Schick deinen mit `send_feedback` oder schreib in die Diskussionen. Eine Android-App ist nicht angekündigt; das Protokoll ist offen, andere können also einen Client schreiben.

## what-is-mcp | Was MCP ist und ob ich KI brauche
? Was heißt MCP und brauche ich eine KI für Cinevia? | Muss ich einen Assistenten nutzen?
**Nein, du brauchst keine KI.** Alles geht in der App und im Browser.

MCP (Model Context Protocol) ist ein offener Standard, über den ein KI-Assistent wie Claude Programme bedienen kann. Damit kannst du fragen „Welche meiner Filme sind in 4K?“ oder sagen „Starte den Film im Wohnzimmer“. Es ist ein Angebot; ohne Token hat kein Assistent Zugriff auf deinen Server.

## small-collection | Lohnt es sich bei einer kleinen Sammlung?
? Lohnt sich das für 30 Filme? | kleine Sammlung | Aufwand | Ich habe keine Ahnung von Technik, schaffe ich das?
Es arbeitet mit 30 Filmen genauso wie mit 3000. Entscheidend ist der Aufwand:

- **Einmal einrichten:** nach Anleitung etwa zehn Minuten, beim ersten Mal eher ein Abend. Du kopierst Befehle in ein Terminalfenster; programmieren musst du nicht. Durch die Einrichtung führt `setup_guide` Schritt für Schritt, und wenn du hängst, hilft `troubleshoot` mit der genauen Meldung.
- **Jede Disc einmal einlesen:** einlegen, warten, wechseln. Eine DVD braucht grob eine halbe Stunde, eine Blu-ray oft eine Stunde oder mehr, je nach Laufwerk. Das ist der größte Teil der Arbeit.
- **Kosten:** ein kleiner oder vorhandener Rechner, eine Platte, die App ([[total-cost]]).

Es lohnt sich, wenn du deine Filme immer wieder schaust und keine Discs mehr suchen willst. Bei drei Filmen im Jahr macht der Disc-Player weniger Arbeit. Ausprobieren kostet nichts: Die Demo in der App braucht keinen Server, und der Server ist kostenlos ([[try-demo]]).

## large-library | Große Sammlungen und Grenzen
? Wie viele Filme schafft Cinevia? | sehr große Mediathek, tausende Discs, hält Cinevia das aus, wird das zäh oder langsam | Höchstzahl an Filmen, Profilen oder Geräten | Tempo bei großer Sammlung
Es gibt **keine feste Obergrenze** für Filme, Profile, gekoppelte Geräte oder Token.

- **Gemessen auf einem Mac:** 10.013 Titel, 30 Minuten mit zwei Streams, kein Fehler; Listen antworten in wenigen Millisekunden. Einen Raspberry Pi schätzen wir auf vier- bis sechsmal langsamer, das bleibt deutlich unter einer Zehntelsekunde je Liste.
- **Im echten Betrieb auf einem Raspberry Pi:** rund 700 Titel. Mehrere Tausend auf einem Pi haben wir nicht über längere Zeit erprobt.
- **Erstes Einlesen in die Mediathek:** einige Tausend Filme dauern Minuten ([[first-scan]]).
- **Die wirklichen Grenzen:** Speicherplatz ([[storage-size]]) und deine Zeit. Eine Disc auszulesen dauert grob eine halbe bis über eine Stunde; 1000 Discs sind Hunderte Stunden, fang also mit den Lieblingsfilmen an.
- **Gleichzeitig schauen:** drei Streams sind auf einem Pi 5 gemessen ([[device-limit]]).

## maturity | Wie ausgereift Cinevia ist
? Wie ausgereift ist Cinevia? | stabil | seit wann gibt es das | Wer benutzt es täglich?
Es ist jung. Der Server wurde am 17. Dezember 2026 zum ersten Mal veröffentlicht und hatte seitdem mehrere Versionen; die App 1.0 erschien am 24. Dezember 2026. Die aktuellen Versionen nennt das Werkzeug `latest_version`.

Die Entwickler nutzen es mit ihrer eigenen Sammlung (wie oft, halten wir nicht fest) an einem Raspberry Pi mit Apple TV, iPhone, iPad und Mac; auf diesen Geräten wird es auch getestet. Zahlen über andere Nutzer haben wir nicht, weil weder Server noch App etwas melden. Rechne mit Ecken und Kanten auf Geräten, die wir nicht haben, zum Beispiel NAS-Systemen und älteren Apple TVs.

Dein Risiko ist klein: Cinevia ändert deine Filmdateien nie, und alles ist quelloffen. Halte eine Sicherung des Katalogs ([[backup]]).
