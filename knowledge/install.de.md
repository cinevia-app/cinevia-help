## quick-start | Schnelleinstieg mit deinem KI-Assistenten
? Kannst du mir alles einrichten, Server und App? | Kannst du Cinevia für mich installieren? | Richte mir Cinevia komplett ein, den Server und die App auf dem iPhone | Kann mein KI-Assistent Cinevia installieren? | Wie fange ich mit Cinevia und einem Assistenten an? | Schnelleinstieg | Wie fange ich an? | Richte mir Cinevia ein | Übernimm die ganze Installation für mich | Installiere mir alles auf dem Raspberry Pi und dem Apple TV | Schnellstart mit KI | Installiere die App auf meinem Handy und den Server auf dem Raspberry Pi
> {{website}}/schnelleinstieg/
Das gibst du deinem Assistenten:

> Hilf mir, Cinevia einzurichten, von der ersten Frage bis zum ersten Film. Anleitung: {{website}}/schnelleinstieg/ . Geh Schritt für Schritt vor und frag mich vor jeder Änderung.

**Wie viel der Assistent selbst kann, hängt davon ab, wo er läuft:**
- **Auf deinem Computer** (Claude Code, Claude Desktop, Codex, Cursor): Er installiert den Server selbst. Dafür das Hilfsprogramm cinevia-setup hinzufügen, in Claude Code: `{{setupCommand}}`. Es braucht Node.js ab 20 auf deinem Computer und einen SSH-Zugang mit Schlüssel zu dem Rechner, der Server wird: [[ssh-key]].
- **Am Handy oder im Browser:** Er erreicht dein Zuhause nicht. Er führt dich mit der öffentlichen Hilfe `{{helpServer}}` (in Claude: Connector „Cinevia Help“), die Befehle gibst du selbst ein: [[first-time-linux]].

**Der Assistent soll möglichst alles machen?** Dann nimm einen auf deinem Computer, mit cinevia-setup.

**Der Weg**
1. Klären: Welcher Rechner wird der Server (jeder Rechner mit 64-Bit-Linux, zum Beispiel ein Raspberry Pi 4 oder 5 oder ein alter PC, oder ein 64-Bit-NAS mit Docker: [[hardware-minimum]]), wo liegen die Filme, welches Apple-Gerät spielt sie ab ({{minOS}})?
2. Den Rechner prüfen, den Server installieren.
3. Die Webseite des Servers öffnen, Zugang anlegen (ohne Benutzername und Passwort), Filmordner wählen: [[first-access]].
4. Die App laden: [[get-the-app]]. Koppeln: Der **Server zeigt** einen sechsstelligen Code, du **tippst ihn in die App**: [[pair]].
5. Einen Film abspielen. Für den Alltag den Assistenten mit deinem Server verbinden: [[connect-assistant]].

**Das machst immer du,** kein Assistent kann es: die App im App Store kaufen und laden (einmalig {{price}}), den ersten Zugang im Browser anlegen (ein Klick, Cinevia kennt keine Passwörter), den Kopplungscode in der App eingeben, den Token für den Assistenten erstellen. Fragt der Server-Rechner nach seinem eigenen Administrator-Passwort, tippst du es dort ein, nie in den Chat.

## guide-links | Wo die Anleitungen sind
? Wo ist die Anleitung? | Handbuch | Dokumentation
> {{installGuide}} | {{operationsGuide}} | {{repoDiscs}}
- **Server installieren:** {{installGuide}} (deutsch: `installation.de.md` daneben)
- **Betrieb, Sicherung, Umzug, alle Einstellungen:** {{operationsGuide}}
- **DVD, Blu-ray, 4K UHD, HD DVD einlesen:** {{repoDiscs}}
- **Assistenten anbinden:** {{clientsGuide}}
- **In der App:** Einstellungen, „Hilfe“.

Du kannst dich auch hier Schritt für Schritt führen lassen: Werkzeug `setup_guide`. Läuft der Assistent auf deinem eigenen Rechner, kann die Hilfe cinevia-setup den Zielrechner prüfen und auf dein Wort installieren: `{{setupCommand}}`

## first-time-linux | Vom Auspacken bis zum ersten Film, ohne Linux-Kenntnisse
? Ich habe noch nie Linux benutzt, wie fange ich an, vom Pi auspacken bis zum ersten Film? | Anfänger | Wie installiere ich den Server Schritt für Schritt auf dem Raspberry Pi?
Du brauchst: Raspberry Pi 4 oder 5 mit Netzteil, microSD-Karte (ab 16 GB), Netzwerkkabel, Platte mit Filmen, einen Rechner mit Kartenleser.

1. **Karte vorbereiten** mit dem Raspberry Pi Imager: [[pi-os]]. Dort Name, Benutzer, Passwort und SSH einstellen.
2. **Anschließen:** Karte, Netzwerkkabel und Platte an den Pi, Strom zuletzt. Zwei Minuten warten.
3. **Anmelden** von deinem Rechner: das Programm Terminal (Mac) oder PowerShell (Windows) öffnen, `ssh <benutzer>@<name>.local` eingeben, mit `yes` bestätigen, Passwort eingeben. Beim Tippen ist nichts zu sehen, das ist normal.
4. **Installieren:** diese Zeile einfügen und Enter drücken:
   `{{installCommand}}`
   Fragt es nach „Folder:“, einfach Enter drücken; die Platte bindet es selbst ein. Am Ende wartet es bis zu fünf Minuten auf die App; mach währenddessen mit Schritt 5 weiter.
5. **Im Browser einrichten:** die am Ende gezeigte Adresse `https://<name>.local:8443/web/` öffnen, die Zertifikatswarnung annehmen, Zugang anlegen und den Ordner mit deinen Filmen ankreuzen.
6. **App:** Cinevia auf dem Apple TV oder iPhone laden, den Server wählen, den sechsstelligen Code von der Browserseite „Koppeln“ eintippen.
7. Nach dem ersten Einlesen erscheinen die Filme. Fertig.

Die Anleitung schätzt etwa zehn Minuten; beim ersten Mal mehr einplanen, dazu Laden und Einlesen. Sieht etwas anders aus als beschrieben? Schick mir die genaue Meldung.

## pi-os | Raspberry Pi OS 64 Bit auf die Karte schreiben
? Wie spiele ich Raspberry Pi OS 64 Bit auf? | Raspberry Pi Imager | SD-Karte vorbereiten
> https://www.raspberrypi.com/software/
1. Raspberry Pi Imager von https://www.raspberrypi.com/software/ auf deinem Rechner installieren, microSD-Karte einstecken. **Alles auf der Karte wird gelöscht.**
2. Gerät: dein Pi. System: „Raspberry Pi OS (other)“, **Raspberry Pi OS Lite (64-bit)**. Speicher: die Karte.
3. Bei der Nachfrage die Einstellungen bearbeiten: ein Name wie `cinevia`, Benutzername und Passwort, WLAN nur ohne Kabel, Zeitzone; unter „Dienste“ **SSH** einschalten.
4. Schreiben, Prüfung abwarten, Karte in den Pi, Strom an, zwei Minuten warten.
5. Prüfen: `ssh <benutzer>@cinevia.local`, dann muss `dpkg --print-architecture` `arm64` zeigen. `armhf` heißt 32-Bit-System, auch wenn `uname -m` `aarch64` sagt: Cinevia braucht das 64-Bit-System, also die Karte neu beschreiben.

## ssh-key | SSH mit Schlüssel
? Wie richte ich SSH mit Schlüssel ein? | ssh-keygen | ohne Passwort anmelden
Auf deinem Rechner (Mac, Linux; unter Windows in der PowerShell):

1. Schlüssel erzeugen, falls keiner da ist: `ssh-keygen -t ed25519` (Enter für den üblichen Ort; eine Passphrase ist empfohlen).
2. Auf den Pi bringen: `ssh-copy-id <benutzer>@<name>.local`, einmal das Passwort eingeben. Unter Windows: `type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh <benutzer>@<name>.local "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"`
3. Testen: `ssh <benutzer>@<name>.local` muss ohne das Passwort des Pi gehen.

Einfacher: Der Raspberry Pi Imager kann den öffentlichen Schlüssel gleich auf die Karte schreiben (Dienste, SSH, nur mit öffentlichem Schlüssel). Die Datei ohne `.pub` nie weitergeben. Mit Passphrase den Schlüssel für cinevia-setup vorher laden: `ssh-add`. Nötig ist der Schlüssel nur für die Hilfe cinevia-setup oder aus Bequemlichkeit.

## which-way | Skript, Paket oder Docker
? Welchen Weg soll ich nehmen: Skript, Paket oder Docker? | Installationswege im Vergleich
- **Skript: empfohlen** für Raspberry Pi, Debian und Ubuntu. Richtet den Dienst, den Umwandler und neu angeschlossene Platten ein, mit täglicher Sicherung des Katalogs auf eine solche Platte.
- **Debian-Paket:** wenn du alles mit `apt` verwalten willst. Bindet keine Platten ein und richtet keine Sicherung ein.
- **Docker:** für ein NAS oder wenn du ohnehin Container betreibst. Um Ordner, Rechte und Updates kümmerst du dich selbst.

Alle drei ergeben denselben Server; mit einer Sicherung kannst du später wechseln.

## install-script | Mit dem Skript installieren
? Wie installiere ich den Server? | Installationsskript | curl install.sh | unbeaufsichtigt installieren | Optionen
> {{installGuide}}
Auf Raspberry Pi 4/5, Debian ab 12 oder Ubuntu ab 22.04 (64 Bit):

`{{installCommand}}`

Es prüft System und Prüfsumme, legt den Benutzer `cinevia` und den Dienst an und bindet angeschlossene, noch nicht eingebundene Platten unter `/srv/cinevia/<name>` ein (Eintrag in `/etc/fstab`, ohne Formatieren; nicht mit `--without-disks`). Danach `https://<name>.local:8443/web/` öffnen ([[first-access]]).

Nützliche Optionen nach dem Herunterladen der Datei: `--dry-run` (nur zeigen), `--source /srv/filme`, `--port 9443` (Erstinstallation), `--non-interactive` (ohne Fragen), `--without-disks`, `--without-converter`. Der Umwandler ist dabei; er braucht `sudo apt update && sudo apt install -y ffmpeg`. In einer Zeile: `... | sudo bash -s -- --source /srv/filme`.

## install-docker | Mit Docker Compose installieren
? Wie installiere ich mit Docker Compose? | docker-compose.yml | Container | docker run
> {{installGuide}}
```yaml
services:
  cinevia:
    image: ghcr.io/cinevia-app/cinevia-server:latest
    restart: unless-stopped
    network_mode: host        # nur unter Linux: damit die App den Server findet
    volumes:
      - cinevia_data:/data
      - /srv/filme:/films:ro
    command: ["start", "--data", "/data", "--source", "/films"]
volumes:
  cinevia_data:
```
`docker compose up -d`, dann `https://<rechner>:8443/web/`. Das fertige Beispiel ist `compose.example.yml` im Repository.

- Der Benutzer 65532 im Container muss die Filme lesen dürfen: `sudo setfacl -R -m u:65532:rX /srv/filme` (`rwX` für die Begleitdateien).
- Ohne `:ro` kann der Server seine kleinen Begleitdateien neben die Filme schreiben; mit `:ro` in der Konfiguration `"sidecars": false` setzen ([[settings]]).
- `network_mode: host` geht nur unter Linux. Ohne: `ports: ["8443:8443"]` und die Adresse in der App eingeben.
- Update: `docker compose pull && docker compose up -d`. Protokoll: `docker compose logs -f`.

## install-deb | Das Debian-Paket installieren
? Wie installiere ich das Debian-Paket? | deb | apt install
> {{serverReleases}}
1. Von {{serverReleases}} laden: `cinevia_<version>_arm64.deb` für den Raspberry Pi, `_amd64.deb` für PCs.
2. `sudo apt install ./cinevia_<version>_arm64.deb` (mit `./`).
3. `https://<name>.local:8443/web/` öffnen und einrichten.

Das Paket fragt nichts, bindet keine Platten ein und richtet keine Sicherung ein; das machst du selbst ([[mount-disk]], [[backup]]). Update: das neuere Paket genauso installieren.

## dry-run | Vorher sehen, was die Installation macht
? Kann ich vorher sehen, was das Installationsskript macht? | Probelauf | Ist das Skript sicher?
Ja, und das ist eine gute Idee:

`curl -fsSLO https://github.com/cinevia-app/cinevia/releases/latest/download/install.sh`
`less install.sh`
`sudo bash install.sh --dry-run`

`--dry-run` ändert nichts und zählt jeden Schritt auf. Kurz gesagt prüft das Skript System, Platz und Prüfsumme, legt das Programm nach `/usr/local`, die Konfiguration nach `/etc/cinevia`, Daten nach `/var/lib/cinevia`, legt den Benutzer `cinevia` an, trägt angeschlossene, nicht eingebundene Platten in `/etc/fstab` ein und startet den Dienst. Deine Filme fasst es nicht an, und es formatiert nichts.

## verify-download | Prüfen, dass der Download echt ist
? Wie prüfe ich, dass der Download echt ist? | Prüfsumme | SHA256 | Signatur | Sind die Downloads signiert? | Installationsskript vor dem Ausführen lesen
> {{serverReleases}}
Das Skript prüft die Prüfsumme selbst. Von Hand: die Datei und `SHA256SUMS` von {{serverReleases}} in einen Ordner laden, dann

`sha256sum -c SHA256SUMS --ignore-missing` (Mac: `shasum -a 256 -c SHA256SUMS`)

Hinter deiner Datei muss „OK“ stehen. Das zeigt, dass die Datei vollständig ist und zur Veröffentlichung auf GitHub passt. Spätere Updates, die du in Cinevia startest, werden zusätzlich gegen eine Signatur geprüft, deren Schlüssel im Server eingebaut ist.

**Signiert?** `SHA256SUMS` selbst ist nicht signiert; es belegt einen unbeschädigten Download. Updates über den Browser sind signiert (Ed25519), und der Server prüft das vor dem Einspielen. Gebaut werden die Dateien von GitHub Actions aus dem öffentlichen Quelltext, mit einsehbaren Protokollen; dass ein eigener Bau Byte für Byte gleich ist, behaupten wir nicht. Wer nur dem Quelltext traut, baut selbst.

## install-duration | Wie lange die Installation dauert
? Wie lange dauert die Installation?
Die Anleitung schätzt zusammen etwa zehn Minuten: Karte 5, Installation 2, Einrichten im Browser 3. Mit langsamer Karte oder Leitung dauert es länger. Wer noch nie mit einem Terminal gearbeitet hat, plant in Ruhe eine Stunde ein. Das erste Einlesen läuft danach von selbst ([[first-scan]]).

## change-port | Den Port ändern
? Wie ändere ich den Port? | anderer Port als 8443
**Skript oder Paket:** `sudo nano /etc/cinevia/configuration.json`, `"port": 9443` setzen, speichern, `sudo systemctl restart cinevia-server`. Läuft der Umwandler auf demselben Rechner, auch in `/etc/cinevia/converter.env` bei `SERVER=` den Port ändern und `sudo systemctl restart cinevia-converter`.

**Docker:** bei `ports:` nur die linke Zahl ändern, `"9443:8443"`, dann `docker compose up -d`. Mit `network_mode: host` stattdessen bei `command:` `"--port", "9443"` anhängen und `healthcheck: {test: ["CMD", "/opt/cinevia/cinevia-server", "health", "--port", "9443"]}` setzen.

Danach im Browser den neuen Port verwenden. Die App findet den Server von selbst wieder; bei Docker mit `ports:` die Adresse mit neuem Port eingeben. Einen Port ab 1024 wählen und, falls eine Firewall läuft, freigeben: `sudo ufw allow 9443/tcp`. Den Installer noch einmal mit `--port` zu starten ändert eine bestehende Konfiguration nicht.

## reverse-proxy | Hinter nginx, Caddy oder Traefik
? Kann ich den Server hinter einem Reverse Proxy betreiben? | nginx, Caddy, Traefik | eigene Domain mit Let's Encrypt | TLS-Terminierung
**Du brauchst keinen,** und eine erprobte Anleitung dafür gibt es nicht. Aus der Bauart von Cinevia ergibt sich:

- **Die App merkt sich den Schlüssel des Servers.** Beendet der Proxy die TLS-Verbindung und behält der Server sein eigenes Zertifikat, lehnt die App ab, weil der Server einen anderen Schlüssel meldet, als sie sieht.
- **Beste Wege:** Der Proxy reicht die TCP-Verbindung unverändert durch (nginx `stream`), oder du lässt den Proxy weg und gibst Cinevia dein eigenes Zertifikat, `"certificate"` und `"key"` (PEM) in der Konfiguration.
- **Proxy beendet TLS, Server mit `"tls": false`:** sollte gehen, der Schalter ist aber nur für Tests im eigenen Netz gedacht, und der Zugriff von unterwegs geht dann nicht. Erneuert der Proxy sein Zertifikat mit neuem Schlüssel, muss jedes Gerät neu gekoppelt werden.
- Nimm einen eigenen Hostnamen, keinen Unterordner.
- **Lege den ersten Zugang an, bevor du den Proxy davorsetzt.** Ein Proxy, der die Adresse des Besuchers nicht weitergibt, lässt jeden wie im Heimnetz aussehen, und wer zuerst kommt, wird Verwalter.
- Mach 8443 auch über einen Proxy nicht aus dem Internet erreichbar. Dafür gibt es einen eigenen Port mit Einladungen ([[away]]).

## ports | Welche Ports der Server benutzt
? Auf welchen Ports lauscht der Server? | Firewall, ufw, Ports öffnen | Liste der Ports | UDP 5353
| Port | Zweck |
|---|---|
| **TCP 8443** | alles zu Hause: Apps, Weboberfläche, Filme, Assistent (HTTPS) |
| **UDP 5353** | Bonjour, damit die Apps den Server finden |
| **TCP 48443** | nur für das Schauen von unterwegs, **ab Werk aus** (ab Server 2.2.0); der einzige, der im Router weitergeleitet werden darf |

Für `ufw`, auf das Heimnetz begrenzt (Adressen anpassen):

```sh
sudo ufw allow from 192.168.0.0/16 to any port 8443 proto tcp
sudo ufw allow 5353/udp
```

**8443 nie im Router weiterleiten.** Von unterwegs: [[port-forward]]. Ein anderer Port als 8443: [[change-port]].

## uninstall | Deinstallieren
? Wie deinstalliere ich alles wieder? | Cinevia entfernen | Bleiben meine Filme beim Deinstallieren erhalten? | löschen
**Deine Filme bleiben in jedem Fall.** Ebenso die kleinen Dateien `<film>.cinevia.json` daneben; die kannst du löschen.

- **Skript:** das Archiv für dein System von {{serverReleases}} laden, entpacken und in seinem Ordner `sudo ./install.sh --uninstall`. Einstellungen und Katalog bleiben dabei; auch sie löschen: `sudo ./install.sh --uninstall --delete-data`.
- **Debian-Paket:** `sudo apt remove cinevia` (Daten bleiben) oder `sudo apt purge cinevia` (alles).
- **Docker:** `docker compose down` (Daten bleiben) oder `docker compose down -v` (auch der Katalog).

Zeilen, die der Installer für deine Platten in `/etc/fstab` eingetragen hat, bleiben, damit die Platten verfügbar sind; bei Bedarf von Hand entfernen. Die App löschst du wie jede andere. Eine Portfreigabe für unterwegs im Router löschen.

## sell-machine | Den Rechner verkaufen oder weitergeben
? Ich verkaufe den Raspberry Pi, wie lösche ich Cinevia und meine Daten? | alles löschen | Server weitergeben | Platte entsorgen
1. **Brauchst du es noch?** Sicherung machen und woanders aufheben ([[backup]]).
2. **Am einfachsten und sichersten:** microSD-Karte und Filmplatte behalten und den Rechner ohne sie verkaufen.
3. **Die Karte soll mit?** Ein neues System darauf zu schreiben löscht nicht alles. Überschreib vorher die ganze Karte, zum Beispiel mit dem „SD Card Formatter“ und der Einstellung zum Überschreiben.
4. **Nur Cinevia entfernen:** Deinstallieren mit `--delete-data` ([[uninstall]]). Danach noch da: Filme, die kleinen `.cinevia.json`-Dateien, die Ordner `.conversions` und `.orphaned` und **`.cinevia-backup` auf der Filmplatte; darin stehen Schlüssel und Zugangsdaten.** Lösch auch den.
5. Eine Portweiterleitung im Router wieder entfernen, falls es eine gibt.

## two-servers | Zwei Server betreiben
? Kann ich zwei Server betreiben? | mehrere Server | zweite Instanz
Ja.

- **Auf zwei Rechnern:** einfach beide installieren. Die App lässt sich mit mehreren Servern koppeln und zeigt jeweils einen: Einstellungen, „Mediathek-Server“, „Server wählen …“, „Weiteren Server koppeln …“. Fortschritt und Merkliste sind je Server getrennt.
- **Auf einem Rechner:** Jeder braucht einen eigenen Datenordner (`--data`) und Port (`--port`). Lesen beide dieselben Filme, im zweiten `"sidecars": false` setzen.

## second-server | Zwei Haushalte, neue Version ausprobieren
? Lassen sich Profile und Fortschritt zwischen zwei Servern teilen? | zweiter Server bei mir, Kinder jedes zweite Wochenende | nächste Serverversion an einer Kopie testen | Server für die Ferienwohnung
**Zwei Server gleichen** Profile, Fortschritt und Merkliste **nicht ab.** Meist ist ein Server besser, und am anderen Ort schaut man über das Internet ([[away]]); die Kinder behalten dann Profil und Fortschritt. Brauchen beide Wohnungen einen eigenen, kannst du den Stand einmal per Sicherung übertragen ([[move-machine]]); danach gehen beide getrennte Wege.

**Eine neue Version an einer Kopie ausprobieren,** für Erfahrene; die Schritte sind einzeln beschrieben, die Kombination haben wir nicht erprobt:

1. `sudo -u cinevia cinevia-server backup --after <Ordner>`; nie den Ordner eines laufenden Servers kopieren.
2. Mit dem neuen Programm und deinem eigenen Benutzer: `restore --data ~/cinevia-test --from <Ordner> --without-configuration`.
3. Der Kopie eine Konfiguration mit `"sidecars": false` geben, damit sie nichts neben die Filme schreibt.
4. `start --data ~/cinevia-test --source <Filme> --port 9443 --without-bonjour`.

Die Kopie hat denselben Schlüssel und dieselben Token wie der echte Server: nach dem Test anhalten und löschen.

## nas-steps | Container Manager, Portainer, Unraid: Schritt für Schritt
? Wie richte ich Cinevia im Container Manager von Synology ein? | Portainer Stack | Unraid Template | DSM Projekt
Auf diesen Geräten haben wir es nicht getestet; die Menünamen können abweichen. Ein fertiges Unraid-Template oder ein Paket in den Läden der Hersteller gibt es nicht; du nimmst die Compose-Datei aus [[install-docker]].

1. **Compose-Datei anpassen:** links `/srv/filme` durch deinen Ordner ersetzen, bei Synology zum Beispiel `/volume1/filme:/films:ro`. Mehrere Ordner: [[several-folders]].
2. **Einfügen:**
   - Synology: Container Manager, „Projekt“, „Erstellen“, Ordner wählen, „docker-compose.yml erstellen“.
   - Portainer: „Stacks“, „Add stack“, „Web editor“.
   - Unraid: mit dem Plugin „Compose Manager“; oder „Add Container“ mit Image, `/data`, `/films` und Netzwerk „host“ von Hand.
3. **Leserecht:** Der Container läuft als Benutzer 65532. Werden die Filme nicht gefunden, diesem Benutzer oder allen das Lesen des Ordners erlauben ([[folder-unreadable]]).
4. Starten, dann `https://<NAS-Adresse>:8443/web/` öffnen und den ersten Zugang anlegen ([[first-access]]).

Neue Versionen: das Image neu laden und das Projekt neu starten; das Volume unter `/data` muss bleiben.
