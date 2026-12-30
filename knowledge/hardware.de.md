## hardware-minimum | Welche Hardware du brauchst
? Welche Hardware brauche ich mindestens? | Voraussetzungen | Was brauche ich für Cinevia? | Einkaufsliste | Was muss ich kaufen, wenn ich bei null anfange?
1. **Einen Server:** Raspberry Pi 4 oder 5 mit 64-Bit-System (empfohlen: ab 4 GB RAM, microSD-Karte ab 16 GB) oder einen Rechner oder ein NAS mit 64-Bit-Linux oder Docker (arm64 oder amd64).
2. **Eine Platte** für die Filme, zum Beispiel per USB. Siehe [[storage-size]].
3. **Ein Gerät zum Schauen:** Apple TV, iPhone, iPad oder Mac mit {{minOS}}. Für 4K und Dolby Vision empfehlen wir ein Apple TV 4K ab der 2. Generation.
4. **Heimnetz,** den Server am besten per Kabel.
5. **Filme als Dateien.** Für eigene Discs außerdem ein passendes Laufwerk an einem Mac oder Linux-Rechner.

Nicht nötig: Grafikkarte, schneller Prozessor, Receiver, Konto. Das Werkzeug `recommend_hardware` gibt eine Empfehlung für deinen Fall.

**Von null an, die ganze Liste:** Raspberry Pi 4 oder 5 mit Netzteil, microSD-Karte, Netzwerkkabel, USB-Festplatte; ein Computer mit Kartenleser zum Einrichten; Apple TV 4K; die App ({{price}}). Die Filme: Cinevia bringt keine mit, für Discs also ein Laufwerk an einem Mac oder Linux-Rechner und Zeit zum Einlesen. Preise: [[total-cost]]. Das Einrichten dauert für Einsteiger etwa eine Stunde ([[install-duration]]).

## raspberry-pi | Welcher Raspberry Pi
? Welchen Raspberry Pi soll ich für 4K kaufen und wie viel RAM? | Reicht ein Raspberry Pi 3? | Pi Zero | Pi 4 oder Pi 5
**Empfehlung: Raspberry Pi 5 mit 4 GB.** Ein Pi 4 mit 4 GB reicht auch, selbst für 4K, denn der Server liefert die Dateien nur aus und wandelt beim Schauen nie um. Mehr RAM bringt fürs Schauen nichts.

Gemessen am Pi 5 (16 GB, USB-Platten im RAID 1, Gigabit-Kabel): 112 MB/s bei drei Streams zugleich, rund 40 MB RAM für den Server. Eine 4K-Disc braucht bis etwa 16 MB/s. Für den Pi 4 haben wir keine Messung.

**Pi 3:** nicht empfohlen. Der Server läuft dort mit einem 64-Bit-System, aber Netzwerk (100 Mbit/s, beim 3B+ etwa 300) und USB 2 sind für 4K knapp. Für DVDs und einzelne Blu-rays ist ein vorhandener 3B+ einen Versuch wert; getestet haben wir ihn nicht. **Pi Zero 2 und 32-Bit-Systeme:** nicht geeignet; der Installer lehnt 32 Bit ab.

Soll der Pi auch DVDs umwandeln oder Dolby-Spuren erzeugen, ist ein Pi 5 deutlich besser.

## nas | Synology, QNAP, Unraid, TrueNAS, Proxmox
? Läuft der Server auf meiner Synology oder QNAP? | Läuft er auf Unraid, TrueNAS oder Proxmox? | NAS mit Docker | Container Manager
Ja, wenn das Gerät **Docker-Container** ausführen kann und einen 64-Bit-Prozessor hat (amd64 oder arm64). Synology: Container Manager; QNAP: Container Station; Unraid und TrueNAS SCALE: deren App- oder Docker-Funktion; Proxmox: eine kleine Debian-VM oder ein Container mit der normalen Installation. **Selbst getestet haben wir diese Systeme nicht**; wir testen Debian, Ubuntu, Raspberry Pi OS und Docker unter Linux.

Darauf achten:
- Image `ghcr.io/cinevia-app/cinevia-server:latest`, Datenbereich auf `/data`, Filme nur lesend auf `/films`;
- der Container läuft als Benutzer 65532, der die Filme lesen dürfen muss;
- `network_mode: host` statt `ports`, und in der Beispieldatei auch `--without-bonjour` entfernen, damit die App den Server von selbst findet; sonst Port 8443 freigeben und die Adresse in der App eingeben;
- bei nur lesend eingebundenen Filmen `"sidecars": false` setzen ([[settings]]).

Kann das NAS kein Docker, lass den Server auf einem Raspberry Pi laufen und binde dort den NAS-Ordner ein ([[network-share]]). Schreib uns mit `send_feedback`, wie es auf deinem NAS geklappt hat.

**Prozessor:** Viele kleine QNAP- und Synology-Modelle mit ARM haben nur 32 Bit, dort läuft es nicht. Prüfen: `uname -m` per SSH muss `aarch64` oder `x86_64` zeigen, oder im Datenblatt nachsehen. **Umwandler auf kleinem Prozessor (Celeron):** nicht gemessen; er nutzt höchstens die Hälfte der Kerne und kann auf einem anderen Rechner laufen ([[converter-elsewhere]]). Der Server allein braucht wenig.

## windows-server | Der Server unter Windows
? Läuft der Server unter Windows? | Windows-PC als Server | WSL
Eine Windows-Version des Servers gibt es nicht. Gehen könnte es mit Docker Desktop unter Windows; getestet haben wir das nicht, die App findet den Server dort nicht von selbst (Adresse `https://<PC-Adresse>:8443` eingeben), und der PC muss beim Schauen immer an sein. Wir empfehlen einen Raspberry Pi oder kleinen Linux-Rechner, der die Filme aus einem freigegebenen Windows-Ordner liest ([[network-share]]).

## mac-server | Der Server auf einem Mac
? Läuft der Server auf einem Mac? | Mac mini als Server | macOS-Server
Ein fertiges Paket für den Mac gibt es nicht: Der Installer ist für Linux. Zwei Wege für Erfahrene: Docker Desktop (die App findet den Server dann nicht von selbst, Adresse eingeben) oder den Server mit Swift aus dem Quelltext bauen; wir entwickeln am Mac, bieten das aber nicht als fertiges Produkt an. Einfacher ist ein Raspberry Pi.

Willst du nur an diesem Mac schauen, brauchst du für einzelne Dateien keinen Server: Die App öffnet Filme direkt (Ablage, „Datei öffnen …“). Ein Mac kann auch die Arbeit des Umwandlers übernehmen.

## storage-size | Wie viel Speicherplatz du brauchst
? Wie viel Speicherplatz brauche ich für 200 Blu-rays? | Wie groß ist ein Film? | Plattengröße | TB
Je Disc: **DVD 4-8 GB, Blu-ray 25-50 GB, 4K UHD 50-100 GB, HD DVD 15-30 GB.**

- 200 Blu-rays: 5 bis 10 TB, also eine Platte mit 12 TB einplanen.
- 200 DVDs: 0,8 bis 1,6 TB.
- 100 4K UHDs: 5 bis 10 TB.

Beim Einlesen einer Disc brauchst du am Rechner vorübergehend etwa das Doppelte ihrer Größe. Der Server selbst braucht wenig: mindestens 200 MB zum Installieren, und auf seinem eigenen Laufwerk muss mehr als 1 GB frei bleiben. Plane eine zweite Platte für eine Kopie der Filme ein.

## which-disk | Platte, Dateisystem, RAID
? Welche Festplatte oder welches RAID ist sinnvoll? | Kann ich eine USB-Festplatte am Pi nutzen, welches Dateisystem? | NTFS, exFAT, ext4 | SSD oder HDD
**Eine gewöhnliche USB-3-Festplatte reicht.** Ein Stream braucht höchstens etwa 16 MB/s, eine Festplatte liefert um die 100. Eine SSD bringt fürs Schauen nichts. Große 3,5-Zoll-Platten brauchen ein eigenes Netzteil; nicht vom Pi versorgen.

**Dateisystem:** ext4, wenn die Platte am Server bleibt. exFAT oder NTFS gehen auch und sind praktisch, wenn du die Platte auch an PC oder Mac steckst. Der Installer findet angeschlossene Platten mit ext4, btrfs, xfs, exFAT, FAT und NTFS und bindet sie dauerhaft ein; er formatiert nichts.

**RAID** ist nicht nötig. RAID 1 hält den Betrieb aufrecht, wenn eine Platte ausfällt, ist aber **keine Sicherung**: Eine zweite Platte mit einer Kopie an einem anderen Ort schützt besser. Ein RAID richtet Cinevia nicht ein.

## network-share | Filme auf einem NAS oder Netzlaufwerk
? Können die Filme auf einem NAS liegen (SMB, NFS)? | Netzlaufwerk | Freigabe einbinden | fstab
Ja. Binde die Freigabe auf dem Server-Rechner ein und wähle dann den Ordner wie jeden anderen. In `/etc/fstab` je eine Zeile:

- **NFS:** `nas.local:/volume1/filme /srv/filme nfs ro,_netdev,nofail,x-systemd.automount 0 0` (braucht `sudo apt install nfs-common`)
- **SMB:** `//nas.local/filme /srv/filme cifs credentials=/etc/cinevia-smb,uid=cinevia,gid=cinevia,ro,_netdev,nofail 0 0` (braucht `cifs-utils`; in der Datei `/etc/cinevia-smb` stehen `username=` und `password=`, mit `chmod 600` schützen)

Danach `sudo mkdir -p /srv/filme && sudo systemctl daemon-reload && sudo mount /srv/filme`. Ohne `ro` kann der Server seine kleinen Begleitdateien neben die Filme schreiben; damit bleiben Zuordnung und Fortschritt erhalten, wenn Dateien umziehen.

Auf Netzlaufwerken bemerkt der Server neue Filme nicht sofort, sondern beim regelmäßigen Einlesen alle 10 Minuten. Der Film geht zweimal durchs Netz, also Kabel verwenden.

## wifi-or-cable | WLAN oder Kabel
? Reicht WLAN für 4K oder brauche ich Kabel? | Netzwerkgeschwindigkeit | Bandbreite zu Hause
**Server: möglichst immer per Kabel.** **Apple TV:** Kabel ist am besten; gutes WLAN 5 oder 6 in der Nähe des Routers reicht meistens.

Was ein Film braucht: DVD bis 10 Mbit/s, Blu-ray meist 20-35 und höchstens etwa 50, 4K-Discs oft über 60 mit Spitzen über 100. Das WLAN muss das dauerhaft liefern, nicht nur kurz. Hält ein Film zum Laden an, probiere zuerst ein Kabel.

## power-consumption | Stromverbrauch
? Wie viel Strom verbraucht das? | Stromverbrauch | Stromkosten
Gemessen haben wir es nicht. Obergrenzen: Zum Raspberry Pi 4 gehört ein Netzteil mit 15 Watt, zum Pi 5 eins mit 27 Watt; im normalen Betrieb braucht ein Pi nur wenige Watt. Eine 3,5-Zoll-Festplatte kommt mit grob 5 bis 10 Watt dazu, solange sie sich dreht.

Als Rechnung: 10 Watt rund um die Uhr sind etwa 88 kWh im Jahr, bei 0,35 € je kWh rund 31 €. Willst du es genau wissen, miss es mit einem Zwischenstecker.

## which-apple-tv | Welches Apple TV und welche Systemversionen
? Welches Apple TV brauche ich? | Welche iOS-, tvOS- und macOS-Version brauche ich? | Apple TV HD | Systemanforderungen der App
> {{appStore}}
**System:** {{minOS}}. {{macNote}}

**Apple TV:** Wir empfehlen ein **Apple TV 4K ab der 2. Generation (2021)**, vor allem für 4K mit Dolby Vision. Auch das erste Apple TV 4K (2017) spielt 4K in HEVC, das haben wir gemessen. Das Apple TV HD läuft ebenfalls mit tvOS 18, gibt aber höchstens 1080p aus und ist von uns mit Cinevia nicht getestet.

Ein Apple TV ist nicht zwingend: iPhone, iPad und Mac spielen auch.

## receiver | Receiver und Soundbar
? Brauche ich einen AV-Receiver? | Soundbar | Heimkinoanlage
Nein. Die App gibt ihren Ton an das Apple TV, und das reicht ihn an Fernseher, Soundbar oder HomePods weiter; einzelne Modelle wie Sonos Beam oder HomePods haben wir nicht getestet. Fehlt dort nur bei manchen Filmen der Ton, liegt es am Format der Spur: [[no-sound]]. Mit einem Receiver am Apple TV bekommst du Raumklang aus Dolby Digital und Dolby Digital Plus. Was bei DTS, TrueHD und Atmos passiert, steht in [[sound-formats]].

## headphones | AirPods und Kopfhörer
? Kann man zwei Paar AirPods am Apple TV benutzen? | Bluetooth-Kopfhörer | nachts leise schauen | Audio teilen
Cinevia gibt den Ton an Apples System, und das schickt ihn an die verbundenen Kopfhörer. Verbinde sie im Kontrollzentrum des Apple TV oder unter Einstellungen, Fernbedienungen und Geräte, Bluetooth. Für zwei Paare bietet Apple an derselben Stelle „Audio teilen“ an. **Mit AirPods und „Audio teilen“ haben wir Cinevia noch nicht erprobt;** laufen Bild und Ton auseinander, siehe [[audio-sync]], und sag es uns.

## total-cost | Was eine komplette Einrichtung kostet
? Was kostet mich eine komplette Einrichtung ungefähr? | Budget | Gesamtpreis Hardware
Eine feste Summe nennen wir nicht, weil die Preise für Platinen und Platten stark schwanken. Zusammenzählen:

1. Raspberry Pi 5 mit 4 GB, Netzteil, Gehäuse, microSD-Karte (nichts, wenn du ein NAS mit Docker oder einen alten 64-Bit-PC hast);
2. eine USB-Festplatte in der nötigen Größe ([[storage-size]]), am besten eine zweite als Kopie;
3. die App: einmalig {{price}};
4. für eigene Discs, falls kein Laufwerk da ist: ein DVD- oder Blu-ray-Laufwerk; für 4K UHD ein passendes Modell ([[uhd]]); für Blu-rays eventuell eine MakeMKV-Lizenz;
5. ein Apple TV, falls du keins hast und am Fernseher schauen willst.

Meist ist die Platte der größte Posten. Die Server-Software ist kostenlos. Aktuelle Preise der Teile siehst du bei einem Händler deiner Wahl.

## old-computer | Ein alter Laptop oder PC als Server
? Brauche ich einen Raspberry Pi oder geht mein alter Laptop? | Mini-PC, NUC | alter PC | Celeron
Ein Raspberry Pi ist nicht nötig. Ein alter Laptop, PC, Mini-PC oder NUC geht, wenn er einen **64-Bit-Prozessor hat und mit Linux läuft**: Debian 12 oder Ubuntu 22.04 oder neuer. Windows oder macOS darauf muss Linux weichen, oder es bleibt bei den Nachteilen in [[windows-server]] und [[mac-server]].

- **Leistung:** fast jede reicht, der Server gibt nur Dateien heraus; er braucht weniger als 100 MB Speicher.
- **DVDs umwandeln** kostet Rechenzeit. Der Umwandler läuft mit niedrigem Vorrang und lässt dem Server Luft; wie lange es auf einem Celeron dauert, haben wir nicht gemessen. Er kann auch auf einem anderen Rechner laufen ([[converter-elsewhere]]).
- **Laptop:** Er darf beim Zuklappen nicht einschlafen: in `/etc/systemd/logind.conf` `HandleLidSwitch=ignore` setzen, dann neu starten. Netzwerkkabel verwenden.
- Er muss an sein, wenn du schaust; ein Pi braucht weniger Strom ([[power-consumption]]).

## side-by-side | Neben Plex, Jellyfin, Pi-hole oder Home Assistant
? Kann Cinevia neben Plex, Jellyfin oder Emby auf demselben Rechner laufen? | Ports | Pi-hole und Home Assistant auf demselben Pi
Ja. Cinevia benutzt Port **8443** (TCP) und Bonjour (UDP 5353), um gefunden zu werden, und 48443 nur, wenn du den Zugriff aus dem Internet einschaltest ([[ports]]). Das stößt meist nicht zusammen:

- Plex 32400, Jellyfin und Emby 8096 und 8920, Pi-hole 53 und 80 oder 443, Home Assistant 8123.
- UniFi benutzt ebenfalls 8443: Cinevia einen anderen Port geben ([[change-port]]).

Vor der Installation prüfen: `sudo ss -ltnp | grep 8443` gibt nichts aus, wenn der Port frei ist.

**Derselbe Filmordner:** Alle dürfen ihn gleichzeitig lesen. Cinevia legt neben jeden Film eine kleine Datei `<film>.cinevia.json`; die anderen übergehen sie. Willst du das nicht: `"sidecars": false` ([[settings]]).

**Speicher:** Der Server selbst braucht weniger als 100 MB. DVDs umwandeln nutzt mit niedrigem Vorrang etwa die Hälfte der Prozessorkerne und bis etwa 1 GB Speicher je Auftrag; auf einem kleinen Pi mit anderen Diensten auf die Nacht begrenzen ([[converter]]). Selbst getestet haben wir diese Kombinationen nicht.

## memory-sd-card | Arbeitsspeicher, SD-Karte, Datenbank
? Reichen 2 GB Arbeitsspeicher? | SD-Karte oder SSD für die Datenbank | Wo liegt die Datenbank? | Verschleiß der SD-Karte | NVMe oder SSD für den Pi, lohnt sich das? | Größe von Postern und Datenbank
**Arbeitsspeicher:** Der Server braucht nach dem Start 13 MB und blieb mit drei Filmen zugleich unter 40 MB. Ein Pi 4 mit 2 GB reicht also zum Schauen. 4 GB empfehlen wir, wenn darauf DVDs umgewandelt werden (bis etwa 1 GB je Auftrag) oder mehrere im Browser schauen (je etwa 100 MB).

**Datenbank:** `/var/lib/cinevia/catalog.sqlite`, bei Docker im Volume unter `/data`. **Die SD-Karte reicht;** eine SSD ist nicht nötig. Im Leerlauf wird nichts geschrieben, beim Schauen etwa 0,6 MB pro Stunde. Die Filme selbst gehören auf eine Platte, nicht auf die Karte.

Eine SD-Karte kann trotzdem eines Tages sterben: die tägliche Sicherung auf die Filmplatte einschalten ([[backup]]); dann ist eine neue Karte schnell eingerichtet ([[restore]]).

**Wie groß wird der Katalog?** Etwa 5 KB je Film für die Datenbank und 30 KB für die gespeicherten Antworten, dazu ein oder zwei Bilder. Bei 2000 Filmen sind das rund 70 MB und die Poster, deren Größe wir nicht gemessen haben; eine Karte mit 32 GB reicht gut. Erzeugte Untertiteltexte belegen höchstens 512 MB.

