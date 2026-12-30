## web-unreachable | Die Weboberfläche ist nicht erreichbar
? Die Weboberfläche ist nicht erreichbar. | Port 8443 geht nicht auf | Verbindung abgelehnt | .local nicht gefunden | installiert, aber die Seite lädt nicht | Seite öffnet sich nach der Installation nicht | Website nicht erreichbar
1. **Adresse:** `https://` (nicht http), Port `:8443`, am Ende `/web/`: `https://<name>.local:8443/web/`.
2. **Name nicht gefunden?** Die Nummer nehmen: am Rechner `hostname -I`, dann `https://192.168.x.x:8443/web/`. Windows und manche Android-Geräte kennen `.local` nicht.
3. **Läuft der Dienst?** Am Rechner `systemctl status cinevia-server`. Nicht aktiv: `sudo systemctl restart cinevia-server`, dann `journalctl -u cinevia-server -n 30` ([[service-does-not-start]]).
4. **Antwortet er lokal?** `curl -k https://localhost:8443/api/v2/health`. Ja, aber von außen nicht: Firewall, `sudo ufw allow 8443/tcp`.
5. **Selbes Netz?** Kein Gäste-WLAN, VPN aus.
6. **Docker:** `docker compose ps`, ist Port `8443:8443` oder `network_mode: host` gesetzt?
7. Meldung „nur aus dem eigenen Netz“: Die erste Einrichtung geht nur aus dem Heimnetz, nimm also ein Gerät dort; ein Proxy muss die Adresse des Besuchers weitergeben, und manche VPNs (Tailscale) gelten als außerhalb.

## pi-does-not-boot | Der Raspberry Pi startet nicht
? Der Pi ist nach einem Stromausfall nicht mehr erreichbar, die grüne LED blinkt | Raspberry Pi bootet nicht | SD-Karte beschrieben und ich sehe nichts | Pi im Netz nicht zu finden
**Zum ersten Mal, Karte gerade beschrieben?** Ein Bildschirm ist nicht nötig. Netzwerkkabel anstecken (oder WLAN im Imager eingetragen), drei bis fünf Minuten warten, dann am Computer Terminal (Mac) oder PowerShell (Windows) öffnen: `ssh <Benutzer>@<Name>.local`, mit `yes` bestätigen, Passwort eintippen; es bleibt unsichtbar. Nicht gefunden? Nimm die IP-Adresse aus der Geräteliste des Routers. Danach installieren: [[first-time-linux]].

**Nach einem Stromausfall:**
1. Zehn Sekunden vom Strom trennen, USB-Platten abziehen, neu starten, fünf Minuten warten. Startet er jetzt, liegt es an der Platte oder ihrer Stromversorgung.
2. Im Router nachsehen, ob der Pi auftaucht, vielleicht mit neuer Adresse.
3. Einen Bildschirm anschließen: Er zeigt, wie weit der Start kommt.
4. Wiederholt die grüne LED immer dieselbe Zahl von Blinkzeichen, ist das ein Fehlercode; die Liste steht auf raspberrypi.com unter „LED warning flash codes“.
5. Oft ist die **microSD-Karte** beschädigt. Eine neue beschreiben ([[pi-os]]), Cinevia neu installieren und die Sicherung zurückspielen ([[restore]]). **Deine Filme auf der Platte sind nicht betroffen.**

## service-does-not-start | Der Dienst startet nicht
? Der Dienst startet nach einem Update nicht. | Server stürzt beim Start ab | zurück zur alten Version
1. `journalctl -u cinevia-server -n 50` nennt den Grund, meist in den letzten Zeilen; auch `sudo cinevia-server diagnose` hilft.
2. Häufige Gründe:
   - **unbekannter Schlüssel oder Tippfehler** in `/etc/cinevia/configuration.json` (Komma, Anführungszeichen): prüfen mit `python3 -m json.tool /etc/cinevia/configuration.json`;
   - **ein Filmordner in `sources` existiert nicht**, weil die Platte nicht eingebunden ist: `sudo mount -a`;
   - **Port belegt:** [[port-in-use]]; **Laufwerk voll:** [[disk-full]].
3. Nach der Korrektur: `sudo systemctl restart cinevia-server`.
4. **Zurück zur vorigen Version:** `sudo /usr/local/share/cinevia/tools/update.sh --rollback`. Deine Daten bleiben. Von 2.x zurück auf 1.x wird nicht unterstützt.

Docker: `docker compose logs --tail 50`; zum Zurückgehen statt `latest` die alte Version eintragen. Füge die Zeilen hier ein, ich helfe beim Lesen (vorher Namen und Adressen entfernen).

## damaged-catalog | Die Katalog-Datenbank ist beschädigt
? database disk image is malformed | SQLite-Fehler nach Stromausfall, ist alles weg? | catalog.sqlite beschädigt | Datenbank reparieren
**Deine Filme sind nicht betroffen;** nur der Katalog (Zuordnungen, Fortschritt, Merkliste, Profile) liegt in `/var/lib/cinevia/catalog.sqlite` (Docker: `/data/catalog.sqlite`). Der Server repariert ihn nicht von selbst. Spiel die letzte Sicherung zurück; bei Skript oder Paket:

```sh
sudo systemctl stop cinevia-server
sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <Sicherungsordner> --without-configuration --probe   # prüft nur
sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <Sicherungsordner> --without-configuration
sudo systemctl start cinevia-server
```

Der Sicherungsordner ist oft `.cinevia-backup` im Filmordner ([[backup]]). `--from` nimmt den Ordner (neuester Stand) oder ein einzelnes `backup-…` darin; ist die neueste nach dem Schaden entstanden, nimm eine ältere. Die beschädigten Dateien werden nach `before-restore-<Zeit>` verschoben, nicht gelöscht.

**Keine Sicherung?** Bei angehaltenem Dienst `catalog.sqlite`, `catalog.sqlite-wal` und `catalog.sqlite-shm` woandershin verschieben und wieder starten. Der Server legt einen neuen Katalog an; bestätigte Zuordnungen kommen aus den kleinen `.cinevia.json`-Dateien zurück, Fortschritt, Merkliste und Profile sind verloren. Such danach die Ursache: SD-Karte, Netzteil, volle Platte ([[memory-sd-card]]).

## database-locked | SQLITE_BUSY: database is locked
? SQLITE_BUSY: database is locked steht im Protokoll | Datenbank gesperrt
Das ist kein beschädigter Katalog; spiel nichts zurück. Etwas anderes hat die Datenbank länger als fünf Sekunden festgehalten. Übliche Gründe: Ein eigenes Programm hat `catalog.sqlite` offen (Datenbank-Betrachter, Kopierauftrag, Sync-Ordner), der Datenordner liegt auf einem Netzlaufwerk oder einer sehr langsamen Karte, oder die Platte ist überlastet. Schließ das andere Programm, leg den Datenordner auf eine lokale Platte, dann `sudo systemctl restart cinevia-server`. Kommt es wieder, melde es bitte mit dem Protokoll ([[report-bug]]).

## data-folder-deleted | Datenordner versehentlich gelöscht
? Ich habe den ganzen Datenordner des Servers gelöscht, was ist weg? | /var/lib/cinevia weg | Docker-Volume gelöscht | Verlauf nach einem Update weg
**Deine Filme sind nicht betroffen.** Weg sind Katalog, Fortschritt, Merkliste, Profile und die gekoppelten Geräte; bestätigte Zuordnungen stehen auch in den kleinen `.cinevia.json`-Dateien.

1. **Zuerst den Server anhalten** und **die neueste gute Sicherung woandershin kopieren.** Sie liegt meist in `.cinevia-backup` auf der Filmplatte. Wichtig: Die tägliche Sicherung behält nur sieben; ein neuer, leerer Server würde die guten binnen einer Woche verdrängen.
2. Zurückspielen: [[restore]]. Dann starten; die Geräte bleiben gekoppelt, weil Schlüssel und Zugänge mit zurückkommen.
3. **Keine Sicherung?** Den Server starten; er liest alle Filme neu ein. Ersten Zugang anlegen und die Geräte neu koppeln. War kein Sicherungsordner eingestellt, lagen die Sicherungen im gelöschten Ordner und sind ebenfalls weg.

**Nur der Fortschritt fehlt nach einem Update?** Prüfe zuerst, ob in der App ein anderes Profil oder ein anderer Server gewählt ist; bei Docker, ob das Volume an `/data` noch dasselbe ist. Ein Mensch hilft unter {{support}}.

## docker-data | Docker: Datenordner nicht beschreibbar
? Der Docker-Container startet immer wieder neu, permission denied bei /data | EACCES /data | Another server is already running with /data (lock server.lock) | Container in Neustart-Schleife
Der Server muss in `/data` schreiben können. Im fertigen Image läuft er als Benutzer **65532**.

- **Benanntes Volume** (wie in unserer Compose-Datei, `data:/data`): Docker setzt den Besitzer selbst. Das ist der einfachste Weg.
- **Ordner des Hosts** (`./data:/data`): den Besitzer einmal setzen, dann neu starten:

```sh
docker compose down
sudo chown -R 65532:65532 ./data
docker compose up -d
docker compose logs --tail 50
```

Ein selbst aus dem Quelltext gebautes Image benutzt stattdessen 10001. **„Another server is already running with /data (lock server.lock)“** kann dasselbe bedeuten: nicht nur einen zweiten Server, sondern auch einen Ordner ohne Schreibrecht.

Filmordner sind etwas anderes: Dort genügt Lesen ([[folder-unreadable]]).

## port-in-use | Port 8443 ist belegt
? Port 8443 ist belegt. | address already in use | EADDRINUSE | anderes Programm nutzt den Port
Herausfinden, wer es ist: `sudo ss -ltnp | grep 8443`. Der Programmname steht am Zeilenende.

- **`cinevia-server` selbst:** Er läuft schon, vielleicht doppelt (Dienst und Docker). Einen beenden: `sudo systemctl disable --now cinevia-server` oder `docker compose down`.
- **Ein anderes Programm** (UniFi zum Beispiel nutzt 8443): Cinevia einen anderen Port geben, etwa 9443: [[change-port]].

## app-server-unreachable | „Server nicht erreichbar“, obwohl er läuft
? Die App sagt „Server nicht erreichbar“, obwohl er läuft. | Verbindung zum Server verloren
1. Auf demselben Gerät `https://<name>.local:8443/web/` im Browser öffnen. Geht nicht: [[web-unreachable]].
2. Dort geht es, in der App nicht:
   - iPhone, iPad, Mac: Ist die Erlaubnis „Lokales Netzwerk“ an ([[app-does-not-find-server]])?
   - Hat sich die **Adresse** des Servers geändert? Im Router immer dieselbe zuweisen; in der App Einstellungen, „Mediathek-Server“, „Server wählen …“.
   - Server ohne Sicherung **neu installiert**? Dann hat er einen anderen Schlüssel, und die App lehnt ihn absichtlich ab. Neu koppeln.
   - Wurde dem Gerät der **Zugang entzogen**? Neu koppeln.
3. Die App ganz schließen und öffnen, das Apple TV neu starten.
4. **Server gerade neu gestartet?** Eine Minute warten, die App verbindet sich von selbst.

## all-films-gone | Alle Filme fehlen
? Seit gestern fehlen alle Filme. | Mediathek leer | Titel weg | Platte nicht eingebunden
Fast immer ist die Platte nicht eingebunden. **Die Filme sind nicht gelöscht, Cinevia löscht keine.**

1. `findmnt` und `ls /srv/filme`: leer? Dann fehlt die Platte.
2. `lsblk -f`: Ist sie zu sehen? Nein: Kabel, Netzteil, anderen USB-Anschluss prüfen. Ja: `sudo mount -a` und auf Meldungen achten; dauerhaft: [[mount-disk]].
3. Dann `sudo systemctl restart cinevia-server` oder im Browser „Quellen“, „Jetzt einlesen“.
4. Die Titel kommen zurück, mit Zuordnung und Fortschritt: Der Server hebt sie ein Jahr auf und erkennt die Filme an den kleinen `.cinevia.json`-Dateien. Fehlte nur der ganze Ordner, geht auch ohne diese Dateien nichts verloren; sind Dateien aus einem vorhandenen Ordner verschwunden und gibt es keine: aus einer Sicherung ([[restore]]).

Ist die Platte da und trotzdem alles leer? `sudo -u cinevia cinevia-server diagnose --data /var/lib/cinevia` zeigt fehlende Rechte; und in der App nachsehen, ob ein anderer Server, ein anderes Profil oder ein Filter gewählt ist.

## new-path | Filme auf eine andere Platte oder einen anderen Pfad verschoben
? Meine Filme liegen jetzt auf einer neuen Platte mit anderem Pfad, muss ich alles neu zuordnen? | Filmordner ändern | neue Festplatte, gleicher Server | Pfad geändert
Nein, wenn du es auf einem dieser Wege machst. Der Server erkennt jeden Film an Größe und Prüfsumme, nicht am Pfad; Zuordnung, Fortschritt und Merkliste bleiben.

1. **Am einfachsten:** die neue Platte unter dem **alten Pfad** einhängen ([[mount-disk]]). Mehr ist nicht zu tun.
2. **Neuer Pfad, im Browser:** unter „Quellen“ **zuerst** den neuen Ordner hinzufügen, und das Einlesen abwarten. Erst wenn alle Filme umgezogen sind, den alten Ordner herausnehmen; einen Knopf dafür gibt es noch nicht: ihn unter `sources` in `/etc/cinevia/configuration.json` löschen und den Server neu starten, oder `DELETE /api/v2/sources/<Kennung>` aufrufen.
3. **Neuer Pfad, in der Datei:** in `/etc/cinevia/configuration.json` den Pfad unter `sources` ersetzen, dann einmal `sudo systemctl restart cinevia-server`.

Kopiere die kleinen `.cinevia.json`-Dateien mit. Sie zählen, wenn der alte Ordner schon länger weg ist: Mit ihnen kommt binnen eines Jahres alles zurück, ohne sie gelten die Filme als neu.

Auch ein neuer Rechner: [[move-machine]].

**Eine zweite, zusätzliche Platte** ist kein Umzug: Häng sie unter einem **eigenen** Pfad ein (zum Beispiel `/srv/filme2`, nie unter dem Pfad der ersten Platte, das würde deren Filme verdecken), füg diesen Ordner unter „Quellen“ hinzu und lass den alten stehen.

## failing-disk | Die Filmplatte klackert oder fällt aus
? Die Festplatte macht Klackgeräusche | Platte stirbt, halbe Bibliothek weg | löscht Cinevia Einträge, wenn Dateien verschwinden? | SMART-Fehler
**Zuerst sichern, was nicht zu ersetzen ist:** Klackern heißt meist, dass die Platte ausfällt. Nicht einlesen, nicht schauen; kopiere die wichtigen Dateien jetzt auf eine andere Platte, das Wichtigste zuerst, zum Beispiel mit `rsync -a`, bei Lesefehlern mit `ddrescue`. Bei Unersetzlichem ohne Kopie: ausschalten und eine Datenrettung fragen. Künftig schützt ein RAID oder eine zweite Kopie; deine Discs kannst du auch neu auslesen.

**Cinevia löscht keine Filme.** Ist der ganze Ordner nicht erreichbar, bleiben die Titel und werden markiert. Sind Dateien aus einem noch vorhandenen Ordner verschwunden, verschwinden ihre Titel, der Server behält Zuordnung, Fortschritt und Merkliste aber ein Jahr lang; kommen dieselben Dateien mit ihren kleinen `.cinevia.json`-Dateien wieder, ist alles wieder da.

**Der Katalog** liegt normalerweise auf dem Systemlaufwerk, nicht auf der Filmplatte. Liegt seine Sicherung auf der kranken Platte (`.cinevia-backup`), kopiere auch die ([[backup]]). Neue Platte am selben Pfad: [[new-path]].

## app-crash | Die App stürzt ab
? Die App stürzt ab, wie melde ich das? | Absturz | App schließt sich von selbst | hängt
1. Gerät neu starten, App aktualisieren.
2. Passiert es immer beim selben Film oder beim selben Schritt? Das ist die wichtigste Angabe.
3. **Melden:** Nenne mir Gerät, Systemversion, App-Version, was du getan hast und was passiert ist; ich gebe es nach deinem Ja mit `send_feedback` weiter. Oder auf GitHub: {{repoApp}}/issues.
4. **Hilfreich dazu:** iPhone, iPad: Einstellungen, Datenschutz & Sicherheit, Analyse & Verbesserungen, „Mit App-Entwicklern teilen“ an; dann schickt uns Apple Absturzberichte. Mac: Hilfe, „Diagnose exportieren …“ erzeugt eine Datei, die du auf GitHub anhängen kannst.

Die App selbst sendet nichts.

## install-failed | Die Installation ist mit einem Fehler abgebrochen
? Die Installation ist mit einem Fehler abgebrochen, was brauchst du von mir? | install.sh Fehler
Schick mir die **letzten 20 Zeilen** aus dem Terminal (ohne Passwörter) und die Ausgabe von:
`uname -m; cat /etc/os-release | head -3; systemctl --version | head -1; df -h /usr/local /var/lib; free -h`

Häufige Gründe:
- `armv7l`: ein 32-Bit-System; der Pi braucht die 64-Bit-Fassung ([[pi-os]]).
- „Cinevia as a service runs on Linux“: Das Skript läuft nicht auf Mac oder Windows; nimm den Pi oder Docker.
- weniger als 200 MB frei: [[disk-full]].
- **„checksum … is wrong“ oder „did NOT match“:** mit dieser Datei nicht weitermachen; der Installer hält von selbst an. Den Download löschen und neu holen; bleibt es falsch, bitte melden.
- **404 beim Download:** eine vertippte oder alte Adresse; der aktuelle Befehl steht in [[install-script]].
- kein Netz: noch einmal versuchen; `curl -I https://github.com` muss antworten.
- „please run with sudo“: `sudo` davorsetzen.

Nach der Korrektur kannst du den Installer einfach noch einmal starten; er macht weiter, ohne etwas zu beschädigen. Was er schon eingerichtet hat, zeigt `systemctl status cinevia-server`.

## download-errors | curl: could not resolve host, certificate not yet valid
? curl: (6) Could not resolve host | curl: (60) certificate is not yet valid, die Uhr des Pi zeigt 1970 | der Pi hat bei der Installation kein Internet
**Could not resolve host: github.com** am Pi: Der Pi ist in deinem Netz, kommt aber nicht hinaus oder kann keine Namen auflösen. Geht `ping -c1 1.1.1.1`, aber `ping -c1 github.com` nicht, fehlt DNS: Pi und Router neu starten und den DNS-Server im Router prüfen. Endet der Name in der Meldung auf `.local`, nimm stattdessen die IP-Adresse.

**Certificate is not yet valid:** Die Uhr geht falsch. `timedatectl` zeigt sie; `sudo timedatectl set-ntp true` stellt sie über das Internet. Klappt das nicht: `sudo date -s "2026-12-31 12:00"` mit dem heutigen Datum und der Uhrzeit, dann neu installieren.

## lost-access | Zugang zur Weboberfläche verloren
? Ich habe den Zugang zur Weboberfläche verloren. | schon eingerichtet | web-link | neuer Browser | Verwalterzugang weg | Admin-Passwort vergessen | Passwort zurücksetzen | Kennwort des Verwalters
Am Server-Rechner: `sudo cinevia-server web-link`

Das zeigt einen Link, der einmal und 15 Minuten lang gilt; öffne ihn im gewünschten Browser, und du bist wieder Verwalter. Bei Docker: `docker compose exec cinevia /opt/cinevia/cinevia-server web-link --data /data` (`cinevia` ist der Dienstname in deiner Compose-Datei; in `compose.example.yml` heißt er `server`). Ohne `network_mode: host` im Link die Adresse durch die deines Rechners ersetzen.

Filme, Zuordnungen und gekoppelte Geräte sind nicht betroffen. Die Meldung „schon eingerichtet“ in einem anderen Browser ist normal: Kopple ihn dort wie ein Gerät oder nutze ebenfalls so einen Link.

## linux-start-messages | Linux-Meldungen zu Programm und Dienst
? Unit cinevia-server.service could not be found | exec format error | curl: command not found | Start request repeated too quickly | permission denied docker.sock
- **„Unit cinevia-server.service could not be found“:** Der Dienst ist auf diesem Rechner nicht installiert. Hat der Installer mit einem Fehler abgebrochen ([[install-failed]])? Bist du am richtigen Rechner angemeldet (`hostname`)? Bei Docker gibt es keinen Dienst: `docker compose ps`.
- **„exec format error“:** falscher Prozessortyp. Cinevia gibt es nur für 64 Bit: `uname -m` muss `aarch64` oder `x86_64` zeigen. Ein Pi 3, 4 oder 5 mit 32-Bit-System braucht das 64-Bit-System ([[pi-os]]); Pi 1, Pi 2 (erste Fassung) und Zero (erste Fassung) gehen nicht.
- **„curl: command not found“:** `sudo apt update && sudo apt install -y curl`, dann den Befehl wiederholen.
- **„Start request repeated too quickly“:** Der Dienst ist mehrmals hintereinander gescheitert; der Grund steht weiter oben: `journalctl -u cinevia-server -n 50`. Nach der Korrektur: `sudo systemctl reset-failed cinevia-server && sudo systemctl start cinevia-server` ([[service-does-not-start]]).
- **„permission denied … docker.sock“:** `sudo` davorsetzen, oder `sudo usermod -aG docker $USER` und neu anmelden (dieser Benutzer darf dann alles auf dem Rechner).
- **„spawn git ENOENT“ bei `npx`:** `git` fehlt: `sudo apt install -y git`, am Mac `xcode-select --install`.

- **„Unit … is masked“:** `sudo systemctl unmask cinevia-server && sudo systemctl enable --now cinevia-server`. Heißt es, die Datei fehlt, Cinevia neu installieren ([[install-script]]).
- **„Main process exited, status=1/FAILURE“:** sagt nur, dass er beendet wurde; der Grund steht in den Zeilen davor: `journalctl -u cinevia-server -n 50`. Übliche Ursachen: [[service-does-not-start]].

## linux-disk-messages | Linux-Meldungen zu Platten und Freigaben
? You are in emergency mode nach Eintrag in der fstab | wrong fs type, bad superblock | mount error(13): Permission denied | ENOSPC file watchers
- **„You are in emergency mode“** nach einer Änderung an `/etc/fstab`: an Bildschirm und Tastatur anmelden, `sudo mount -o remount,rw /`, `sudo nano /etc/fstab`, vor die neue Zeile `#` setzen, speichern, `sudo reboot`. Ohne Bildschirm: die SD-Karte in einen anderen Linux-Rechner stecken und dort `etc/fstab` ändern. Danach die Zeile mit `nofail` neu eintragen ([[mount-disk]]).
- **„wrong fs type, bad option, bad superblock“:** `lsblk -f` zeigt das wirkliche Dateisystem; genau das eintragen und die Partition (`sda1`) einbinden, nicht die Platte (`sda`). NTFS: `ntfs3`; exFAT: `sudo apt install exfatprogs`. Stimmt es, nennt `sudo dmesg | tail` den Grund; nicht formatieren, das löscht alles.
- **„mount error(13): Permission denied“** (SMB-Freigabe): Benutzer oder Passwort wird nicht angenommen. Die Datei mit den Zugangsdaten prüfen (`username=`, `password=`, keine Leerzeichen um `=`), ob dieser Benutzer die Freigabe am NAS öffnen darf, und `vers=3.0` versuchen ([[network-share]]).
- **„ENOSPC … file watchers“** oder „folders not observable“: harmlos, die Platte ist nicht voll. Neue Filme erscheinen dann bis zu 10 Minuten später statt sofort. Grenze erhöhen: `echo fs.inotify.max_user_watches=524288 | sudo tee /etc/sysctl.d/60-watches.conf && sudo sysctl --system`.
