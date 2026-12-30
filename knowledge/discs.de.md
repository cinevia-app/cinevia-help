## dvd | DVDs in Cinevia bringen
? Wie bekomme ich meine DVDs in Cinevia? | DVD einlesen | DVD kopieren | libdvdcss | dvdbackup
> {{repoDiscs}}/blob/main/docs/dvd.md
Du brauchst einen Mac oder Linux-Rechner mit einem beliebigen DVD-Laufwerk.

1. Programme installieren (Mac mit Homebrew): `brew install libdvdcss dvdbackup cdrtools ffmpeg`; dazu `git clone {{repoDiscs}}`.
2. Im Ordner `cinevia-sichern`, einmalig: in `~/.config/cinevia-sichern/config` das Ziel eintragen, `LIBRARY="/Volumes/Filme"` oder `LIBRARY="<benutzer>@<name>.local:/srv/filme"` (braucht einen SSH-Schlüssel, [[ssh-key]]).
3. Einlesen: `tools/rip.sh the-matrix "The Matrix (1999)"` (15 bis 30 Minuten, Abbild 4-8 GB).
4. Prüfen und auf den Server legen: `tools/verify.sh the-matrix`, `tools/file.sh the-matrix`.

Alternative mit Fenstern statt Befehlen: MakeMKV liest DVDs kostenlos in ein MKV; nenne es `The Matrix (1999).mkv` und kopiere es in deinen Filmordner.

**Abspielen:** Die Mac-App spielt DVDs direkt. Für Apple TV, iPhone und iPad wandelt der Server ein DVD-Abbild einmal um; dafür ist der Umwandler nötig ([[converter]]). Er wandelt nur Abbilder (ISO) um, kein DVD-Video in einem MKV; nimm also das Abbild, wenn du am Apple TV schauen willst.

## blu-ray | Blu-rays in Cinevia bringen
? Wie bekomme ich Blu-rays in Cinevia? | Blu-ray einlesen | MakeMKV
> {{repoDiscs}}/blob/main/docs/blu-ray.md
Du brauchst einen Mac oder Linux-Rechner (nur mit MakeMKV auch Windows), ein beliebiges Blu-ray-Laufwerk und MakeMKV (zum Ausprobieren kostenlos, danach mit gekauftem Schlüssel oder dem befristeten kostenlosen Beta-Schlüssel des Herstellers: [[disc-software]]).

- **Als vollständiges Abbild** (alle Fassungen, Kapitel, Extras): `tools/rip.sh the-matrix "The Matrix (1999)"` aus {{repoDiscs}}, dann `tools/verify.sh the-matrix` und `tools/file.sh the-matrix` (vorher das Ziel eintragen wie in [[dvd]]). 30 bis 90 Minuten, 25-50 GB.
- **Als MKV** (nur der Hauptfilm, einfacher): Disc in MakeMKV öffnen, den längsten Titel mit den gewünschten Spuren wählen, „Make MKV“, `The Matrix (1999).mkv` nennen und in deinen Filmordner kopieren.

Beide Wege erhalten Bild und Ton Bit für Bit. Danach erscheint der Film von selbst.

## uhd | 4K UHDs in Cinevia bringen
? Wie bekomme ich 4K UHDs in Cinevia und welches Laufwerk brauche ich? | 4K einlesen | LibreDrive | UHD-Laufwerk
> {{repoDiscs}}/blob/main/docs/4k-uhd.md | https://forum.makemkv.com/forum/viewtopic.php?f=16&t=19634
**Das Laufwerk entscheidet.** Ein gewöhnliches Blu-ray-Laufwerk reicht nicht; es muss BDXL lesen und im Modus „LibreDrive“ arbeiten:
- Pioneer BDR-S12, BDR-212, BDR-S13 oder X12/X13 mit Firmware von vor Dezember 2022 gehen, wie sie sind;
- LG WH16NS40/WH16NS60, BU40N, ASUS BW-16D1HT brauchen zuerst eine andere Firmware.
Die Liste führt das MakeMKV-Forum. Deins prüfen: `makemkvcon info disc:0 | grep -i libredrive`.

**Einlesen:** wie bei der Blu-ray, `tools/rip.sh dune "Dune (2021)"`, bis zu zwei Stunden, 50-100 GB, vorübergehend das Doppelte. Bei ganz neuen Discs kennt MakeMKV den Schlüssel vielleicht noch nicht; was dann hilft, steht in der Anleitung.

Dolby Vision und HDR bleiben in der Kopie erhalten. Als MKV läuft Dolby Vision von Discs als Dolby Vision; aus einem Abbild rechnen wir mit HDR10. Den Zielordner vorbereiten: wie in [[dvd]].

## hd-dvd | HD DVDs einlesen
? Wie lese ich HD DVDs ein? | HD-DVD-Laufwerk der Xbox 360 | HD DVD digitalisieren
> {{repoDiscs}}/blob/main/docs/hd-dvd.md
1. **Laufwerk:** ein HD-DVD-Laufwerk, meist das externe der Xbox 360, gebraucht. Es ist ein gewöhnliches USB-Laufwerk mit eigenem Netzteil. Blu-ray-Laufwerke lesen keine HD DVDs.
2. **Richtige Seite:** Combo-Discs haben auf einer Seite die HD DVD, auf der anderen eine normale DVD; die HD-Seite zeigt zum Laser. Der Ordner `HVDVD_TS` ist die HD-Fassung, `VIDEO_TS` nur die DVD.
3. **Einlesen** mit MakeMKV und `tools/rip.sh miami-vice-hddvd "Miami Vice (2006)"`, etwa eine Stunde, 15-30 GB. Ergebnis: Rohabbild und MKV.
4. **Name:** Das MKV muss auf `HD DVD` enden: `Miami Vice (2006) HD DVD.mkv`. Dann steht es neben einer DVD oder Blu-ray desselben Films.

**Abspielen:** Viele HD DVDs nutzen VC-1; das braucht App {{remoteApp}} oder neuer. DTS und TrueHD: [[sound-formats]].

## legal | Darf ich meine Discs kopieren?
? Darf ich meine Discs kopieren? | Ist das Einlesen legal? | Kopierschutz und Recht | Privatkopie
> {{repoDiscs}}/blob/main/docs/legal.md
Eine Zusammenfassung, keine Rechtsberatung:

- **Deutschland:** Die Privatkopie ist erlaubt (§ 53 UrhG), das Umgehen eines Kopierschutzes verboten (§ 95a); bei ausschließlich privatem Gebrauch keine Straftat (§ 108b), zivilrechtliche Ansprüche sind möglich.
- **Österreich:** Privatkopie erlaubt; Umgehen: zivilrechtliche Ansprüche (§ 90c UrhG) und auf Verlangen des Verletzten strafbar (§ 91), mit einer Ausnahme für die Vervielfältigung zum eigenen Gebrauch.
- **Schweiz:** Eigengebrauch erlaubt; das Umgehungsverbot kann bei erlaubter Verwendung nicht durchgesetzt werden (Art. 39a Abs. 4 URG).
- **USA:** keine Ausnahme für Privatkopien von Filmen, Umgehen verboten (17 U.S.C. § 1201).
- **Vereinigtes Königreich:** keine Ausnahme für Privatkopien; zivilrechtliche Ansprüche beim Umgehen.

Fast alle Film-Discs sind geschützt. Weitergeben oder Anbieten von Kopien ist nirgends gedeckt. Einzelheiten mit den Gesetzestexten stehen in der Anleitung. Cinevia selbst entschlüsselt nichts und enthält keine Schlüssel; ob du deine Discs kopierst, entscheidest du.

Cinevia selbst entschlüsselt nichts. Das machen vorher die Leseprogramme: MakeMKV für Blu-ray, 4K und (als MKV) DVD, oder `libdvdcss` für DVD-Abbilder ([[dvd]]).

## disc-software | Programme zum Einlesen und was sie kosten
? Welche Software brauche ich zum Einlesen und was kostet sie? | MakeMKV Preis | Beta-Schlüssel | Werkzeuge
> https://www.makemkv.com/buy/ | {{repoDiscs}}/blob/main/docs/software.md
- **MakeMKV:** DVDs kostenlos. Blu-ray, 4K UHD und HD DVD in der Testzeit kostenlos, danach mit gekauftem Schlüssel (aktueller Preis: https://www.makemkv.com/buy/) oder dem kostenlosen Beta-Schlüssel aus dem Forum des Herstellers, der alle ein bis zwei Monate zu erneuern ist.
- **libdvdcss, dvdbackup, cdrtools oder genisoimage, ffmpeg:** kostenlos und quelloffen. Mac: `brew install libdvdcss dvdbackup cdrtools ffmpeg`. Debian/Ubuntu: `sudo apt install dvdbackup genisoimage ffmpeg` und `libdvd-pkg` für libdvdcss.
- **cinevia-sichern** ({{repoDiscs}}): unsere kostenlose Anleitung mit kleinen Werkzeugen, die diese Programme aufrufen, prüfen und ablegen.

## drive-on-server | Discs direkt am Raspberry Pi auslesen
? Kann ich eine Disc ins Laufwerk am Pi legen und sie wird automatisch eingelesen? | Laufwerk am Server | automatisches Rippen | liest Cinevia Discs selbst ein
**Nein, nicht automatisch.** Der Server spielt nur Dateien; beim Einlegen einer Disc startet nichts. Eine Disc liest du mit MakeMKV oder unseren kostenlosen Skripten aus {{repoDiscs}} aus, von Hand gestartet, zum Beispiel `tools/rip.sh <kurzname> "Titel (Jahr)"`.

**Kann das Laufwerk am Pi hängen?** Wahrscheinlich: Die Skripte sind für Linux und macOS geschrieben, und MakeMKV lässt sich für 64-Bit-ARM bauen. Mit einer echten Disc am Raspberry Pi haben wir es nicht erprobt. Bewährt ist ein Mac oder PC mit dem Laufwerk und das Kopieren der fertigen Datei auf den Server ([[upload]]). Je Disc-Art: [[dvd]], [[blu-ray]], [[uhd]], [[hd-dvd]].

## formats | Unterstützte Dateiformate
? Welche Dateiformate werden unterstützt? | Container | Codecs | MKV, MP4, ISO, AVI | Spielt es AV1? | BDMV-Ordner, ausgepackte Disc
**Dateien:** MKV, MP4, M4V, MOV, M2TS/TS, VOB und Disc-Abbilder ISO/IMG/UDF von DVD, Blu-ray und 4K UHD. AVI, WMV und WebM erscheinen in der Mediathek, das Abspielen verspricht die App dafür aber nicht. Eine HD DVD kommt als MKV hinein.

**Bild:** H.264 und HEVC überall, bis 4K mit 60 Bildern; VC-1 ab App {{remoteApp}} (nicht mit Halbbildern); MPEG-2 (DVD) direkt nur in der Mac-App, sonst nach dem Umwandeln. **Nicht:** AV1.

**HDR:** [[hdr]]. **Ton:** [[sound-formats]]. **Untertitel:** PGS, VobSub, SRT und Dateien neben dem Film ([[own-subtitles]]).

Blu-rays und DVDs als Abbild oder MKV ablegen, nicht als ausgepackten Ordner (`BDMV`, `VIDEO_TS`): Dort sieht der Server nur einzelne Clips.

## old-formats | AVI, WMV, MPG, digitalisierte VHS
? Kann Cinevia AVI-Dateien abspielen? | avi | wmv, mpg, vob | digitalisierte VHS-Kassetten und Laserdiscs
- **AVI und WMV:** erscheinen in der Mediathek, spielen in der App aber nicht.
- **MPG (MPEG-2):** spielt nur am Mac. Unser Umwandler verarbeitet nur DVD-Abbilder, keine einzelnen Dateien.

**Wandle sie also vorher selbst um,** zum Beispiel mit dem kostenlosen HandBrake: H.264 in MKV oder MP4, bei VHS mit Deinterlacing („Decomb“ oder „Yadif“). Enthält die AVI schon H.264, genügt `ffmpeg -i alt.avi -c copy neu.mkv`, ohne Verlust. Nenn die neue Datei `Titel (Jahr).mkv`; Endungen wie `.avi` können auch die Zuordnung stören. Alle Formate: [[formats]].

## mkv-or-iso | MKV oder Abbild (ISO)?
? Soll ich als MKV oder ISO archivieren? | Abbild oder MKV, was ist besser | ganze Disc oder nur Hauptfilm
Beide erhalten Bild und Ton genau wie auf der Disc.

- **MKV:** nur was du auswählst, kleiner, spielt fast überall, eine Datei pro Film. **Besser bei 4K mit Dolby Vision:** Aus einem MKV läuft es als Dolby Vision, aus einem Abbild rechnen wir mit HDR10.
- **Abbild (ISO):** die ganze Disc mit allen Fassungen und Extras, fürs Archiv; größer. Cinevia spielt daraus den Hauptfilm, ohne Disc-Menüs. **Nötig bei DVDs,** die auf Apple TV, iPhone oder iPad laufen sollen, denn umgewandelt werden nur Abbilder.
- **TrueHD** ohne seinen Dolby-Digital-Kern, wie in einem MKV üblich, bleibt ohne Umwandler stumm ([[sound-formats]]).

Kurz: DVD als Abbild, Blu-ray nach Geschmack, 4K als MKV, HD DVD als MKV. Willst du alles behalten, nimm beides.

## film-names | Filme benennen
? Wie müssen Filme benannt werden? | Dateinamen | Ordnerstruktur für Filme | Jahr im Namen | Director's Cut und Kinofassung desselben Films
> {{repoDiscs}}/blob/main/docs/filing.md
**`Titel (Jahr).endung`**, zum Beispiel `The Matrix (1999).mkv`. Das Jahr ist wichtig: Es trennt Neuverfilmungen und gleichnamige Filme. Beides muss im **Dateinamen** stehen: Der Ordnername wird nicht gelesen, `The Matrix (1999)/movie.mkv` (wie bei Kodi) wird also nicht erkannt, und mehrere Dateien namens `movie.mkv` können sogar zu einem Titel verschmelzen. Wie du die Ordner anordnest, ist egal.

- Sichere Zuordnung ohne Raten: die TMDB-Nummer anhängen, `Die fabelhafte Welt der Amélie (2001) {tmdb-194}.mkv`; auch `{imdb-tt0211915}` geht.
- Punkte statt Leerzeichen sind in Ordnung: `The.Matrix.(1999).mkv`.
- Was nach dem Jahr steht, wird nicht beachtet: `Dune (2021) - HDR10.mkv`.
- HD DVD: `Miami Vice (2006) HD DVD.mkv`.
- Dateien, die mit einem Punkt beginnen oder auf `.part` enden, werden übersprungen, praktisch während des Kopierens.

Trailer und Extras in einem Filmordner, auch in Unterordnern wie `Extras`, erscheinen als eigene Titel (mehrere mit gleichem Namen als einer); lege sie außerhalb der hinzugefügten Ordner ab.

## split-film | Ein Film auf zwei Discs oder in zwei Dateien
? Wie benenne ich einen Film, der auf zwei Discs verteilt ist? | CD1 CD2, Teil 1 und Teil 2 | fügt Cinevia zwei Teile zusammen? | langer Film auf zwei Discs
Cinevia **fügt Teile nicht zusammen und spielt sie nicht nacheinander ab**; jede Datei ist ein eigener Titel.

- **Am besten:** beide vorher zu einer Datei verbinden, zum Beispiel kostenlos und verlustfrei mit MKVToolNix („anhängen“), und `Titel (Jahr).mkv` nennen.
- **Getrennt lassen:** `Titel (1999) - disc1.mkv` und `Titel (1999) - disc2.mkv`. Der Server erkennt sie dann über die gemeinsame Laufzeit als Teile. Beide Titel tragen denselben Namen. Fragt der Server unter „Prüfen“, ob es derselbe Film ist, wähle **verschiedene Filme**, nicht „Zusammenführen“.

## makemkv-names | Dateien, die title_t00.mkv heißen
? Meine Dateien heißen alle TITLE_t00.mkv, muss ich sie umbenennen? | Dateinamen von MakeMKV | viele Dateien auf einmal umbenennen | nichtssagende Dateinamen
Solche Namen sagen nichts über den Film, eine Zuordnung ist also nicht zu erwarten; der Ordnername wird nicht gelesen. **Benenne um, bevor du den Ordner hinzufügst:** Gleich benannte Dateien in verschiedenen Ordnern können sonst als Fassungen eines einzigen Titels landen. Cinevia selbst benennt nie um. Drei Wege:

- **Am Computer umbenennen** in `Titel (Jahr).mkv` ([[film-names]]); am Mac im Finder mehrere markieren und „Umbenennen“ wählen.
- **Eine Liste statt Umbenennen:** eine Textdatei `existing.csv` in den Filmordner legen, mit Semikolon getrennt. Die erste Spalte ist der Dateiname ohne Endung oder der Name des Ordners, in dem die Datei liegt. Danach den Server neu starten.

```
short_name;title
the-matrix;Matrix (1999)
```

- **Nachträglich einzeln:** in der App „Zuordnung ändern“, oder ein Assistent an deinem Server erledigt es ([[correct-match]]). Umbenennen ist dann nicht nötig.

## series-names | Serien benennen und ablegen
? Wie müssen Serien benannt und abgelegt werden? | Folgen | Staffelordner | S01E01 | Reihenfolge der Folgen
> {{repoDiscs}}/blob/main/docs/series.md
**Eine Folge je Datei:** `Akte X S01E05.mkv`. `1x05` geht auch. Mit Jahr, wenn es mehrere Serien dieses Namens gibt: `Battlestar Galactica (2004) S01E01.mkv`. Ordner wie `Akte X/Staffel 1/` sind in Ordnung, der Serienname muss aber im **Dateinamen** stehen.

**Eine Doppelfolge:** `Akte X S01E01-E02.mkv`.

**Eine ganze Disc als Abbild:** `Akte X S01E01-E04.iso`. Cinevia teilt sie in Folgen, wenn die Disc genau so viele passende Stücke enthält (je 15 bis 90 Minuten); sonst bleibt sie ein Titel. Bei manchen Discs weicht die Reihenfolge der Stücke von der der Folgen ab: Vergleiche die ersten.

Sonderfolgen: `S00E01` wird als Staffel 0 angenommen; Discs nur mit Extras lässt du am besten weg.

## plex-library | Eine vorhandene Plex-Bibliothek nutzen
? Kann ich meine vorhandene Plex-Bibliothek weiterverwenden? | Umzug von Plex, Jellyfin, Kodi | Trakt, Verlauf, poster.jpg | NFO-Dateien
Ja, die **Dateien** so, wie sie sind: denselben Ordner als Quelle hinzufügen. **Datei**namen nach Plex-Art (`Film (Jahr).mkv`, `S01E05`) und Marken wie `{tmdb-...}` und `{imdb-...}` werden verstanden. Nichts wird umbenannt oder verschoben, und Plex kann denselben Ordner weiter nutzen.

**Nicht übernommen** werden Gesehen-Status, Playlists, Sammlungen, selbst gewählte Poster, `poster.jpg`, `fanart.jpg` und NFO-Dateien (auch die von Kodi). Serien brauchen ihren Namen im Dateinamen; eine Datei, die nur `S01E05.mkv` heißt und in einem Serienordner liegt, solltest du umbenennen, ebenso `Film (Jahr)/movie.mkv`: Der Ordnername wird nicht gelesen. Eine Marke `{edition-...}` wird übergangen. Auch aus Trakt gibt es keine Übernahme.

Tipp: Cinevia den Ordner zuerst nur lesend geben und das Ergebnis ansehen.

**Von Jellyfin oder Emby** genauso: Auch Marken wie `[tmdbid-…]` werden verstanden. Ausgepackte Disc-Ordner (`BDMV`, `VIDEO_TS`), die Jellyfin spielt, kann Cinevia nicht; daraus ein MKV oder Abbild machen: `makemkvcon mkv --minlength=3600 file:/pfad/zum/ordner all /ziel`.

## several-versions | Mehrere Fassungen desselben Films
? Was mache ich mit mehreren Fassungen desselben Films? | Director's Cut und Kinofassung | Blu-ray und 4K desselben Films
Einfach alle hineinlegen. **DVD, Blu-ray, 4K UHD und HD DVD bleiben nebeneinander sichtbar**, jede mit ihrer Kennzeichnung; du wählst, welche läuft.

Ein Disc-Abbild und das MKV derselben Disc werden ein Titel mit Auswahl der Fassung auf der Filmseite. Gehören zwei Einträge zusammen, fragt die App „Gleicher Film?“: **Zusammenlegen** oder **Getrennt halten**; im Browser auf der Seite „Prüfen“.

Director's Cut und Kinofassung: Was im Dateinamen nach dem Jahr steht, wird nicht als Bezeichnung angezeigt. Drei Schnittfassungen sind also drei Titel; die Laufzeit auf der Filmseite unterscheidet sie. Fragt die App „Gleicher Film?“, **Getrennt halten** wählen; das merkt sie sich.

## itunes-drm | Gekaufte iTunes-Filme
? Kann ich gekaufte iTunes-Filme abspielen? | DRM | Käufe in der Apple-TV-App | Amazon-Downloads | geschützte Dateien
Nein. Bei Apple, Amazon und anderen gekaufte Filme sind kopiergeschützt und laufen nur in den Apps dieser Anbieter. Cinevia spielt Dateien ohne DRM. Deine Käufe bleiben in der Apple-TV-App auf demselben Gerät verfügbar.

## files-unchanged | Verändert Cinevia meine Dateien?
? Verändert Cinevia meine Dateien? | umbenennen, verschieben, löschen
**Keine Filmdatei wird geändert, umbenannt, verschoben oder gelöscht.** Was Cinevia neben deine Filme legt, wenn der Ordner beschreibbar ist:

- `<film>.cinevia.json`: eine kleine Datei mit der Zuordnung und einer Nummer für den Titel. Darüber findet derselbe Server Fortschritt und Merkliste nach einem Umzug der Datei wieder; für einen neuen Server brauchst du die Sicherung ([[backup]]). Aus mit `"sidecars": false`.
- mit dem Umwandler: eine zusätzliche Tondatei oder eine umgewandelte Kopie einer DVD. Das Original bleibt.
- auf Wunsch einen Ordner für die Sicherung des Katalogs.

Willst du ganz sichergehen, binde die Filme nur lesend ein; bis auf diese Zusatzdateien funktioniert alles.

## own-subtitles | Eigene Untertitel dazulegen
? Kann ich eigene Untertitel dazulegen? | SRT-Datei | externe Untertitel | Dateiname der Untertitel
Ja: die Datei neben den Film legen, gleicher Name plus Sprache: Film `Dune (2021).mkv`, Untertitel `Dune (2021).de.srt`. Formate: **SRT, ASS, SSA, VTT**. Kennzeichen: `Dune (2021).de.forced.srt` für erzwungene, `.de.sdh.srt` für Hörgeschädigte. Höchstens 32 Dateien je Film mit je 8 MB.

Nach dem nächsten Einlesen stehen sie in der Spurauswahl des Films. Bei ASS kommt der Text an, nicht die besondere Gestaltung. `.sup` und `.idx/.sub` als eigene Dateien werden nicht gelesen, in einem MKV schon.

## upload | Filme vom Handy oder Computer hochladen
? Kann ich Filme vom Handy oder Computer hochladen? | Filme auf den Server kopieren | Dateien übertragen
Einen Upload in App oder Browser gibt es nicht. Du kopierst die Dateien auf die Platte des Servers:

- **Mac oder Linux:** `rsync -a --partial --progress "Dune (2021).mkv" <benutzer>@<name>.local:/srv/filme/` (setzt nach einem Abbruch fort).
- **Windows:** WinSCP mit SFTP oder `scp` in der PowerShell.
- **Netzlaufwerk:** den Ordner am Server mit Samba freigeben, oder die Platte direkt an den Rechner stecken.

Dein Benutzer braucht Schreibrechte im Ordner. Neue Dateien auf einer lokalen Platte werden von selbst bemerkt, sobald sie nicht mehr wachsen; auf Netzlaufwerken innerhalb von 10 Minuten oder sofort mit „Quellen“, „Jetzt einlesen“. Einzelne Dateien öffnet die App auf iPhone, iPad und Mac auch ohne Server.

## music-photos | Musik und Fotos
? Kann ich Musik oder Fotos verwalten? | Musiksammlung | eigene Videos | Live-TV
Nein. Cinevia ist nur für Filme und Serien da; Musik, Fotos, Live-TV und Aufnahmen verwaltet es nicht. Eigene Videos in einem unterstützten Videoformat gehen: Sie erscheinen unter ihrem Dateinamen, ohne Zuordnung.

## read-errors | Die Disc lässt sich nicht ganz lesen
? Disc hat Kratzer, das Auslesen bricht ab | Lesefehler | beschädigte Disc | Einlesen hängt
1. **Reinigen:** weiches Tuch, von der Mitte nach außen, nie im Kreis. Noch einmal einlesen.
2. **Ein anderes Laufwerk** liest oft, was das erste nicht schafft. Das ist der wirksamste Schritt.
3. **In Ruhe lesen:** kurzes Kabel, kein Hub, eigenes Netzteil fürs Laufwerk, abkühlen lassen.
4. **Blu-ray, 4K:** den ersten Versuch behalten und unter einem anderen Kurznamen noch einmal lesen; die Fehler liegen oft an anderen Stellen, und die guten Dateien beider Versuche lassen sich zusammensetzen ([Anleitung]({{repoDiscs}}/blob/main/docs/checking.md)).
5. **DVD:** `ddrescue` liest um beschädigte Stellen herum und versucht sie später erneut.

Das Skript `tools/rip.sh` hält mit einer Meldung an und behält, was es gelesen hat. Eine unvollständige Kopie abzulegen lohnt nicht: Der Film würde an der Stelle anhalten. Hilft nichts, ist die Disc gebraucht noch einmal zu kaufen meist der günstigste Weg.

## check-rip | Ist die Kopie vollständig und richtig?
? Wie prüfe ich, ob eine Kopie gut ist? | Bit für Bit | Prüfsumme | Discs behalten oder verkaufen
1. **Beim Auslesen:** Keine Lesefehler im Protokoll ist das wichtigste Zeichen. Mit Fehlern: [[read-errors]].
2. **Später:** `tools/verify.sh` aus {{repoDiscs}} vergleicht das Abbild mit der Prüfsumme von damals. So bemerkst du Schäden auf der Platte; dass der Film spielt, beweist es nicht.
3. **Abspielen:** Anfang, Mitte, ein Kapitel gegen Ende und die letzten Minuten ansehen. Beschädigte Dateien, die der Server bemerkt hat, listet er auf (Assistent: `search_titles` mit `damaged`).
4. Behalte die Discs: Sie sind die beste Sicherungskopie und der Beleg, dass sie dir gehören. Was nach einem Verkauf gilt, hängt vom Recht deines Landes ab; Rechtsberatung geben wir nicht ([[legal]]).

**Zwei Laufwerke zugleich:** je Lauf das Laufwerk angeben, `DRIVE="/dev/sr1"` und `MAKEMKV_SOURCE="disc:1"`; nie zwei Programme an einem Laufwerk. Zwei Läufe gleichzeitig haben wir nicht erprobt.

**Kommentarspuren und Kapitel** bleiben im Abbild, mit `remux.sh` und bei unserer DVD-Umwandlung erhalten. In MakeMKV die Spuren selbst ankreuzen.

## which-title | Viele gleich lange Titel auf einer Disc
? Eine Disc zeigt 60 gleich lange Titel, welcher ist der richtige Film? | Täusch-Playlists | falsche Playlists | welcher Titel in MakeMKV
Dutzende fast gleich lange Titel sind ein Kopierschutz: Nur einer hat die Stücke in der richtigen Reihenfolge. An Länge und Größe erkennst du ihn nicht.

1. `tools/playlists.py <Disc-Ordner>` aus {{repoDiscs}} kennzeichnet Wiederholungen (`loop`) und Kopien.
2. Im MakeMKV-Forum nach dem Titel suchen; die richtige Playlist-Nummer (etwa `00800.mpls`) ist meist bekannt.
3. Oder die Disc mit einem lizenzierten Player abspielen, der die laufende Playlist anzeigt.
4. Diese Playlist schreiben: `tools/remux.sh --playlist <Nummer>`, oder sie in MakeMKV wählen. Danach einige Stellen prüfen: Springen Szenen, war es die falsche.

**Als ganzes Abbild** kannst du die Wahl auch Cinevia überlassen; es nimmt den Hauptfilm automatisch, meist, aber nicht immer den richtigen ([[extras-branching]]).

## disc-not-opened | MakeMKV: „Failed to open disc“
? Meine UHD wird nicht erkannt, MakeMKV sagt Failed to open disc | MakeMKV sieht die Disc nicht | Laufwerk liest keine 4K-Discs | Schlüssel für neue Disc fehlt
Grenz es in dieser Reihenfolge ein:

1. **Geht eine andere Disc?** Nimm eine normale Blu-ray: Öffnet sie sich, sind Laufwerk und Kabel in Ordnung. Geht keine: anderer USB-Anschluss, kein Hub, eigenes Netzteil; unter Linux muss der Benutzer in der Gruppe `cdrom` sein.
2. **Nur 4K-Discs scheitern:** Dann liegt es meist am Laufwerk. Es muss UHD so lesen können, wie MakeMKV es braucht („LibreDrive“); MakeMKV zeigt das in den Laufwerksangaben. Das kann nicht jedes Blu-ray-Laufwerk, auch wenn „4K“ draufsteht ([[uhd]]).
3. **Nur diese eine Disc:** reinigen, von innen nach außen wischen. Bei ganz neuen Titeln kann der Schlüssel fehlen: MakeMKV und seine Schlüsseldatei aktualisieren ([[uhd]]) oder es einige Wochen später noch einmal versuchen.
4. **MakeMKV selbst:** aktuelle Version? Beta-Schlüssel abgelaufen? Das steht dann im Protokoll.

Lesefehler mitten auf der Disc: [[read-errors]].

## episode-order | Folgen in falscher Reihenfolge oder als einzelne Filme
? Die Folgen auf der Blu-ray sind durcheinander | Folgen erscheinen als einzelne Filme statt als Serie | falsche Folgennummer | Tatort
**Falsche Reihenfolge aus einem Disc-Abbild:** Cinevia nummeriert die Folgen in der Reihenfolge der Playlists auf der Disc, und das ist nicht immer die Sendereihenfolge. Laufzeiten und erste Szenen mit einer Folgenliste vergleichen. Dann entweder
- **in der App korrigieren** (Verwalterzugang): auf der Seite der Folge „Zuordnung ändern“, Art Folge, Serie, Staffel und Folge setzen, für jede betroffene; oder
- **jede Folge als eigene Datei schreiben**, mit richtigem Namen: `tools/remux.sh --to-library --playlist 3 --title "Serie S02E01" serie-s02-d1` aus {{repoDiscs}}. Das ist der klarste Weg.

**Folgen erscheinen als Filme:** Im Dateinamen fehlen Staffel und Folge. `Serie S01E05.mkv` wird erkannt, der Ordnername wird nicht gelesen. Umbenennen, dann im Browser „Quellen“, „Jetzt einlesen“. Reihen ohne Staffeln (wie Tatort): Staffel und Folge so nehmen, wie TMDB sie führt; oder einzeln wie oben korrigieren ([[series-names]]).

## extras-branching | Bonusmaterial, Trailer, Seamless Branching
? Was ist mit dem Bonusmaterial? | Extras einer Disc | Seamless Branching | falscher Hauptfilm
**Extras:** Aus einem Disc-Abbild zeigt Cinevia nur den Hauptfilm oder die Folgen einer Serie. Bonusmaterial wird nicht angeboten. Möchtest du eins haben, schreib es als MKV mit eigenem Namen; dann erscheint es als eigener Titel. Dasselbe gilt für Extras und Trailer, die als Dateien in einem Filmordner liegen, auch in Unterordnern wie `Extras`: Jede Datei wird ein eigener Titel. Willst du das nicht, lege sie außerhalb der hinzugefügten Ordner ab.

**Seamless Branching** (der Film besteht aus vielen Stücken, damit mehrere Fassungen auf eine Disc passen): Cinevia folgt der Playlist der Disc und spielt die Stücke als einen Film. Jede solche Disc haben wir nicht getestet; stockt eine oder knackt der Ton an einer Nahtstelle, bitte Titel und Zeit melden ([[report-bug]]).

**Falscher Film oder falsche Reihenfolge aus einem Abbild:** Der Hauptfilm wird automatisch gewählt und lässt sich in der App nicht ändern. Ausweg: die richtige Playlist als MKV schreiben, mit MakeMKV oder `tools/remux.sh --playlist <Nummer>` aus {{repoDiscs}}.

## imports-3d | 3D-Discs, Regionalcodes, PAL und NTSC
? Spielen 3D-Blu-rays? | Regionalcode, Discs aus den USA, Region A | PAL- und NTSC-DVDs | importierte Discs
- **3D-Blu-ray:** kein 3D. Der Film sollte in 2D erscheinen, weil Cinevia das Bild für das zweite Auge übergeht; mit einer echten 3D-Disc haben wir es nicht erprobt.
- **Blu-ray Region A, B, C:** beim Auslesen kein Hindernis. Nur Abspielprogramme prüfen die Region; die Kopie hat keine mehr. 4K-Discs haben gar keine.
- **DVD-Region:** Das Laufwerk selbst merkt sich eine Region und erlaubt nur etwa fünf Wechsel. Die üblichen Programme kommen darum herum, irgendeine Region muss aber eingestellt sein. Lass sie, wie sie ist.
- **PAL und NTSC:** Beides geht, einzustellen ist nichts. Beim Umwandeln behält PAL seine 25 Bilder je Sekunde, Filme auf NTSC-Discs bekommen ihre 24 zurück.

