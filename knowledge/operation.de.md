## server-health | Ist mein Server in Ordnung?
? Läuft mein Server und ist alles in Ordnung? | Serverzustand | Diagnose
- **Browser:** `https://<name>.local:8443/web/`, Seite „Server“.
- **Am Rechner:** `systemctl status cinevia-server` (sollte „active (running)“ zeigen) und `sudo cinevia-server diagnose`; das prüft Ordner, Platz, Sicherung und Netz und nennt zu jedem Problem den nächsten Schritt.
- **Assistent** an deinem Server: „Ist mit meinem Server alles in Ordnung?“

„Eingeschränkt“ (in der API „limited“) heißt: Er läuft, aber etwas braucht Aufmerksamkeit: zu wenig Platz, die neueste Sicherung lässt sich nicht zurückspielen, ein Neustart nach einem Absturz, ein Umwandler ohne sein Programm. Eine ausgeschaltete Sicherung wird hier nicht gemeldet. Unlesbare Ordner: [[folder-unreadable]].

Diese öffentliche Hilfe kann deinen Server nicht ansehen; du kannst die Ausgabe von `diagnose` hier einfügen, ich erkläre sie.

**Wie voll ist die Platte?** Am Server: `df -h`. Ein mit deinem Server verbundener Assistent braucht `manage`, um den Platz zu sehen (`diagnose`); `read` reicht nicht.

## update-server | Den Server aktualisieren
? Wie aktualisiere ich den Server? | neue Version | Update | automatische Updates | verliere ich beim Update Profile oder Mediathek? | nach dem Update fehlt eine Funktion | Wie lange bekommen alte Versionen Korrekturen? | welche Serverversion läuft bei mir?
> {{serverReleases}}
Aktuelle Version: Werkzeug `latest_version`.

- **Im Browser** (mit Skript oder Paket installiert): „Server“, „Jetzt nachsehen“, dann **Einspielen**. Der Server prüft die Signatur, startet neu und geht von selbst auf die alte Version zurück, wenn die neue nicht binnen 30 Sekunden läuft. Schaut gerade jemand, wartet er bis zu zehn Minuten und installiert sonst nicht; nur „Trotz Stream einspielen“ unterbricht den Film.
- **Debian-Paket:** oder `sudo apt install ./cinevia_<neue Version>_arm64.deb`.
- **Docker:** `docker compose pull && docker compose up -d`.
- **Einrichtungshilfe:** Startest du sie mit `npx`, musst du nichts tun.

Nach neuen Versionen sieht er jede Nacht, installiert aber nie von allein. **Deine Daten bleiben:** Katalog, Fortschritt und gekoppelte Geräte liegen im Datenordner (Docker: im Volume unter `/data`), nicht im Programm; die neue Version passt die Datenbank beim ersten Start selbst an. Vor einem Update wird nicht gesichert, also vorher eine Sicherung machen, wenn deine nicht täglich läuft ([[backup]]). Zurück (Skript und Paket): `sudo /usr/local/share/cinevia/tools/update.sh --rollback`; das stellt das Programm wieder her, nicht die Datenbank. App und Server aktualisierst du unabhängig; eine neuere App zeigt, was ein älterer Server nicht kann.

**Profile, Merkliste, Fortschritt, Zuordnungen und Kopplungen bleiben.** Fehlt danach eine Funktion? Was sich geändert hat, steht in den Versionshinweisen ({{serverReleases}}); sag uns, was du vermisst ([[suggest-idea]]), und geh bis dahin zurück, wenn du sie brauchst.

**Alte Versionen:** Korrekturen bekommt nur die neueste Ausgabe. Du musst nicht oft aktualisieren, eine Sicherheitskorrektur gibt es aber nur so.

**Welche Version läuft?** Browser, Seite „Server“; am Rechner `curl -sk https://localhost:8443/api/v2/server`.

## backup | Katalog und Einstellungen sichern
? Wie sichere ich Katalog und Einstellungen? | Backup | Zuordnungen und Fortschritt sichern | stehen Passwörter in der Sicherung? | Sicherung bei Dropbox ablegen
> {{operationsGuide}}
Die Sicherung enthält Katalog, Zuordnungen, Fortschritt, gekoppelte Geräte, Einstellungen und Zertifikat, **nicht die Filme**.

**Von selbst:** Hat der Installer eine Platte eingebunden, läuft sie täglich um 3:30 Uhr nach `<platte>/.cinevia-backup`, mit 7 Ständen. In allen anderen Fällen ist sie aus: Debian-Paket, Docker und auch beim Skript, wenn die Platte schon eingebunden war. Im Browser unter „Einstellungen“ einschalten, mit Uhrzeit und Ordner (auf einer anderen Platte als der des Servers).

**Einmal von Hand.** Zuerst den Ordner anlegen (auch nötig, wenn der Browser meldet, dass er dort nicht schreiben darf):
`sudo install -d -m 700 -o cinevia -g cinevia /srv/filme/.cinevia-backup`
`sudo -u cinevia cinevia-server backup --data /var/lib/cinevia --configuration /etc/cinevia/configuration.json --after /srv/filme/.cinevia-backup --keep 7`

Der Server liest jede Sicherung zur Probe. **Filme** kopierst du selbst auf eine zweite Platte, zum Beispiel `rsync -a /srv/filme/ /srv/kopie/`.

**Wähl einen Ordner auf einer anderen Platte.** Ohne ihn liegen die Sicherungen im Datenordner auf derselben Karte und gehen mit ihr verloren. Aufgehoben werden nur die neuesten sieben.

**Privat halten:** Die Sicherung enthält den Schlüssel des Servers und Zugangsdaten. In eine Cloud wie Dropbox nur verschlüsselt, zum Beispiel mit `gpg -c` oder in einem verschlüsselten Archiv.

## restore | Eine Sicherung wiederherstellen
? Wie stelle ich eine Sicherung wieder her? | Der Pi ist kaputt, wie komme ich schnell zurück? | SD-Karte defekt
**Neuer oder defekter Rechner:**
1. Neue Karte mit demselben Namen wie vorher schreiben ([[pi-os]]), die Platte mit Filmen und Sicherung anschließen.
2. Das Archiv derselben oder einer neueren Version von {{serverReleases}} laden und entpacken.
3. In seinem Ordner: `sudo ./install-server.sh --restore`. Liegt die Sicherung woanders: `--backup /pfad` anhängen.

Katalog, Fortschritt, Kopplungen und im Browser gewählte Filmordner sind wieder da; die Geräte bleiben gekoppelt. **Nicht** zurückgespielt wird `/etc/cinevia/configuration.json`: Hast du den Filmordner bei der Installation angegeben oder den Port geändert, die Platte zuerst an derselben Stelle einbinden und `--source /srv/filme` und `--port …` anhängen. Die alte Datei liegt im Sicherungsordner.

**Nur ein früherer Stand auf demselben Rechner:**
`sudo systemctl stop cinevia-server`
`sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <Sicherungsordner> --without-configuration --probe` (prüft nur)
dasselbe ohne `--probe`, dann `sudo systemctl start cinevia-server`.

**Gibt es eine?** Hat der Installer deine Platte eingebunden, wurde sie täglich im versteckten Ordner `<Platte>/.cinevia-backup` angelegt (`ls -a`). **Keine?** Neu installieren. Die Zuordnungen kommen aus den `.cinevia.json`-Dateien neben den Filmen zurück, falls der Server sie schreiben durfte. Fortschritt, Merkliste, Profile und Einstellungen sind verloren, und die Geräte sind neu zu koppeln.

## move-machine | Auf einen neuen Rechner umziehen
? Wie ziehe ich auf einen neuen Rechner um? | Server umziehen | vom Pi aufs NAS
1. Am alten Rechner eine frische Sicherung auf die Filmplatte machen ([[backup]]), dann `sudo systemctl disable --now cinevia-server`.
2. Die Platte an den neuen Rechner, das Archiv derselben oder einer neueren Version entpacken, `sudo ./install-server.sh --restore`.
3. Dem neuen Rechner denselben Namen geben, dann finden ihn die Geräte von selbst und bleiben gekoppelt.
4. Liegen die Filme jetzt in einem anderen Ordner, ihn im Browser unter „Einrichtung“ hinzufügen (oder `sources` in `/etc/cinevia/configuration.json` ändern, wenn du das benutzt). Die `.cinevia.json`-Dateien neben den Filmen lassen.

**Zu Docker** (von uns nicht getestet): den neuesten Ordner `backup-…` auf den neuen Rechner kopieren, `sudo chown -R 65532:65532 <ordner>`, dann bei gestopptem Container `docker compose run --rm -v <ordner>:/restore:ro cinevia restore --data /data --from /restore --without-configuration`, danach `docker compose up -d`. Den alten Server erst entfernen, wenn alles läuft.

## disk-full | Die Platte ist voll
? Meine Platte ist voll, was tun? | kein Speicherplatz | Filme auf größere Platte verschieben | zweite Platte
**Filmplatte voll** - drei Wege:
1. **Zweite Platte dazu:** einbinden ([[mount-disk]]) und als weiteren Ordner hinzufügen ([[choose-folders]]).
2. **Filme verschieben:** zuerst den neuen Ordner als Quelle hinzufügen, das Einlesen abwarten, dann die Filme zusammen mit ihren `.cinevia.json`-Dateien verschieben. Zuordnung und Fortschritt bleiben.
3. **Platz schaffen:** die größten: `du -ah /srv/filme | sort -rh | head -20`. Doppelte Fassungen selbst löschen.

**Eigenes Laufwerk des Servers voll (SD-Karte):** Dann nimmt er keine neuen Filme auf und macht keine Sicherungen; schauen geht weiter. Große Dateien zeigt `sudo du -xh / | sort -rh | head -20`; oft sind es Protokolle oder Pakete (`sudo journalctl --vacuum-size=100M`, `sudo apt clean`).

## logs | Die Protokolle ansehen
? Wie sehe ich die Protokolle? | journalctl | Logdatei | Fehlermeldungen
- **Server:** `journalctl -u cinevia-server -n 100` (letzte 100 Zeilen), `-f` zum Mitlesen, `--since "1 hour ago"` für einen Zeitraum.
- **Umwandler:** `journalctl -u cinevia-converter -n 100`. **Updates:** `journalctl -u cinevia-update`.
- **Docker:** `docker compose logs --tail 100`.
- **Kurzfassung mit Erklärung:** `sudo cinevia-server diagnose`.

Siehst du nichts, `sudo` davorsetzen. Bevor du jemandem Protokolle zeigst: Filmtitel, Ordnernamen und Adressen können darin stehen. `sudo cinevia-server diagnose --report` entfernt Tokens, Benutzernamen, Rechnername und Adressen, aber keine Titel.

**Ab Server 2.3.0** liest ein Assistent mit dem Recht für den Betrieb die letzten Zeilen selbst (`read_log`).

## restart-service | Den Dienst neu starten
? Wie starte ich den Dienst neu? | Server stoppen, starten | Neustart
- **Skript oder Paket:** `sudo systemctl restart cinevia-server`, Umwandler: `sudo systemctl restart cinevia-converter`. Prüfen: `systemctl status cinevia-server`.
- **Docker:** `docker compose restart`.
- **Ganzer Rechner:** `sudo reboot`; Cinevia startet von selbst.

Ein laufender Film hält kurz an und geht weiter. Nötig ist ein Neustart nach Änderungen in `/etc/cinevia/configuration.json`, nicht nach Änderungen im Browser.

## server-busy | Was der Server gerade macht
? Was macht der Server gerade, warum ist er so beschäftigt? | hohe CPU-Last | viele Plattenzugriffe | Aufträge
Normale Gründe:

1. **Einlesen** neuer Filme, Poster holen: nach dem Kopieren.
2. **Prüfen auf Schäden:** Jeder Film wird einmal ganz gelesen; bei vielen TB dauert das Tage. Es pausiert, solange jemand schaut. Aus: `"integrityCheck": false`.
3. **Umwandler:** DVDs, Dolby-Spuren. Er nutzt viel Prozessor, aber mit niedrigem Vorrang. Unter „Einstellungen“ lässt sich das Umwandeln von DVDs auf die Nacht begrenzen; automatische Dolby-Spuren beginnen nicht, solange jemand schaut.
4. **Sicherung:** einmal am Tag.

Nachsehen: im Browser „Quellen“ und „Aufträge“; am Rechner `top` und `journalctl -u cinevia-server -n 50`. Ein Assistent an deinem Server beantwortet „Was macht mein Server gerade?“.

## nightly | Was der Server nachts tut
? Jede Nacht um drei wird der Server langsam, macht er da etwas von selbst? | nächtliche Aufträge | was läuft um 3 Uhr
Ja, sofern eingeschaltet: die **tägliche Sicherung um 3:30**, meist kurz; zwischen 1:00 und 6:00 **Text aus Bilduntertiteln**, wenn ein Umwandler da ist; der **Umwandler für DVDs** in dem Nachtfenster, das du einstellst. Außerdem sieht er nachts nach Updates; eingespielt wird nichts. Die Prüfung auf Schäden liest ganze Filme und kann zu jeder Zeit laufen; sie pausiert, solange jemand schaut.

Was ist es? Sieh im Browser unter „Aufträge“ und „Server“ nach, oder `journalctl -u cinevia-server --since "03:00"`. Zeiten änderst du unter „Einstellungen“, die Sicherung auch mit `"backupDaily": "05:00"` in der Konfiguration.

## failed-jobs | Gescheiterte Aufträge
? Welche Aufträge sind gescheitert und warum? | Umwandlung fehlgeschlagen | Auftrag wiederholen | Hat der Umwandler heute Nacht alles geschafft oder ist etwas hängen geblieben? | ffmpeg exited with code 1: Invalid data found when processing input
Browser: Die Seite **Aufträge** zeigt jeden mit seinem Grund, „Wiederholen“ startet ihn neu. Assistent an deinem Server: „Welche Aufträge sind gescheitert und warum?“ (einzelne Gründe ab Server {{awayServer}}).

Häufige Gründe:
- **ffmpeg oder tesseract fehlt** beim Umwandler: `sudo apt update && sudo apt install -y ffmpeg tesseract-ocr tesseract-ocr-deu`, dann „Wiederholen“.
- **Zu wenig Platz:** Der Umwandler lässt 20 GB frei.
- **Filmdatei unlesbar oder beschädigt:** Rechte prüfen ([[folder-unreadable]]) oder die Disc neu einlesen.
- **Umwandler läuft nicht:** `systemctl status cinevia-converter`.

**„Invalid data found when processing input“** nur bei einer Datei: Sie ist beschädigt oder unvollständig, oder etwas anderes, als ihre Endung sagt. Spiel sie in VLC bis zum Ende; bricht sie auch dort ab, kopier sie neu oder lies die Disc neu aus. Die anderen Filme sind nicht betroffen.

## settings | Welche Einstellungen es gibt
? Welche Einstellungen gibt es und was bewirken sie? | configuration.json | Optionen | Konfiguration
> {{operationsGuide}}
**Im Browser unter „Einstellungen“, sofort wirksam:** Sicherung (Zeit, Ordner, Anzahl), Nachtfenster, Reihenfolge und Grenzen des Umwandlers, automatischer Text aus Bild-Untertiteln, automatische Dolby-Spuren, TMDB-Schlüssel.

**In `/etc/cinevia/configuration.json`** (Docker: die Datei anlegen, `chmod 644` setzen und mit `docker compose cp configuration.json cinevia:/data/configuration.json` hineinkopieren), danach neu starten; die wichtigsten:

- `sources`: Filmordner; `name`: Name in der App; `port`: 8443
- `sidecars`: kleine Dateien neben den Filmen (true); `integrityCheck`: Schäden suchen (true)
- `ingestAllSeconds`: regelmäßiges Einlesen (600); `lookup`: Wikidata/TMDB (true)
- `awayPort`, `awayMbits`, `awayCheck`: Zugriff von unterwegs
- `mcpPairing`: Assistent darf Kopplungsanfragen sehen (false); `pairingOpen`: neue Geräte erlauben (true)
- `tls`, `certificate`, `key`: eigenes Zertifikat; `updateChannel`: `""` schaltet die Update-Prüfung ab
- `connectionsPerClient` 32, `connectionsTotal` 512, `logLevel` info

Ein unbekannter oder falsch geschriebener Schlüssel verhindert den Start; `journalctl -u cinevia-server -n 20` nennt ihn. Alle Schlüssel: https://github.com/cinevia-app/cinevia/blob/main/docs/server.md

## converter-elsewhere | Umwandler auf einem anderen Rechner
? Wie lasse ich den Umwandler auf einem anderen Rechner laufen? | schneller umwandeln | zweiter Computer | den schnellen Mac umwandeln lassen
Sinnvoll, wenn der Server ein Pi ist und du einen schnelleren Linux-Rechner hast.

1. Am Server: `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name umwandler --permissions read,play,convert`. Den Token notieren.
2. Fingerabdruck des Servers: `curl -sk https://<server>:8443/api/v2/server`, Wert `key_fingerprint`.
3. Am anderen Rechner: `sudo apt update && sudo apt install -y ffmpeg curl`, das Archiv entpacken, dann
   `sudo ./install-server.sh --converter --without-server --server https://<server>:8443 --key <fingerabdruck>`
4. Den Token in `/etc/cinevia/converter.token` schreiben, mit `sudo chmod 600` schützen, dann `sudo systemctl enable --now cinevia-converter`.

Die Filme gehen durchs Netz; schneller mit Kabel, oder den Filmordner dort einbinden und `--source-mount /mnt/filme` anhängen. Test: „Aufträge“ im Browser zeigt, wer arbeitet.

**Auf einem Mac?** Der Umwandler läuft auch unter macOS, ein fertiges Paket und eine Anleitung dafür gibt es aber nicht; du müsstest ihn aus dem Quelltext bauen. Wir empfehlen einen Linux-Rechner.

## disk-sleep | Schläft die Festplatte?
? Schläft die Festplatte, wenn niemand schaut? | Ruhezustand | Standby | hdparm | Kann sich der Server nachts schlafen legen und selbst aufwachen?
Cinevia steuert das nicht, sondern die Einstellung der Platte oder `hdparm`. Der Server sieht aber alle 10 Minuten die Ordner durch und liest anfangs jeden Film einmal auf Schäden, das kann eine Platte wach halten. Ob sie dazwischen schläft, haben wir nicht gemessen.

Soll sie schlafen, in `/etc/cinevia/configuration.json`: `"ingestAllSeconds": 86400` (einmal am Tag; neue Filme auf einer lokalen Platte werden trotzdem gleich bemerkt), und die Sicherung auf ein anderes Laufwerk legen. Dann die Zeit einstellen, zum Beispiel `sudo hdparm -S 241 /dev/sda` (30 Minuten; nicht jedes USB-Gehäuse gehorcht). Ein Film startet dann einige Sekunden später. Ständiges An- und Auslaufen nutzt eine Platte stärker ab als Durchlaufen.

**Den ganzen Server nachts schlafen legen?** Cinevia hat keinen geplanten Schlaf und kann den Rechner nicht wecken; schläft er, findet ihn die App nicht, und Sicherung und nächtliche Aufträge laufen nicht. Kann sich dein Rechner nach Zeitplan aus- und einschalten (viele NAS, der Pi 5 mit seiner Uhr), geht das auf eigenes Risiko; erprobt haben wir es nicht.

## monitoring | Den Server überwachen
? Wie überwache ich den Server (Prometheus, Home Assistant)? | Messwerte | Grafana | Verfügbarkeit
> {{operationsGuide}}
- **Einfache Prüfung, ohne Token:** `https://<server>:8443/api/v2/health`, antwortet 200 mit `status` „ok“ oder „limited“ und den Gründen. Gut für Uptime Kuma und Ähnliches.
- **Prometheus:** `/api/v2/metrics` mit einem Token, der nur das Recht `measure` hat: `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name prometheus --permissions measure`. Die Anleitung enthält eine fertige Abfrage-Konfiguration und Alarmregeln. Das Zertifikat ist selbst erzeugt: `/var/lib/cinevia/tls/certificate.pem` dorthin kopieren, wo Prometheus es lesen darf, als `ca_file` angeben und als Ziel `<name>.local` nehmen, nicht die IP-Adresse; oder `insecure_skip_verify: true` wie in der Anleitung.
- **Home Assistant:** Eine eigene Integration haben wir nicht. Mit dessen REST-Sensor kannst du die Zustandsadresse abfragen (`verify_ssl: false`). Getestet haben wir das nicht.
