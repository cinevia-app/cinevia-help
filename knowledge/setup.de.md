## first-access | Weboberfläche öffnen und den ersten Zugang anlegen
? Wie öffne ich die Weboberfläche und warum warnt der Browser? | Wie lege ich den ersten Zugang an? | Zertifikatswarnung | ERR_CERT_AUTHORITY_INVALID, Verbindung nicht privat | nicht sicher | anmelden
1. An einem Gerät im **selben Heimnetz** `https://<name>.local:8443/web/` öffnen (oder `https://<IP-Adresse>:8443/web/`; die IP zeigt am Rechner `hostname -I`).
2. **Der Browser warnt, weil der Server sein Zertifikat selbst erzeugt hat;** für einen Rechner in deiner Wohnung stellt keine öffentliche Stelle eins aus. Verschlüsselt ist die Verbindung trotzdem. Einmal annehmen: Safari „Details einblenden“, „Website öffnen“; Chrome „Erweitert“, „Weiter“; Firefox „Erweitert“, „Risiko akzeptieren“. Nur bei der Adresse deines eigenen Servers. Wer sichergehen will, vergleicht den SHA-256-Fingerabdruck des Zertifikats im Browser mit der Zeile „TLS fingerprint“ im Protokoll des Servers ([[logs]]).
3. **Zugang anlegen.** Das geht genau einmal und nur aus dem Heimnetz: Wer zuerst kommt, wird Verwalter. Also gleich nach der Installation erledigen.
4. Die Seite führt durch Ordner, Umwandlung und Sicherung und das Koppeln.

Benutzername und Passwort gibt es nicht: Dieser Browser bleibt angemeldet. Zugang verloren: [[lost-access]].

## choose-folders | Die Filmordner auswählen
? Wie wähle ich meine Filmordner aus? | Wie füge ich einen weiteren Ordner hinzu? | Quelle hinzufügen | Ordner entfernen
**Im Browser:** „Einrichtung“, Schritt 2 „Ordner“, „Neu suchen“, Ordner ankreuzen, „Übernehmen“. Das Einlesen beginnt sofort, ohne Neustart. 

Fehlt ein Ordner in der Liste, den vollen Pfad in der App eingeben (mit Verwalterzugang): Einstellungen, „Server-Stand …“, „Quelle hinzufügen“, zum Beispiel `/srv/filme`; oder die Konfigurationsdatei nehmen. Ineinander liegende Ordner und Systemordner lehnt der Server ab.

**Stattdessen in der Konfigurationsdatei:** `"sources": ["/srv/filme", "/srv/serien"]` in `/etc/cinevia/configuration.json`, dann `sudo systemctl restart cinevia-server`. Jeder Ordner dort muss existieren, sonst startet der Server nicht. Bei Docker den Ordner zuerst in der Compose-Datei als weiteres Volume einbinden.

**Entfernen** hat noch keinen Knopf: Ordner aus der Konfigurationsdatei durch Löschen des Eintrags und Neustart; andere mit `DELETE /api/v2/sources/{id}`. Die Dateien bleiben.

## folder-unreadable | Ordner wird nicht angezeigt oder ist nicht lesbar
? Mein Filmordner wird nicht angezeigt oder ist nicht lesbar, was tun? | Zugriff verweigert | Rechte | 500 file_unreadable
Der Server läuft als eigener Benutzer `cinevia`, der den Ordner lesen dürfen muss.

1. Was sagt der Server? `sudo -u cinevia cinevia-server diagnose --data /var/lib/cinevia` nennt Ordner und Grund (nur mit `sudo` prüft es als root und übersieht das).
2. Ist die Platte da? `ls /srv/filme` und `findmnt`. Wenn nicht: [[mount-disk]].
3. Test: `sudo -u cinevia ls /srv/filme`. „Keine Berechtigung“? Dann erlauben:
   `sudo apt update && sudo apt install -y acl && sudo setfacl -R -m u:cinevia:rX /srv/filme && sudo setfacl -R -d -m u:cinevia:rX /srv/filme`
4. Auch die Ordner darüber müssen zugänglich sein, typisch bei Platten unter `/media/<benutzer>`: besser unter `/srv` einbinden als dort öffnen.
5. exFAT und NTFS kennen solche Rechte nicht: Dort gehört `uid=cinevia,gid=cinevia` in die Einbinde-Optionen.
6. Danach im Browser „Quellen“, „Jetzt einlesen“.

Für die kleinen `.cinevia.json`-Dateien braucht der Server auch Schreibrecht: `rwX` statt `rX`. Docker: Der Benutzer ist 65532 statt `cinevia`.

## mount-disk | Eine Platte dauerhaft einbinden
? Wie binde ich eine Platte dauerhaft ein? | fstab | Platte ist nach dem Neustart weg | USB-Platte
**Am einfachsten:** Platte anschließen und den Installer noch einmal starten; er findet Platten und bindet sie unter `/srv/cinevia/<name>` ein, ohne zu formatieren.

**Von Hand:**
1. Finden: `lsblk -f` zeigt Name, Dateisystem und UUID.
2. `sudo mkdir -p /srv/filme`
3. Eine Zeile in `/etc/fstab` (`sudo nano /etc/fstab`):
   ext4: `UUID=<uuid> /srv/filme ext4 defaults,nofail,noatime 0 2`
   exFAT: `UUID=<uuid> /srv/filme exfat defaults,nofail,noatime,uid=cinevia,gid=cinevia,umask=0002 0 0`
   NTFS: genauso mit `ntfs3` statt `exfat`.
4. `sudo systemctl daemon-reload && sudo mount -a`, dann `ls /srv/filme`.

`nofail` ist wichtig: Ohne startet der Rechner nicht, wenn die Platte fehlt. Der Server startet nach den Platten aus der `fstab`; kommt eine zu spät oder fehlt sie: [[disk-late]].

## first-scan | Wie lange das erste Einlesen dauert
? Wie lange dauert das erste Einlesen? | indizieren | Filme erscheinen noch nicht | woher kommt „Zuletzt hinzugefügt“, dort stehen alte Filme
Die Filme erscheinen nach und nach; schauen kannst du schon. Gemessen an einem Raspberry Pi mit Festplatten: technische Daten von 235 Dateien in 33 Sekunden. Bei einigen tausend Filmen rechne mit wenigen Minuten. Poster und Beschreibungen folgen langsamer, weil Wikidata nur eine Anfrage pro Sekunde erlaubt.

Während jemand schaut, liest der Server absichtlich langsamer. Das einmalige Lesen jeder Datei auf Schäden läuft bei großen Sammlungen tagelang im Hintergrund; es stört nicht. Fortschritt: „Quellen“ im Browser, oder frag einen Assistenten, der mit deinem Server verbunden ist.

**„Zuletzt hinzugefügt“** in der App richtet sich nach dem Tag, an dem der Server einen Titel zum ersten Mal aufgenommen hat, nicht nach dem Datum der Datei oder des Films. Nach einer Neuinstallation, oder wenn Dateien als neue Titel wiederkommen, stehen dort also auch alte Filme; sie rücken nach hinten, sobald neue dazukommen.

## slow-scan | Das Einlesen dauert sehr lange oder hängt
? Das Einlesen läuft seit Stunden, ist das normal? | Scan hängt | Einlesen langsam | 900 Dateien 3 Stunden
**Stunden sind nicht normal** bei ein paar Hundert Filmen. Gemessen auf einem Raspberry Pi: 235 neue Dateien in 33 Sekunden; 146 Dateien in etwa 7 Minuten, während ein Film lief.

1. **Bewegt es sich?** Browser „Quellen“: Steigt die Zahl? Dann nur abwarten.
2. **Läuft ein Film?** Dann liest der Server im Hintergrund absichtlich sehr langsam.
3. **Netzlaufwerk oder alte USB-Platte?** Disc-Abbilder brauchen je mehrere Sekunden; langsame Laufwerke vervielfachen das.
4. **Steht es?** `journalctl -u cinevia-server -n 50` nennt die letzte Datei; `sudo dmesg | tail` zeigt Plattenfehler (I/O error: [[failing-disk]]). Eine einzelne beschädigte Datei zur Probe woandershin verschieben.
5. `sudo systemctl restart cinevia-server` ist ungefährlich; das Einlesen beginnt dann neu.

Prüfsummen über ganze Dateien, falls du sie angefordert hast, dauern etwa drei Stunden je Terabyte.

## start-scan | Einlesen anstoßen, auch per Befehl oder nachts
? Kann ich das Einlesen per Cronjob oder auf der Kommandozeile starten? | Abstand zwischen den Scans | Befehl zum Einlesen | wie oft sucht der Server nach neuen Filmen
Meist brauchst du nichts zu tun: Neue Dateien auf lokalen Platten bemerkt der Server sofort, und **alle 10 Minuten** sieht er alle Ordner durch. Sofort: Browser, „Quellen“, „Jetzt einlesen“.

- **Anderer Abstand:** `"ingestAllSeconds": 3600` in der Konfiguration ([[settings]]); 0 = nur beim Start (Netzlaufwerke weiterhin alle 10 Minuten).
- **Per Befehl:** ein Kommandozeilenprogramm dafür gibt es nicht, aber einen Aufruf, mit einem Token, das `read,maintain` hat:

```sh
S=https://<Name>.local:8443/api/v2; T='Authorization: Bearer <Token>'
curl -sk -H "$T" $S/sources                              # zeigt die Kennung jedes Ordners
curl -sk -X POST -H "$T" $S/sources/<Kennung>/scan       # startet das Einlesen
```

- **Ein Assistent** an deinem Server macht es mit `scan_source`.

## setup-complete | Woran du erkennst, dass alles fertig ist
? Woran erkenne ich, dass alles fertig eingerichtet ist? | Checkliste | fertig
1. `sudo cinevia-server diagnose` meldet „All fine“ oder „0 problems“; Hinweise („hints“) sind keine Fehler. Hast du die Sicherung im Browser eingeschaltet, übergehe den Hinweis „no daily backup configured“.
2. Im Browser unter „Titel“ stehen deine Filme, „Server“ zeigt keine Warnung.
3. Die App zeigt dieselben Filme, und einer läuft mit Bild und Ton.
4. Unter „Einstellungen“ ist eine Sicherung aktiv ([[backup]]).
5. Nach einem Neustart des Rechners (`sudo reboot`) ist nach zwei Minuten alles wieder da.

Freiwillig: TMDB-Schlüssel für Poster ([[tmdb-key]]), Umwandler ([[converter]]), Zugriff von unterwegs ([[away]]).

## tmdb-key | TMDB-Schlüssel holen und eintragen
? Wie hole ich mir einen TMDB-Schlüssel und wo trage ich ihn ein? | Poster fehlen | API-Schlüssel | Filmdaten
> https://www.themoviedb.org/settings/api
Ohne Schlüssel nutzt Cinevia Wikidata: gut für Titel und Personen, aber fast nie mit Poster. Für Poster:

1. Auf https://www.themoviedb.org ein kostenloses Konto anlegen, dann Einstellungen, „API“, einen Schlüssel anfordern (privater Gebrauch).
2. Entweder den „API-Schlüssel“ oder den „API-Lesezugriffstoken“ kopieren; beide gehen.
3. Im Browser: „Einstellungen“, „Filmdaten von TMDB (freiwillig)“, einfügen, **Schlüssel speichern**. Die Poster kommen mit dem nächsten Einlesen.

Trag ihn selbst ein und schreib ihn nicht in einen Chat; ein Assistent kann ihn absichtlich nicht setzen. Cinevia bringt keinen Schlüssel mit, weil jeder seinen eigenen Zugang zu TMDB haben soll.

## description-language | Sprache der Beschreibungen
? Wie stelle ich die Sprache der Beschreibungen ein? | Sprache der Filmdaten | englische Titel
Einen Schalter gibt es nicht. Der Server speichert Texte auf Deutsch und Englisch und liefert die Sprache des Geräts oder Browsers: Ein deutsch eingestelltes Gerät bekommt deutsche Texte. Ändere also die Sprache des Geräts oder im Browser den Umschalter oben. Weitere Sprachen werden nicht geholt.

## several-folders | Mehrere Filmordner auf verschiedenen Platten
? Kann ich mehrere Filmordner auf verschiedenen Platten angeben? | volume1 und volume2 | Ordner später hinzufügen | zweite Platte
Ja, beliebig viele, auch auf verschiedenen Platten und jederzeit später. Ein Ordner innerhalb einer anderen Quelle wird abgelehnt.

- **Später, am einfachsten:** im Browser „Einrichtung“, Schritt 2, oder „Quellen“ ([[choose-folders]]). Du kannst die Frage „Folder:“ des Installers also leer lassen, wenn die Platte noch nicht angeschlossen ist; ohne Filme wartet der Server einfach.
- **Bei der Installation:** `--source` mehrmals angeben.
- **Docker:** jeden Ordner einbinden und jeden nennen:

```yaml
    command: ["start", "--data", "/data", "--source", "/films1", "--source", "/films2"]
    volumes:
      - /volume1/filme:/films1:ro
      - /volume2/filme:/films2:ro
      - data:/data
```

## disk-late | Die Platte fehlt oder kommt nach dem Neustart zu spät
? Mediathek nach dem Neustart leer, weil die Platte nicht eingebunden war | Dependency failed for /srv/filme | Platte vor Cinevia einbinden
Der Server startet schon nach den Platten aus der `/etc/fstab`. Fehlt eine Platte oder ist sie langsam, geht nichts verloren: Die Titel verschwinden so lange, Zuordnung, Fortschritt und Merkliste bleiben ein Jahr erhalten.

1. Ist sie eingebunden? `findmnt /srv/filme`. Nein: `sudo mount -a` zeigt den Grund; `lsblk -f`, ob der Rechner die Platte überhaupt sieht; `journalctl -b | grep -i mount`.
2. „Dependency failed for /srv/filme“ heißt, dass die Platte nicht rechtzeitig erschien: Kabel, Netzteil oder eine geänderte UUID in `/etc/fstab` ([[mount-disk]]).
3. Ist sie wieder da, findet der Server sie beim nächsten Durchgang, spätestens nach 10 Minuten; schneller im Browser: „Quellen“, „Jetzt einlesen“.

**Reihenfolge erzwingen** (dann startet der Server ohne die Platte nicht): `sudo systemctl edit cinevia-server`, diese Zeilen eintragen, speichern:

```
[Unit]
RequiresMountsFor=/srv/filme
```
