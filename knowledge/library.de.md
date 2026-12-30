## correct-match | Eine falsche Zuordnung korrigieren
? Ein Film wurde falsch erkannt, wie korrigiere ich das? | falsches Poster | Zuordnung ändern | falsches Cover, falscher Titel, bleibt die Korrektur | Neuverfilmung statt Original erkannt
- **In der App:** Film öffnen, **Zuordnung ändern**, suchen, den richtigen wählen. Stimmt der Vorschlag, ist aber noch unbestätigt: „Zuordnung bestätigen“.
- **Dauerhaft über den Dateinamen:** die TMDB-Nummer hineinschreiben, `Film (2001) {tmdb-194}.mkv`. Die Nummer steht in der Adresse der Filmseite auf themoviedb.org.
- **Mit einem Assistenten**, der mit deinem Server verbunden ist: „Der Film X ist falsch, es ist Y von 2005“ (Werkzeuge `set_match`, `confirm_match`).

Im Browser kannst du offene Vorschläge ansehen („Prüfen“), die Zuordnung dort aber nicht ändern. Nötig ist das Recht `maintain` (Pflegen).

**Bleibt das so?** Ja. Eine von dir bestätigte oder geänderte Zuordnung überschreibt späteres Einlesen nicht; mit den kleinen Begleitdateien (`<Film>.cinevia.json`) übersteht sie auch das Verschieben. **Vorbeugen:** Titel und Jahr in den Dateinamen, `Das Ding (1982).mkv`; am Jahr unterscheidet Cinevia Neuverfilmungen.

## missing-film | Ein Film fehlt in der Mediathek
? Warum fehlt ein Film in der Mediathek? | Film erscheint nicht | neuer Film wird nicht angezeigt | neuer Film liegt seit gestern im Ordner und taucht nicht auf | neue Filme in den Ordner kopiert, sie tauchen nicht auf, wie stoße ich das Einlesen an? | Scan starten | neu einlesen
1. **Gerade kopiert?** Eine Datei wird erst aufgenommen, wenn sie nicht mehr wächst; auf Netzlaufwerken beim regelmäßigen Einlesen alle 10 Minuten. Browser: „Quellen“, „Jetzt einlesen“.
2. **Im richtigen Ordner?** „Quellen“ zeigt die Ordner und Dateien, die der Server sieht.
3. **Lesbar?** `sudo cinevia-server diagnose` nennt unlesbare Dateien ([[folder-unreadable]]).
4. **Format?** Siehe [[formats]]. Namen mit einem Punkt am Anfang oder `.part` am Ende werden übersprungen.
5. **Unter anderem Namen?** Nach einem Teil des Dateinamens suchen; vielleicht wurde der Film falsch zugeordnet ([[correct-match]]) oder mit einer anderen Fassung zusammengelegt.
6. **Ausgeblendet?** Eine Altersfreigabe im Profil oder am Gerät blendet Filme über der Grenze aus ([[parental-control]]); auch Filter prüfen.
7. **Platz?** Bei weniger als 1 GB frei auf dem eigenen Laufwerk nimmt der Server nichts auf.

Alle Filme auf einmal weg: [[all-films-gone]].

## no-poster | Ein Film hat kein Poster
? Ein Film hat kein Poster, was tun? | Cover fehlt | Poster ändern | eigenes Bild
Meist fehlt der TMDB-Schlüssel: Ohne ihn nutzt Cinevia Wikidata, das selten Poster hat. Eintragen: [[tmdb-key]].

Mit Schlüssel und nur bei einzelnen Filmen: Der Film ist wahrscheinlich nicht oder falsch zugeordnet, korrigiere das: [[correct-match]]. Seltene Titel haben vielleicht auch bei TMDB kein Poster; dann zeigt die App einen eigenen Platzhalter. Selbst ein Poster wählen oder ein `poster.jpg` neben den Film legen geht noch nicht. Eine Liste der Filme ohne Poster hat Cinevia nicht; ein Assistent an deinem Server kann deine Titel für dich durchgehen.

## unreviewed | Noch ungeprüfte Titel
? Welche Titel sind noch ungeprüft? | offene Zuordnungen | Zuordnungen bestätigen
- **Browser:** Die Seite „Prüfen“ zeigt offene Vorschläge mit Begründung.
- **App** (Recht Pflegen): Titel mit offener Zuordnung sind auf der Filmseite gekennzeichnet, „Zuordnung bestätigen“.
- **Assistent**, verbunden mit deinem Server: „Welche Filme sind noch unbestätigt?“ Er nennt sie mit dem Grund für jeden Vorschlag und bestätigt nur, was du freigibst.

Diese öffentliche Hilfe sieht deine Mediathek nicht; dafür den Assistenten mit deinem eigenen Server verbinden: [[connect-assistant]].

## search-people | Nach Schauspieler oder Regisseur suchen
? Wie suche ich nach Schauspieler oder Regisseur? | Suche | Filme mit | Handlung | wie funktioniert die Suche
Den Namen in der App einfach in **Suche** eingeben. Sie schaut in Titel, Originaltitel, Serie, Folgen, Besetzung, Regie und Handlung und verzeiht einen kleinen Tippfehler. Voraussetzung: Der Film ist zugeordnet, denn Besetzung und Regie kommen von TMDB oder Wikidata.

Mit einem Assistenten an deinem Server kannst du auch verbinden: „Welche Filme mit X aus den 90ern habe ich?“

## filter-4k | Filme in 4K, HDR oder auf Blu-ray finden
? Welche Filme habe ich in 4K? | Filter | Format | Genre | Jahrzehnt
In der App unter „Bibliothek“ das Format wählen: **4K UHD, Blu-ray, DVD** (HD DVD ab App {{remoteApp}}); dazu Genre und Jahrzehnt, sortiert nach Name, Jahr, Aufnahmedatum oder Laufzeit. Im Browser unter „Titel“: Suche, Genre und Sortierung.

Ein Assistent, der mit deinem Server verbunden ist, nennt sie als Liste, auch mit HDR oder Dolby Vision („Welche Filme habe ich in 4K mit Dolby Vision?“).

## filter-language | Filme nach Tonsprache finden
? Welche Filme mit deutschem Ton habe ich? | Filter nach Tonsprache | Filme auf Englisch
Einen Filter nach Tonsprache gibt es in App und Browser noch nicht. Die Tonspuren stehen auf jeder Filmseite. Ein Assistent, der mit deinem Server verbunden ist, kann deine Titel durchgehen und die Spuren ansehen; bei großen Sammlungen dauert das etwas.

Wenn du dir diesen Filter wünschst, sag es uns mit `send_feedback`.

**Ab Server 2.3.0** findet ein Assistent an deinem Server das in einem Schritt: `search_titles` mit `audio_language` („alle Filme mit französischem Ton“) oder `without_audio_language` („Filme ohne deutschen Ton“).

## suggest-tonight | Ein Vorschlag für heute Abend
? Schlag mir etwas für heute Abend aus meiner Sammlung vor, höchstens zwei Stunden. | Was soll ich schauen? | Empfehlung
Dafür muss der Assistent deine Sammlung sehen, also mit **deinem** Server verbunden sein ([[connect-assistant]]); diese öffentliche Hilfe kennt keine Mediathek. Dann einfach fragen: „Etwas Lustiges für heute Abend, höchstens zwei Stunden, das ich noch nicht gesehen habe.“ Er sucht nach Laufzeit, Genre und Gesehen-Status, schlägt vor und startet den Film auf Wunsch am Apple TV (ab Server {{awayServer}}).

Ohne Assistent: in der App unter „Bibliothek“ nach Laufzeit sortieren und ein Genre wählen.

## duplicates | Doppelte Filme
? Welche Filme habe ich doppelt? | Dubletten finden | derselbe Film zweimal
- **Browser:** Die Seite „Prüfen“ zeigt Einträge, die wahrscheinlich derselbe Film sind, mit „Zusammenlegen“ oder „Verschiedene Filme“.
- **App:** auf der Filmseite „Gleicher Film?“.
- **Assistent** an deinem Server: „Welche Filme habe ich doppelt?“

DVD, Blu-ray, 4K und HD DVD eines Films werden absichtlich nicht als doppelt gemeldet; sie bleiben nebeneinander. Zusammenlegen löscht keine Datei, es fasst die Fassungen in einem Titel zusammen. Um Platz zu schaffen, lösche die Datei selbst auf der Platte.

## watchlist | Die Merkliste
? Wie funktioniert die Merkliste? | Favoriten | für später merken
Auf einer Filmseite das Herz **Merken** wählen (im Browser ebenso „Merken“). Die Filme stehen auf allen deinen Geräten auf der Startseite unter „Merkliste“. Jedes Profil hat seine eigene. Ein fertig geschauter Film bleibt darauf, bis du ihn herunternimmst. Mit einem Assistenten: „Setz X auf meine Merkliste“.

## continue-watching | Was du zuletzt angefangen hast
? Was habe ich zuletzt angefangen, wo war ich stehengeblieben? | Weiterschauen | fortsetzen | Fortschritt | Wie heißt die nächste Folge meiner Serie?
Die Startseite der App zeigt **Weiterschauen**: angefangene Filme und die nächste Folge einer Serie. Auswählen, und es geht an derselben Stelle weiter, auf jedem Gerät. Ab 92 % gilt ein Film als gesehen. Die Stelle wird etwa alle 30 Sekunden und beim Anhalten gespeichert; jedes Profil hat seine eigene.

Ein Assistent, der mit deinem Server verbunden ist, sieht den Fortschritt einzelner Titel; frag also „Wo war ich bei Film X?“ oder „Wie heißt die nächste Folge von Serie Y?“. Diese öffentliche Hilfe kennt deinen Fortschritt nicht.

**Ab Server 2.3.0** listet der Assistent auch alles Angefangene auf (`continue_watching`).

## mark-watched | Als gesehen markieren, „Weiterschauen“ aufräumen
? Wie markiere ich einen Film als gesehen? | einen Film aus „Weiterschauen“ entfernen | mein Kind hat etwas geschaut und es steht in meiner Liste | Fortschritt zurücksetzen | eingeschlafen, Folgen als gesehen markiert, wie mache ich das rückgängig?
**Ab App {{kidsApp}}:** eine Karte oder Folge gedrückt halten (oder „Mehr“ auf der Seite des Films) und **Als gesehen markieren**, **Als ungesehen markieren** oder **Aus „Weiterschauen“ entfernen** wählen. Ein Film vergisst dabei seine Stelle auf allen Geräten; eine Serie wird nur auf diesem Gerät ausgeblendet, bis du sie weiterschaust. Im Browser gibt es dafür keinen Knopf. In älteren Fassungen:

- **Umweg in der App:** kurz vor das Ende springen (hinter 92 %) und einen Moment laufen lassen. Der Film gilt dann als gesehen und verlässt „Weiterschauen“; bei einer Serie erscheint die nächste Folge.
- **Per Befehl,** mit einem Token, das `play` hat ([[permissions]]). `tit-12` ist die Nummer des Titels:

```sh
S=https://<Name>.local:8443/api/v2; T='Authorization: Bearer <Token>'
curl -sk -X DELETE -H "$T" $S/progress/tit-12     # vergisst die Stelle
```

- **Damit es nicht wieder passiert:** ein Profil für jede Person; jedes hat eigenen Fortschritt und eigene Liste ([[profiles]]). Einen Eintrag in ein anderes Profil verschieben geht nicht.

**Mehrere Folgen aus Versehen gesehen (eingeschlafen)?** Jede als ungesehen markieren. Ohne den Knopf nimmt derselbe Befehl die Markierung weg. Die Nummer zeigt `curl -sk -H "$T" "$S/progress"`: Neuestes zuerst, die Folgen der letzten Nacht stehen also oben. Dann je Folge ein DELETE. Damit es nicht wieder geschieht: [[autoplay]].

## remove-film | Einen Film entfernen
? Wie entferne ich einen Film aus der Mediathek? | Film löschen | ausblenden
Cinevia löscht keine Filme. Entferne oder verschiebe die Datei selbst auf der Platte, zum Beispiel `rm "/srv/filme/Film (2001).mkv"` oder im Dateimanager. Beim nächsten Einlesen verschwindet der Titel.

Bleibt eine Begleitdatei `<film>.cinevia.json` liegen, steht der Titel als „Abbild fehlt“ da; lösche sie mit oder nutze im Browser „Quellen“, „Vorschau“, „Aufräumen“. „Aufräumen“ lässt Titel mit Fortschritt oder auf der Merkliste stehen; löschst du die Begleitdatei selbst, gehen auch sie. Kommt die Datei innerhalb eines Jahres mit ihrer Begleitdatei zurück, sind auch Fortschritt und Merkliste wieder da.

Einen Film ausblenden, ohne ihn zu löschen, geht nur, indem du ihn aus dem Quellordner herausnimmst.

## collections | Sammlungen und Playlists
? Kann ich Sammlungen oder Playlists anlegen? | Filme gruppieren | Filmreihe
Nein, noch nicht. Es gibt die Merkliste und, von selbst, Serien mit ihren Staffeln. Filme einer Reihe findest du über die Suche. Wenn dir das fehlt, sag es uns mit `send_feedback`.

## play-queue | Mehrere Filme hintereinander
? Kann ich mehrere Kurzfilme in eine Warteschlange stellen? | Wiedergabeliste | Playlist | Marathon
Nein, eine Warteschlange oder Wiedergabeliste für Filme gibt es nicht. Von selbst startet nur die nächste Folge einer Serie ([[autoplay]]). Umweg: die Kurzfilme als Folgen einer eigenen Serie ablegen, `Kurzfilme S01E01.mkv`, `Kurzfilme S01E02.mkv`; dann folgen sie aufeinander. Mit erfundenen Serien haben wir das nicht erprobt. Hättest du gern eine Warteschlange, sag es uns ([[suggest-idea]]).

## home-videos | Eigene Aufnahmen, Konzerte, Dokus, Titel verstecken
? Können eigene Aufnahmen einen eigenen Bereich haben, ohne Postersuche? | Dokus und Konzerte getrennt anzeigen | ein paar Titel für den Abend verstecken | Filme, die keine Datenbank kennt, Titel und Jahr selbst eintragen
- **Eigene Bereiche oder einzelne Titel verstecken:** gibt es nicht. Behelfen kannst du dir mit dem Filter nach Genre („Dokumentation“, „Musik“; nur bei erkannten Titeln), oder mit einem Profil mit Altersgrenze, wenn Gäste da sind ([[child-profile]]).
- **Eigene Aufnahmen** erscheinen unter ihrem Dateinamen. Der Server schlägt jeden Namen wie einen Film nach, bei Wikidata; abschalten lässt sich das nur für alles (`"lookup": false`, dann bekommt kein Film neue Daten).
- **Unbekannter Film:** in der App „Zuordnung ändern“, Titel und Jahr selbst eintragen, dann „Zuordnung bestätigen“. Beschreibung, Poster und Altersfreigabe lassen sich nicht eintippen.
- **Digitalisierte Filme von VHS oder Laserdisc** werden wie jeder Film behandelt: `Titel (Jahr).mkv` nennen. Am besten als H.264 in MKV oder MP4 ([[old-formats]]).

## library-size | Wie viele Filme, wie groß
? Wie viele Filme habe ich und wie groß ist die Sammlung? | Statistik | Überblick über die Mediathek
- **Browser:** „Titel“ zeigt die Zahl der Titel, „Quellen“ die Zahl der Dateien je Ordner.
- **Assistent** an deinem Server: „Wie viele Filme habe ich und wie groß ist die Sammlung?“
- **Größe, am Rechner:** `du -sh /srv/filme`.

Diese öffentliche Hilfe sieht deine Mediathek nicht.

## export-list | Eine Liste meiner Filme, etwa für die Versicherung
? Kann ich die Mediathek als Liste oder CSV exportieren? | Liste aller Filme für die Versicherung | Sammlung ausdrucken | Katalog exportieren
Einen Knopf oder CSV-Export gibt es **nicht**. Diese Wege gibt es:

- **Assistent an deinem Server:** „Liste alle meine Filme mit Titel und Jahr als Tabelle auf“ ([[connect-assistant]]). Der einfachste Weg.
- **Per Befehl** (braucht `curl` und `jq`; ein Token mit `read`, siehe [[permissions]]):

```sh
S=https://<Name>.local:8443/api/v2; T='Authorization: Bearer <Token>'
curl -sk -H "$T" "$S/titles?kind=movie&sort=name&limit=500" | jq -r '.items[] | [.title, .year] | @csv' > filme.csv
```

  500 je Aufruf; bei mehr mit `&after=` und dem Wert `next` aus der Antwort wiederholen.
- **Nur die Dateinamen:** `ls -R /srv/films > filme.txt`.

`cinevia-server export` schreibt eine JSON-Datei für den Umzug auf einen anderen Server; zum Lesen ist sie nicht gedacht. Der Versicherung helfen auch Fotos der Regale und Kaufbelege.

## find-scene | Eine bestimmte Szene finden
? Wie finde ich eine bestimmte Szene in einem Film? | Szenensuche | Kapitel | zur Szene springen | einen Satz im Film finden
Während der Film läuft, ab App {{remoteApp}}: **Szenen** zeigt 24 Bilder über den ganzen Film. OK auf einem Bild geht in diesen Abschnitt hinein, noch einmal OK springt hin (auf iPhone, iPad und Mac wählt das erste Antippen ein Bild aus, das zweite öffnet es). **Kapitel** zeigt die Kapitel mit Namen und Bildern.

Bei Filmen in VC-1 gibt es keine Szenenbilder. Eine Suche nach Beschreibung („die Szene mit dem Zug“) gibt es in Cinevia nicht, nur die Suche in Titeln, Personen und Handlung. Auch ein Assistent kann keinen gesprochenen Satz finden: Dialoge und Untertitel sind nicht durchsuchbar.
