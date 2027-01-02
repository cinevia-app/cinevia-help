## hdr | Dolby Vision, HDR10, HDR10+
? Spielt Cinevia Dolby Vision, HDR10 und HDR10+? | HLG | HDR-Unterstützung | Farben wirken flau | blasses, ausgewaschenes Bild bei HDR-Filmen | ausgewaschen auf Beamer oder Fernseher ohne HDR, macht Cinevia Tone Mapping? | Tone Mapping | SDR
- **HDR10 und HLG:** ja.
- **Dolby Vision:** ja, Profil 5 und 8 direkt. Profil 7 von 4K-Discs läuft aus einem MKV als 8.1 (ohne Zusatzschicht); aus einem Disc-Abbild rechnen wir mit HDR10.
- **HDR10+:** läuft als HDR10; die zusätzlichen dynamischen Daten werden nicht genutzt.

Voraussetzung ist ein Fernseher, der das kann. Am Apple TV: Einstellungen, Video und Audio, **Inhalt anpassen**, „Dynamikbereich anpassen“ an. Wirkt HDR flau, unter Video und Audio, Format ein Format mit HDR wählen, zum Beispiel „4K HDR“. Auf einem Bildschirm ohne HDR rechnet das System das Bild um.

**Blass oder ausgewaschen, App oder Fernseher?** Einen HDR-Titel der Demo abspielen oder am Apple TV einen anderen HDR-Film. Ist der auch blass, liegt es an der Einstellung von Apple TV oder Fernseher: Dynamikbereich anpassen ein, am Fernseher den HDMI-Eingang auf das erweiterte Format stellen, Bildmodus Kino oder Filmmaker. Ist nur ein Film blass, bitte melden ([[report-bug]]).

**Bildschirm oder Beamer ohne HDR:** Die App rechnet HDR nicht selbst um und hat keine Einstellung dafür; das übernimmt Apples System. Stell den Apple TV auf ein Format **ohne** HDR (Video und Audio, Format, zum Beispiel „4K SDR“) und lass „Dynamikbereich anpassen“ aus, wenn der Beamer HDR meldet, aber schlecht zeigt.

## sound-formats | Dolby Atmos, DTS, TrueHD
? Kommt Dolby Atmos oder DTS-HD an meinem Receiver an? | DTS am Apple TV | TrueHD | Raumklang | Durchleiten | Bitstream | 5.1 vom Mac über HDMI
- **Dolby Digital und Dolby Digital Plus:** ja, vollständig, als Raumklang an Receiver oder Soundbar.
- **Dolby Atmos in Dolby Digital Plus:** Die Spur läuft; ob das Apple TV sie als Atmos weitergibt, haben wir nicht abschließend bestätigt.
- **DTS und DTS-HD:** Die App spielt den DTS-Kern als Raumklang; der verlustfreie Teil von DTS-HD wird nicht genutzt. Das klingt hörbar schlechter als das Original, und die App kennzeichnet es mit „Ton eingeschränkt“; für guten Ton den Umwandler eine Dolby-Spur erzeugen lassen. Der Receiver zeigt nicht „DTS“, weil die App selbst dekodiert.
- **TrueHD (auch mit Atmos):** nur der Dolby-Digital-Kern, den Blu-rays mitführen. Fehlt er, zum Beispiel in einem MKV, ist die Spur ohne den Umwandler stumm.
- **PCM:** Stereo ja, Mehrkanal nein.

Ein Durchleiten von DTS-HD oder TrueHD gibt es nicht; das Apple TV bietet es Apps nicht an. Der Ausweg für besten Ton: Der Umwandler erzeugt aus DTS- und TrueHD-Spuren einmal eine zusätzliche Spur in Dolby Digital Plus ([[converter]]); das Original bleibt. **Atmos aus TrueHD überlebt das nicht:** Die neue Spur hat höchstens 5.1 Kanäle. TrueHD-Atmos von einer Disc kommt also nicht als Atmos an deinen Lautsprechern an.

**Mac über HDMI:** Die App gibt alle Kanäle an macOS; ob 5.1 ankommt, hängt vom Format im „Audio-MIDI-Setup“ und vom Receiver oder der Soundbar ab. Erprobt haben wir das nicht.

## no-sound | Kein Ton
? Es kommt kein Ton. | Warum höre ich bei DTS nichts auf dem Apple TV? | Film ist stumm | Ton fehlt
1. **Lautstärke, andere Apps?** Hat ein anderer Film Ton? Wenn keiner: Fernseher, Receiver und Tonausgabe des Apple TV prüfen.
2. **Andere Spur probieren:** im Player der Knopf „Ton, Untertitel und Kapitel“. Hat eine andere Spur Ton, liegt es am Format.
3. **TrueHD oder DTS-HD ohne Kern:** Diese Spuren kann das Gerät nicht spielen. Den Umwandler einrichten ([[converter]]) und im Browser unter „Einstellungen“ „Begleitton automatisch“ einschalten; dann erzeugt der Server einmal eine Dolby-Spur. **Mehrkanal-PCM:** Dafür gibt es noch keinen Weg, eine andere Spur wählen.
4. **DTS** läuft, aber nur als „Ton eingeschränkt“; stumm? App und Server aktualisieren ([[app-update]], [[update-server]]). Ab App {{remoteApp}}: im Player **Ton reparieren**, **Dolby-Ton jetzt erstellen**; dafür sind der Umwandler und das Recht „Pflegen“ nötig.
5. **Knistern oder Aussetzer:** Einstellungen, Allgemein, „Diagnose“ einschalten, dann „Dolby Digital selbst dekodieren“.

Immer noch nichts? Nenne mir Filmformat, Tonspur und Gerät; ich bereite eine Meldung vor ([[report-bug]]).

## voices-missing | Musik und Effekte, aber keine Stimmen
? Ich höre Musik und Effekte, aber keine Dialoge | Stimmen zu leise | 5.1 auf 2.1-Soundbar oder Stereo-Fernseher | Dialog fehlt, Center-Lautsprecher
Bei 5.1-Ton stecken die Stimmen im **mittleren Kanal**. Fehlen nur sie, rechnet meist ein Gerät mit einem Center-Lautsprecher, den es nicht gibt. Cinevia gibt alle Kanäle weiter und hat keine Einstellung für die Mitte oder für lautere Dialoge; das Zusammenmischen übernimmt das System.

1. **Apple TV:** Einstellungen, Video und Audio, Audioformat, „Format ändern“ ein, **Stereo** wählen. Sind die Stimmen wieder da, war es das.
2. **Fernseher und Soundbar:** Tonausgabe auf PCM oder Stereo statt Bitstream oder 5.1; Einstellung für Zahl der Lautsprecher und Center prüfen.
3. **Andere Tonspur** im Player ([[tracks]]); manche Discs haben eine reine Musikspur oder einen Kommentar.
4. **Vergleichen:** derselbe Film am iPhone mit Kopfhörern. Stimmen da: Es liegt an der Einstellung von Fernseher oder Soundbar. Fehlen sie auch dort, ist es wohl die Datei; bitte melden ([[report-bug]]).

Sind die Stimmen nur leise: Apple TV, Video und Audio, „Laute Töne reduzieren“, oder der Sprachmodus der Soundbar.

## quality | Wird das Bild umgerechnet oder schlechter?
? Wird das Bild umgerechnet oder schlechter? | Qualitätsverlust | Komprimierung | Transkodieren | Originalqualität
**Nein.** Der Server liefert die Filmdatei Bit für Bit so, wie sie auf deiner Platte liegt, und die App dekodiert das Original. Es gibt keine Qualitätsstufe und kein Umwandeln beim Schauen.

Ausnahmen, die du selbst bestimmst: Eine **DVD** wird für Apple TV, iPhone und iPad einmal nach H.264 umgewandelt; das Original bleibt. Eine zusätzliche **Dolby-Spur** zu DTS oder TrueHD wird einmal erzeugt. Die **Bewegungsglättung** berechnet auf dem Gerät Zwischenbilder, wenn sie aktiv ist. Im Browser bekommt Safari den Film umverpackt, aber nicht neu kodiert.

## dvd-on-big-tv | DVDs auf einem großen Fernseher
? Meine DVDs sehen auf dem großen Fernseher schlecht aus, kann Cinevia das verbessern? | Hochrechnen, Upscaling | unscharfe DVD | alte DVDs, 65 Zoll
Eine DVD hat nur 720 x 576 Bildpunkte (PAL), ein 4K-Fernseher zeigt rund zwanzigmal so viele. **Cinevia verbessert das Bild nicht und rechnet nichts dazu;** vergrößern tun Apple TV und Fernseher. Was hilft:

- Am Apple TV „Inhalt anpassen“ einschalten, am Fernseher einen Bildmodus wie Kino; viel Schärfe und Bewegungsglättung machen DVDs meist schlechter.
- Etwas weiter weg sitzen.
- Bei Lieblingsfilmen die Blu-ray kaufen: fünfmal so viele Bildpunkte, oft neu abgetastet.

## combing | Feine Kämme an Kanten bei Bewegung
? Das Bild hat bei Schwenks feine Kämme an den Kanten, bei alten Serien-DVDs | Halbbilder, Interlacing, Deinterlacing | gezackte Linien bei DVDs | Klötzchen in dunklen Szenen
Das sind **Halbbilder (Interlacing)**, üblich bei Fernsehmaterial auf DVDs.

- **DVD-Abbild, umgewandelt für Apple TV, iPhone, iPad:** Der Umwandler erkennt Halbbilder und entfernt sie. Siehst du trotzdem Kämme, melde bitte den Titel ([[report-bug]]).
- **Direkt am Mac:** Europäische DVDs (PAL) werden geglättet; amerikanisches Video (NTSC) mit 30 Bildern wird gezeigt, wie es ist. Abhilfe: diese DVD vom Server umwandeln lassen.
- **Eigene Dateien (H.264 mit Halbbildern):** Cinevia behandelt sie nicht selbst. Mit HandBrake und dem Filter „Decomb“ oder „Yadif“ umwandeln.

**Klötzchen in dunklen oder körnigen Szenen** stecken meist in der Datei: eine stark komprimierte Kopie. Vergleiche dieselbe Stelle in VLC; ist es dort genauso, lies die Disc ohne Komprimieren neu aus.

## picture-shape | Gesichter zu breit, Bild verzerrt
? Bei alten DVDs sind die Gesichter in die Breite gezogen | falsches Seitenverhältnis 4:3 oder 16:9 | Bild zu breit oder gestaucht | anamorphe DVD
Cinevia übernimmt die Form des Bildes (4:3 oder 16:9) von der DVD, beim direkten Abspielen am Mac ebenso wie in der umgewandelten Fassung. Sind Gesichter zu breit, liegt es meist an einem davon:

1. **Der Fernseher zieht 4:3 auf 16:9.** Stell sein Bildformat auf „Original“, „Just Scan“ oder „Auto“, nicht auf „Breit“ oder „Zoom“. Alte Filme in 4:3 gehören mit schwarzen Balken links und rechts.
2. **Nur dieser Film?** Spiel ihn auf einem anderen Gerät oder in VLC. Auch dort falsch: Disc oder Datei tragen die falsche Form; bei MKV lässt sie sich mit MKVToolNix verlustfrei berichtigen (Anzeigebreite und -höhe oder Seitenverhältnis).
3. **In VLC richtig, in Cinevia falsch?** Das wäre ein Fehler von uns. Bitte melde Titel, DVD oder MKV und Gerät ([[report-bug]]).

## performance-check | Tempo von Platte, Server, Netz und Gerät prüfen
? Ist mein Netz schnell genug für 4K? | Leistungsprüfung | Geschwindigkeit messen | Speedtest | Schwachstelle finden | warum lädt es nach, wo hakt es | Ergebnisse exportieren
**Ab Server {{timesServer}} und App {{timesApp}}:** in der App Einstellungen, **Leistung**, **Leistung prüfen …**, **Prüfung starten**. Das dauert etwa eine Minute, geht nur zu Hause und nur, wenn kein Film läuft.

Gemessen werden Festplatten, Server, Netz und dieses Gerät, nacheinander und zusammen mit einem Film aus deiner Mediathek. Du siehst, ob DVD, Blu-ray und 4K flüssig laufen, welcher Teil bremst und was hilft. Prüfe auf dem Gerät, das ruckelt, und dort, wo es steht.

**Wiedergabe-Mitschrift:** Jede Wiedergabe hinterlässt eine kurze Notiz auf deinem Server: Stocker mit Ursache und den Sekunden davor. Das zeigt, was eine einzelne Messung verpasst. Ab Werk an, 30 Tage aufbewahrt, nur auf deinem eigenen Server; der Schalter ist auf derselben Seite.

**Export:** PDF, Bild, Excel, Webseite, Text, JSON, CSV oder alles als ZIP. Am Apple TV erscheint ein QR-Code; das Handy holt die Dateien im selben Netz, solange die Seite offen ist. Für ein Forum oder unseren Support **Namen weglassen** einschalten.

Ein Assistent, der mit deinem Server verbunden ist, liest die Ergebnisse (`read_performance`), kann aber keine Prüfung starten.

## stutter | Ein Film ruckelt
? Warum ruckelt ein Film? | nicht flüssig | lädt nach | Film hält zum Laden an
**Zuerst, ab Server {{timesServer}} und App {{timesApp}}:** die App die Ursache finden lassen, Einstellungen, **Leistung** ([[performance-check]]).

**Leichtes, gleichmäßiges Ruckeln bei Kameraschwenks:** Der Fernseher läuft mit 60 Hz, der Film hat 24 Bilder. Apple TV: Einstellungen, Video und Audio, **Inhalt anpassen**, „Bildrate anpassen“ und „Dynamikbereich anpassen“ einschalten. In der App: Einstellungen, Wiedergabe, „Bildrate anpassen“. Der Player erklärt es unter „Warum 60 Hz?“.

**Hält zum Laden an:** Das Netz ist zu langsam. Server und Apple TV per Kabel; zum Testen eine Blu-ray statt 4K spielen ([[wifi-or-cable]]). Nur an einer Stelle? Dann ist die Datei dort vielleicht beschädigt; solche Stellen findet der Server selbst.

**Nur ein Film, durchgehend:** Format und Bilder pro Sekunde (Filmseite) notieren und melden ([[report-bug]]).

**Alle paar Sekunden, auch mit Kabel, oder alles ruckelt:** Apple TV neu starten; den Server mit `sudo cinevia-server diagnose` prüfen; läuft dort gerade ein Umwandler oder eine Sicherung?

24 Bilder pro Sekunde wirken immer etwas weniger flüssig als Fernsehen; das gehört zum Film.

## audio-sync | Bild und Ton sind nicht synchron
? Bild und Ton sind nicht synchron, was tun? | lippensynchron | Tonverzögerung | Versatz
1. **Server aktuell?** Vor 2.1 konnte der Ton bei 4K-Disc-Abbildern auf manchen Wiedergabewegen weglaufen. Aktualisieren: [[update-server]].
2. **Alle Filme, auch in anderen Apps:** Es liegt am Fernseher oder an der Soundbar. Apple TV: Einstellungen, Video und Audio, „Drahtlose Audiosynchronisierung“; den Fernseher in den Spiel- oder Filmmodus schalten.
3. **Nur dieser Film:** im Player die Spurliste öffnen, **Versatz**: den Ton in Schritten von 10 oder 100 ms verschieben, bis 5 Sekunden. Gespeichert wird das am Server für diese Fassung des Films, es gilt auf allen Geräten mit demselben Profil; „Versatz zurücksetzen“ macht es rückgängig. Untertitel haben einen eigenen Versatz.
4. **Der Versatz wächst während des Films:** Das ist kein fester Versatz, sondern ein Fehler; bitte mit Filmformat und Zeit melden ([[report-bug]]).

## not-playable | „Auf diesem Gerät nicht abspielbar“
? Warum ist der Film nicht abspielbar? | Format nicht unterstützt | umwandeln | Film ausgegraut
Die Filmseite nennt den Grund:

- **DVD auf Apple TV, iPhone, iPad:** „Umwandeln lassen“ wählen; der Server macht aus dem Abbild einmal H.264 ([[converter]]). Ein Mac spielt sie sofort.
- **„Der Server kann dieses Format nicht umwandeln“:** zum Beispiel AV1, MPEG-2 in einem MKV oder VC-1 mit Halbbildern. Die Disc neu als Abbild einlesen oder die Datei selbst umwandeln, zum Beispiel mit HandBrake.
- **VC-1** (frühe Blu-rays, HD DVD): die App auf {{remoteApp}} oder neuer aktualisieren.
- **„Dieses Disc-Abbild ist verschlüsselt“:** Die Kopie enthält noch den Kopierschutz. Die Disc entschlüsselt neu einlesen; eine andere Fassung des Films läuft von selbst.
- **„Abbild fehlt“, „Quelle nicht erreichbar“:** Die Platte ist nicht verbunden ([[all-films-gone]]).
- **Wird gerade kopiert:** warten, bis die Datei vollständig ist.

Einstellungen, „Nicht abspielbar …“ listet Filme, deren Datei fehlt, nicht erreichbar ist oder noch kopiert wird; Filme in einem unpassenden Format stehen nicht darin.

## playback-failed | „Die Wiedergabe ist fehlgeschlagen“
? Der Film startet nicht, es steht nur Wiedergabe fehlgeschlagen da | Abspielfehler nur bei einem Film | Film öffnet und bricht sofort ab | Verbindung zum Server verloren
Diesen Satz zeigt die App, wenn sie keinen besseren kennt. **Der technische Grund steht direkt darunter, klein gedruckt;** notiere oder fotografiere ihn.

1. **„Erneut versuchen“.** Geht es jetzt, war Netz oder Platte einen Moment zu langsam.
2. **Ein anderer Film?** Spielt keiner, ist es die Verbindung: [[app-server-unreachable]].
3. **Nur dieser:** die Filmseite öffnen; sie nennt nicht abspielbare Formate und bietet „Umwandeln“ an ([[not-playable]]). DVDs müssen für Apple TV, iPhone und iPad einmal umgewandelt werden.
4. **Datei testen,** in VLC am Computer. Bricht sie auch dort ab, ist sie beschädigt: Disc neu auslesen.
5. Kleingedrucktes „needs converter“ oder „No playable track“: Bildformat, das das Gerät nicht entschlüsseln kann; siehe [[formats]].

Sonst schick uns das Kleingedruckte, das Format der Datei und das Gerät ([[report-bug]]).

## tracks | Tonspur und Untertitel wechseln
? Wie wechsle ich Tonspur und Untertitel? | Sprache umschalten | Größe der Untertitel | Geschwindigkeit
Während des Films OK drücken (iPhone, iPad: tippen; Mac: Maus bewegen), dann das Listensymbol **Ton, Untertitel und Kapitel**. Dort wählst du Tonspur, Untertitel (den aktiven noch einmal wählen schaltet ab), Winkel, Geschwindigkeit, Ausschaltzeit, Versatz und das Aussehen der Untertitel. Der Film läuft an derselben Stelle weiter.

Die Wahl gilt für diese Wiedergabe. Was bei jedem Start gewählt wird, stellst du unter Einstellungen, Wiedergabe, „Tonsprache“ und „Untertitel“ ein. Über einen Assistenten an deinem Server (ab Server {{awayServer}}): „Wechsle auf den englischen Ton mit deutschen Untertiteln“.

## readability | Größere Schrift, Untertitelposition, Farben, VoiceOver
? Kann ich Untertitel größer machen oder verschieben? | Untertitel im schwarzen Balken bei 21:9-Leinwand | Titel zu klein zum Lesen | Rot-Grün-Schwäche, VoiceOver, Barrierefreiheit
- **Untertitel:** Einstellungen, „Untertitel-Darstellung“: Größe 75 bis 200 %, Farbe, Hintergrund, Position **unten** oder **oben**; Bilduntertitel von Discs bis 150 %. Nur für den laufenden Film: in der Spurenliste. Eine freie Position, etwa nur innerhalb eines 21:9-Bildes, gibt es nicht.
- **Poster und Titel:** Auf iPhone und iPad folgen sie der Textgröße des Systems (Einstellungen, Anzeige & Helligkeit, Textgröße). Auf Apple TV und Mac ist die Größe fest; dort hilft der Zoom des Systems (Einstellungen, Bedienungshilfen).
- **VoiceOver** wird unterstützt. **Farbsehen:** Ob jedes Zeichen ohne Farbe erkennbar ist, haben wir nicht systematisch geprüft; die Farbfilter des Systems wirken. Sag uns, wo es hakt ([[suggest-idea]]).
- **Versehentliches Springen beim Berühren der Siri Remote:** Cinevia hat dafür keinen Schalter. Stell in den Einstellungen des Apple TV unter „Fernbedienungen und Geräte“ das Clickpad auf „Nur klicken“.

## subtitles-missing | Untertitel werden nicht angezeigt
? Untertitel werden nicht angezeigt. | keine Untertitel | nur fremdsprachige Stellen | erzwungene Untertitel | Werden Bilduntertitel von der Blu-ray (PGS) angezeigt oder brauche ich OCR? | PGS VobSub
1. In der Spurliste einen wählen ([[tracks]]). Keiner da? Dann enthält die Datei keinen; leg einen daneben ([[own-subtitles]]).
2. **Nur einzelne Zeilen erscheinen:** Das sind erzwungene Untertitel für fremdsprachige Stellen. Die volle Spur wählen.
3. **ASS in einem MKV** wird nicht gelesen. Als eigene `.ass`- oder `.srt`-Datei neben dem Film schon.
4. **Bild-in-Bild** zeigt keine Untertitel.
5. **Eigene Datei wird nicht gefunden:** Name genau wie der Film plus Sprache, zum Beispiel `Film (2001).de.srt`; dann „Jetzt einlesen“.

**Bilduntertitel von Discs** (PGS bei Blu-ray, VobSub bei DVD) zeichnet die App direkt; **OCR ist nicht nötig**. Der Umwandler kann daraus zusätzlich eine Textspur machen, für Browser und andere Player; sie ist als erkannt gekennzeichnet und kann Lesefehler enthalten.

## chapters | Zu einem Kapitel springen
? Wie springe ich zu einem Kapitel? | Kapitelliste | vorspringen | nächstes Kapitel
Im Player **Kapitel** wählen: Sie erscheinen mit Name und Bild, OK springt hin. Ab App {{remoteApp}} zeigt **Szenen** Bilder über den ganzen Film ([[find-scene]]). Hat eine Datei keine Kapitel, gibt es nur „Szenen“. Mit einem Assistenten an deinem Server: „Spring zu 1 Stunde 10“.

## disc-menus | Disc-Menüs
? Funktionieren die Disc-Menüs? | Blu-ray-Menü | DVD-Menü | Extras
Nein. Die App startet direkt den Hauptfilm; Ton, Untertitel und Kapitel wählst du im Player. Interaktive Menüs und Spiele der Disc gibt es nicht. Extras auf einem Abbild werden im Allgemeinen nicht als Titel angeboten; sind sie dir wichtig, lege sie als eigene MKV-Dateien ab.

## black-bars | Schwarze Balken
? Warum hat das Bild schwarze Balken? | Seitenverhältnis | Zoom | Bild füllen | Bild abgeschnitten
Das ist richtig so: Die meisten Kinofilme sind breiter (2,39:1) als ein Fernseher (16:9). Die App zeigt das ganze Bild und schneidet nichts ab; einen Zoom-Knopf gibt es nicht. Vielleicht bietet dein Fernseher einen.

**Balken an allen vier Seiten** oder fehlende Ränder: Der Fernseher skaliert. Stell ihn auf „Nur scannen“, „Full Pixel“ oder „16:9 1:1“. Zum Prüfen: in der App Einstellungen, Allgemein, „Diagnose“ einschalten, dann „Bildränder prüfen“: Während der Wiedergabe kannst du das Bild dort verschieben, verkleinern oder vergrößern und das für dieses Gerät speichern.

**Balken, die im Film selbst stecken,** etwa bei älteren DVDs: Vergrößern in „Bildränder prüfen“ entfernt sie. Vergrößerst du dagegen einen breiten Film auf volle Höhe, fehlt links und rechts etwas.

## frame-rate | Die Bildwiederholrate einstellen
? Wie stelle ich die Bildwiederholrate passend ein? | 24 Hz | Inhalt anpassen | 60 Hz | Bildrate
**Apple TV, einmal:** Einstellungen, Video und Audio, **Inhalt anpassen**: „Dynamikbereich anpassen“ und „Bildrate anpassen“ einschalten. Dann schaltet der Fernseher für den Film auf 24 oder 50 Hz; ein kurzes schwarzes Bild am Anfang ist normal.

**In der App:** Einstellungen, Wiedergabe, „Bildrate anpassen“ (an). **Mac:** zusätzlich „Im Vollbild Anzeige umschalten“. iPhone und iPad wählen selbst.

## offline | Zum Offline-Schauen herunterladen
? Kann ich auf dem iPhone herunterladen und offline schauen? | offline | Flugzeug
Nein, einen Download gibt es in der App noch nicht. Ausweg: den Film als Datei (MKV oder MP4) mit dem Finder oder der App „Dateien“ auf iPhone oder iPad kopieren und in Cinevia mit „Adresse & Dateien“, „Datei wählen …“ öffnen; das geht ohne Server und ohne Netz. Achte auf den Platz: Eine Blu-ray hat 25 bis 50 GB.

Mit Verbindung kannst du unterwegs schauen ([[away]]). Wünschst du es dir? `send_feedback`.

## airplay | AirPlay und Bild-in-Bild
? Kann ich per AirPlay streamen? | AirPlay | Bild-in-Bild | auf den Fernseher spiegeln
**AirPlay:** Die App hat keinen AirPlay-Knopf. Besser ist die App auf dem Apple TV: derselbe Kauf, volle Qualität, und das iPhone dient als Fernbedienung ([[iphone-remote]]). Die Bildschirmsynchronisierung von iOS haben wir nicht getestet.

**Bild-in-Bild:** auf iPhone, iPad und Mac, Knopf im Player oder beim Wechsel zum Home-Bildschirm; ohne Untertitel. Nicht am Apple TV.

## converter | Was der Umwandler macht
? Was macht der Umwandler und brauche ich ihn? | DVD umwandeln | Begleitton | Dolby-Spur | ffmpeg | rechnet der Umwandler DVDs auf 1080p hoch? | Filme schauen, während eine DVD umgewandelt wird
> {{operationsGuide}}
Ein zusätzliches Programm neben dem Server, das Arbeit **einmal im Voraus** erledigt; das Original fasst es nie an:

- DVD-Abbilder nach H.264 für Apple TV, iPhone, iPad;
- Dolby Digital Plus aus DTS- und TrueHD-Spuren;
- Text aus Bild-Untertiteln, kleine Vorschaubilder.

**Du brauchst ihn,** wenn du DVD-Abbilder hast und am Apple TV schaust, oder Filme, deren Ton nur in DTS, DTS-HD oder TrueHD vorliegt. Für den Ton im Browser unter „Einstellungen“ zusätzlich „Begleitton automatisch“ einschalten; es ist anfangs aus. Bei Blu-rays und 4K mit Dolby Digital nicht.

**Installieren** am Server: `sudo apt update && sudo apt install -y ffmpeg curl`, dann aus dem entpackten Archiv `sudo ./install-server.sh --converter --without-server`. Auf einem Pi 5 läuft eine DVD mit etwa 2,4-facher Geschwindigkeit, ein Zweistundenfilm braucht also rund 50 Minuten. Ein Nachtfenster wählst du unter „Einstellungen“. Auf einem anderen Rechner: [[converter-elsewhere]].

**Kein Hochrechnen:** Eine DVD behält ihre 720 x 576 Punkte. **Nebenbei schauen** geht; der Umwandler läuft mit niedriger Priorität.

## smoothing | Bewegungsglättung
? Was ist Bewegungsglättung und wie schalte ich sie ein? | Seifenoper-Effekt | 48 Bilder | Zwischenbilder
Sie berechnet zusätzliche Bilder zwischen den 24 eines Films, damit Schwenks ruhiger wirken. Manche mögen das, andere finden, es sieht nach Fernsehen aus.

**In der App** entscheidet sie nach einem Test des Geräts selbst, ob sie läuft; nie bei Dolby Vision, bei VC-1 oder ab 48 Bildern pro Sekunde. Selbst wählen, auch ausschalten: Einstellungen, Allgemein, „Diagnose“ einschalten, dann **Bewegungsglättung**.

**Im Voraus auf einem Mac** (macOS 15.4 oder neuer) kann der Umwandler eine geglättete Kopie berechnen: auf einem M5 Max etwa eine Stunde für einen Zweistundenfilm in 1080p, drei in 4K. Dolby Vision geht in dieser Kopie verloren; das Original bleibt.

## start-remote | Einen Film per Assistent starten und steuern
? Starte einen Film im Wohnzimmer. | Halte den Film an und spring zehn Minuten vor. | Sprachsteuerung | auf dem Apple TV abspielen
Diese öffentliche Hilfe kann das nicht: Sie hat keinen Zugriff auf dein Zuhause. Dein Assistent kann es, wenn er mit **deinem** Server verbunden ist ([[connect-assistant]]), ab Server {{awayServer}}, mit den Rechten `read` und `control`. Die Cinevia-App muss auf dem Apple TV geöffnet sein.

Dann einfach sagen: „Starte Dune im Wohnzimmer“, „Pause“, „Zehn Minuten vor“, „Wechsle auf Englisch“. Der Assistent meldet nur, was die App bestätigt hat.

Ohne Assistent: das iPhone als Fernbedienung ([[iphone-remote]]).

## keyboard | Tasten am Mac
? Gibt es Tastenkürzel in der Mac-App? | Leertaste für Pause, Pfeiltasten zum Springen | Bedienung mit der Tastatur
Bei der Wiedergabe: **Leertaste** Pause und weiter, **Pfeil links/rechts** zurück und vor, mit **Umschalt** 60 Sekunden, mit **Cmd** voriges und nächstes Kapitel. **Pfeil hoch/runter** lauter und leiser, **S** nächste Untertitel, **A** nächste Tonspur, **Cmd T** Liste mit Ton, Untertiteln und Kapiteln, **Cmd K** Kapitelleiste, **F** Vollbild, **I** Diagnose, **Esc** beendet die Wiedergabe. Cmd und Komma öffnet die Einstellungen.

## playback-stops | Der Film bricht mittendrin ab
? Der Film bricht mitten drin ab. | Verbindung verloren | Wiedergabe endet
Die App verbindet sich bis zu 60 Sekunden lang von selbst neu und macht an derselben Stelle weiter. Danach meldet sie „Die Verbindung zum Server ist abgebrochen.“; „Erneut versuchen“ setzt dort fort, wo du warst.

1. **Immer an derselben Stelle?** Wahrscheinlich ist die Datei dort beschädigt. Der Server kennzeichnet solche Filme; in der App listet Einstellungen, „Neu einlesen …“ sie auf (ab App {{remoteApp}}). Die Disc neu einlesen oder die Platte prüfen.
2. **An verschiedenen Stellen?** Netz: Kabel verwenden, Router neu starten. Pi: Das richtige Netzteil ist wichtig; `vcgencmd get_throttled` sollte `0x0` zeigen.
3. **Fällt die Platte aus?** `dmesg | tail -50` nach dem Abbruch; USB-Platten brauchen genug Strom.
4. `journalctl -u cinevia-server --since "1 hour ago"` zeigt, was der Server bemerkt hat.
5. Unterwegs: Die Verbindung oder dein Upload war zu langsam, oder der Zugang wurde beendet.

## start-language | Mit welcher Sprache und welchen Untertiteln ein Film startet
? Wie stelle ich die Tonsprache dauerhaft ein? | Untertitel kommen immer automatisch, dauerhaft abschalten | erzwungene Untertitel automatisch | startet auf Englisch
In der App: Einstellungen, **Wiedergabe**. Es gilt für jeden Film auf diesem Gerät.

- **Tonsprache:** anfangs „Wie das System“, also die Sprache des Geräts. Eine feste wählen, zum Beispiel Deutsch. Hat ein Film sie nicht, läuft die als Standard markierte Spur. Kommentare und Hörfilmfassungen werden übergangen, wenn sie so benannt sind.
- **Untertitel:** „Aus (nur erzwungene)“, das ist die Voreinstellung; „In der Systemsprache, wenn der Ton anders ist“; oder eine feste Sprache.
- **Bei einer Serie,** ab App {{kidsApp}}: Wählst du in einer Folge eine andere Ton- oder Untertitelsprache, starten die nächsten Folgen damit, auf diesem Gerät und für dieses Profil.

**Erzwungene Untertitel** (Übersetzungen fremdsprachiger Stellen, etwa von Außerirdischen) erscheinen von selbst, wenn der Film sie als entsprechend markierte Spur enthält; das gilt auch bei „Aus“, und abschalten lässt es sich nicht. Erscheinen sie nicht, ist die Spur wohl nicht markiert: von Hand wählen ([[tracks]]).

Kommen trotz „Aus“ Untertitel? Dann sind es erzwungene, oder sie sind fest im Bild.

## autoplay | Nächste Folge von selbst
? Kann ich abstellen, dass die nächste Folge von selbst startet? | nach einer Folge Schluss | Autoplay
Am Ende einer Folge zählt eine Karte zehn Sekunden herunter, dann beginnt die nächste: „Jetzt abspielen“ oder „Abbrechen“. Nach der letzten Folge einer Staffel und bei Filmen geschieht das nicht.

**Abschalten:** in der App Einstellungen, Wiedergabe, **Nächste Folge automatisch**; das gilt für dieses Gerät. Ein „Schaust du noch?“ gibt es nicht; für den Abend hat der Player eine Ausschaltzeit ([[tracks]]).

## slow-seek | Springen dauert lange
? Vorspulen dauert ewig, was tun? | Springen langsam | Verzögerung beim Spulen
1. **App aktualisieren:** {{remoteApp}} lädt die wahrscheinlichen Ziele im Voraus und springt viel schneller ([[app-update]]).
2. **Nur ein Film, ein MKV?** Wahrscheinlich fehlt ihm der Index. Verlustfrei neu schreiben: `mkvmerge -o neu.mkv alt.mkv` (Paket `mkvtoolnix`). Dateien von MakeMKV haben einen Index und brauchen das nicht.
3. **Alle Filme, vor allem 4K:** das Netz. Server und Apple TV per Kabel verbinden ([[wifi-or-cable]]).
4. **Nur der erste Start nach einer Pause ist langsam:** Die Platte hat geschlafen und muss anlaufen ([[disk-sleep]]).

Weiter langsam? Bitte Filmformat, Gerät und App-Version melden ([[report-bug]]).

## black-picture | Schwarzes Bild, aber Ton
? Das Bild bleibt schwarz, aber der Ton läuft | schwarzer Bildschirm | kein Bild
**Ein, zwei Sekunden schwarz am Anfang:** normal, der Fernseher schaltet auf Bildrate und HDR des Films um.

**Es bleibt schwarz:** Eine allgemeine Ursache kennen wir nicht, also eingrenzen:
1. Beenden, neu starten; das Apple TV neu starten. Die App aktualisieren ([[app-update]]).
2. Zeigt ein anderer Film derselben Art (4K, HDR, Blu-ray) ein Bild? Bleiben alle HDR- oder 4K-Filme schwarz: anderes HDMI-Kabel und anderen Eingang versuchen, und am Apple TV zum Testen Einstellungen, Video und Audio, „Dynamikbereich anpassen“ aus oder Format „4K SDR“.
3. Läuft derselbe Film auf iPhone oder Mac? Dann liegt es am Weg zum Fernseher; sonst an der Datei.
4. Nur dieser Film: das Format auf der Filmseite notieren (VC-1, HEVC, Dolby Vision, Profil) und melden ([[report-bug]]).
