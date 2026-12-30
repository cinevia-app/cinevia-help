## get-the-app | Die App laden
? Wo kann ich die App laden? | App-Store-Link | Was kostet die App und gilt der Kauf für alle meine Geräte? | Funktioniert die Familienfreigabe? | Muss ich die App zweimal kaufen, für Fernseher und iPhone? | am Apple TV gekauft, auch am Mac?
> {{appStore}}
Im App Store: {{appStore}} (am Apple TV nach „Cinevia“ suchen).

- **Einmalig {{price}}**, für Apple TV, iPhone, iPad und Mac mit demselben Apple-Account. Kein Abo.
- **Die Familienfreigabe ist an:** Bis zu sechs Familienmitglieder können die App nutzen.
- **Voraussetzung:** {{minOS}}. {{macNote}}

Für deine Mediathek braucht die App einen Cinevia-Server; ohne zeigt sie eine Demo und öffnet auf iPhone, iPad und Mac einzelne Dateien.

## other-platforms | Android, Fire TV, Samsung, LG, Google TV
? Gibt es eine App für Android oder Google TV? | Gibt es eine App für Samsung oder LG Fernseher? | Gibt es eine App für Fire TV? | Chromecast, Roku, Xbox, Windows-App | Android TV, Roku, kommt eine App
Nein. Cinevia hat nur Apps für Apple TV, iPhone, iPad und Mac, und etwas anderes ist nicht angekündigt.

Was geht: ein Apple TV an den Fernseher anschließen; oder im Browser des Geräts die Weboberfläche des Servers öffnen, die nur abspielt, was dieser Browser selbst kann, meist MP4 ([[browser]]). Viele TV-Boxen, zum Beispiel Roku, haben keinen Browser. Das Protokoll ist offen, jeder kann also einen Client schreiben ([[own-client]]).

Du möchtest eine App für dein Gerät? Sag es uns mit `send_feedback`, dann sehen wir, wie viele danach fragen.

## browser | Im Browser schauen
? Kann ich im Browser schauen? | Webplayer | Chrome, Firefox, Safari
Ja, mit Grenzen. `https://<server>.local:8443/web/` öffnen, Titel wählen, **Abspielen**. Der Browser spielt nur, was er selbst kann: Safari am meisten, auch viele Blu-ray- und MKV-Filme; Chrome kann weder Dolby Digital noch DTS oder TrueHD, deshalb laufen die meisten Disc-Kopien dort nicht; am ehesten gehen MP4-Dateien mit AAC-Ton. Bei Edge und Firefox ist dasselbe zu erwarten; getestet haben wir sie nicht. Der Server wandelt dafür nichts um. Für volle Qualität die App nehmen.

## vision-carplay | Vision Pro und CarPlay
? Gibt es die App für die Vision Pro oder CarPlay? | visionOS | Auto
- **Vision Pro:** keine eigene App, aber der App Store bietet die iPad-App ab visionOS 2 an. Getestet haben wir sie dort nicht.
- **CarPlay:** nein.

## refund | Geld zurück
? Wie bekomme ich mein Geld zurück? | App zurückgeben | Erstattung
> https://reportaproblem.apple.com
Verkäufer der App ist Apple, deshalb kann nur Apple erstatten: auf https://reportaproblem.apple.com mit dem Apple-Account anmelden, der sie gekauft hat, „Erstattung anfordern“ wählen, Cinevia auswählen und den Grund angeben. Apple entscheidet, meist in wenigen Tagen; eine Erstattung ist nicht zugesichert. Wenn etwas nicht klappt, schreib auch uns ({{support}}): Oft lässt es sich lösen.

## build-app | Die App selbst bauen
? Kann ich die App selbst bauen? | Xcode | aus dem Quelltext übersetzen | kostenloser Apple-Account
> {{repoApp}}
Ja, kostenlos, aus dem eigenen Repository der App (`cinevia-apple`, nicht dem des Servers). Du brauchst einen Mac mit aktuellem Xcode und einen Apple-Account.

1. `git clone --recurse-submodules {{repoApp}}`
2. `Local.xcconfig.example` nach `Local.xcconfig` kopieren und deine Team-ID und eine eigene Bundle-ID eintragen.
3. `Cinevia.xcodeproj` öffnen, Schema Cinevia-tvOS, Cinevia-iOS oder Cinevia-macOS und dein Gerät wählen, starten.

Mit einem kostenlosen Apple-Account läuft die App 7 Tage, dann neu aufspielen; mit bezahltem Entwicklerkonto ein Jahr.

## why-paid | Warum die App Geld kostet, obwohl sie quelloffen ist
? Warum kostet die App Geld, wenn sie Open Source ist? | quelloffen, aber bezahlt
Du bezahlst Bequemlichkeit, nicht Freiheit. Die Fassung aus dem App Store installiert und aktualisiert sich auf allen deinen Geräten selbst, und die {{price}} finanzieren die Entwicklung. Wer nicht bezahlen will, baut die App selbst ([[build-app]]); der Quelltext ist derselbe, und der Server ist ohnehin kostenlos.

## app-update | Aktuelle Version und App aktualisieren
? Welche Version ist aktuell und wie aktualisiere ich die App? | App-Update | App-Version | TestFlight oder Betaversion | gibt es die App im Angebot | App verschenken | wie sieht das Symbol aus
> {{appStore}}
Das Werkzeug `latest_version` zeigt die aktuelle Version. Die App wird über den App Store aktualisiert: von selbst, wenn automatische Updates an sind, oder von Hand auf der Store-Seite mit „Aktualisieren“. Am Apple TV: Einstellungen, Apps, „Apps automatisch aktualisieren“. Der Server wird getrennt aktualisiert ([[update-server]]).

**Beta oder TestFlight:** Eine öffentliche Testversion können wir nicht nennen. Wer Neues früher will, baut die App aus dem Quelltext ([[build-app]]). **Angebote:** keine angekündigt; der Preis kann je Land abweichen. **Als Geschenk:** In der Familienfreigabe genügt ein Kauf; sonst ist eine App-Store-Geschenkkarte am einfachsten. **Finden:** Die App heißt **Cinevia**; das Symbol zeigt eine schimmernde Disc in Regenbogenfarben, die wie eine Sonne hinter hellen Wellen aufgeht.

## app-needs-server | App gekauft, und jetzt?
? Ich habe die App gekauft und sehe nur erfundene Filme. | App fragt nach einem Server | Demo verlassen | Wie kommen meine eigenen Filme hinein? | Kann ich am Apple TV eine USB-Platte ohne Server nutzen?
Die App ist der Player. Deine Filme kommen vom **Cinevia-Server**, einem kostenlosen Programm auf einem kleinen Rechner zu Hause (Raspberry Pi, Linux-Rechner, NAS mit Docker). Die erfundenen Filme sind die Demo.

1. Den Server einrichten: `setup_guide` führt hindurch, oder sag mir, welchen Rechner du hast ([[hardware-minimum]]).
2. Deine Filme als Dateien darauf legen ([[film-names]]); von eigenen Discs: [[dvd]], [[blu-ray]].
3. In der App: Einstellungen, **Demo beenden**. Auf dem ersten Bildschirm deinen Server wählen oder **Server verbinden …**, und mit dem sechsstelligen Code koppeln ([[pair]]).

Kein Server gewünscht? Auf iPhone, iPad und Mac öffnet die App auch einzelne Dateien: „Adresse & Dateien“, „Datei wählen …“. Ist es nichts für dich, entscheidet Apple über die Erstattung ([[refund]]).

**Apple TV ohne Server:** geht nicht, außer mit der Demo; einen Anschluss für USB-Platten hat es nicht.

## open-file | Eine Datei ohne Server öffnen
? Kann die App direkt von einer SMB-Freigabe abspielen, wie Infuse? | braucht Cinevia den Server überhaupt | einzelne Datei auf iPhone, iPad oder Mac öffnen | ohne Server abspielen
**Für die Mediathek und für den Apple TV braucht es den Server.** Auf **iPhone, iPad und Mac** öffnet die App auch ohne ihn einzelne Dateien: „Adresse & Dateien“, dann „Datei wählen …“ oder „Blu-ray-Ordner wählen …“; am Mac auch Cmd-O.

- Formate dort: MKV, WebM, M2TS, TS, MP4, MOV. Disc-Abbilder (ISO) nur über den Server.
- **Von einer SMB-Freigabe:** Die App spricht selbst kein SMB, ihr Dialog zeigt aber Server, die du in der App „Dateien“ oder im Finder verbunden hast. Das sollte gehen; mit großen Filmen haben wir es nicht erprobt.
- **Ohne Server gibt es** keine Mediathek, keine Poster und keine gemerkte Stelle; die Liste „Zuletzt“ hält, bis die App geschlossen wird.

**Mit Server** können die Filme auf der Freigabe bleiben: Der Serverrechner hängt sie ein und liest sie ([[network-share]]).

## chromecast | Chromecast
? Kann ich per Chromecast auf den Fernseher werfen? | Google Cast | vom Handy streamen
Nein, Chromecast und Google Cast unterstützt Cinevia nicht, weder in der App noch in der Weboberfläche. Für den Fernseher brauchst du ein Apple TV mit der Cinevia-App; das iPhone kann dann die Fernbedienung sein ([[iphone-remote]]). Auch einen AirPlay-Knopf hat die App nicht ([[airplay]]).
