## away | Von unterwegs schauen
? Kann ich von unterwegs schauen? | Fernzugriff | Zugriff aus dem Internet | im Urlaub | mobile Daten | Wie komme ich im Hotel oder von unterwegs an meine Filme? | Ich bin schon im Urlaub und habe vorher nichts eingerichtet
> {{repo}}/blob/main/docs/remote-access.de.md
**Ja, ab Server {{awayServer}} und App {{remoteApp}}**, direkt von deinem Server, ohne Umweg über Dritte. Ab Werk aus. Zeigt `latest_version` ältere Versionen, geht heute nur der Weg per VPN ([[vpn]]).

1. Browser: „Koppeln“, **Zugriff aus dem Internet**, einschalten. Der Server öffnet einen zweiten Port, meist **48443**, nur zum Schauen.
2. Router: TCP-Port 48443 an den Server weiterleiten ([[port-forward]]).
3. „Zugriff testen“ prüft von außen, ob es ankommt.
4. Deine Adresse eintragen, am besten einen DynDNS-Namen.
5. **Gerät für unterwegs einladen:** ein Link für ein Gerät, 7 Tage ([[invite]]). **Deine eigenen Geräte brauchen keine Einladung:** unter „Meine Geräte“ „Auch unterwegs“ ankreuzen und Cinevia auf dem Gerät einmal zu Hause öffnen.

Die App wechselt selbst zwischen zu Hause und unterwegs. Freigabe nicht möglich: [[ds-lite]]. Wie gut es aussieht: [[away-bandwidth]].

**Schon unterwegs und nichts vorbereitet?** Dann kommst du von dort nicht an deine Filme, egal in welcher Qualität. Jemand zu Hause müsste den Zugriff einschalten, oder ein schon vorhandenes VPN in dein Heimnetz hilft ([[vpn]]).

## port-forward | Portfreigabe an der FRITZ!Box und anderen Routern
? Welche Portfreigabe brauche ich an der FRITZ!Box? | Port im Router öffnen | Port 48443 | UniFi
> {{repo}}/blob/main/docs/remote-access.de.md
**Nur TCP 48443 an den Cinevia-Server weiterleiten. Nie Port 8443**, der ist für die Verwaltung zu Hause.

**FRITZ!Box:** Internet, Freigaben, Reiter „Portfreigaben“, „Gerät für Freigaben hinzufügen“, den Server wählen, „Neue Freigabe“, „Portfreigabe“: Anwendung „Andere Anwendung“, Bezeichnung Cinevia, Protokoll TCP, Port an Gerät 48443 bis 48443, Port extern gewünscht 48443, „Freigabe aktivieren“, OK. Dem Server unter Heimnetz, Netzwerk „immer die gleiche IPv4-Adresse zuweisen“.

**UniFi:** Einstellungen, Policy Engine, Port Forwarding: externer Port 48443, Adresse und Port des Servers, TCP. **Andere:** nach „Portweiterleitung“, „Virtueller Server“ oder „NAT“ suchen.

Als Adresse einen Namen, der der wechselnden IP folgt: bei der FRITZ!Box MyFRITZ! oder DynDNS. Danach in Cinevia „Zugriff testen“.

## ds-lite | DS-Lite und CGNAT
? Mein Anbieter hat DS-Lite oder CGNAT, was nun? | keine öffentliche IPv4-Adresse | Portfreigabe geht nicht
Dann teilst du dir eine IPv4-Adresse mit anderen, und eine Freigabe kann nicht ankommen. Anzeichen: Der Router zeigt einen DS-Lite-Tunnel oder eine andere Internetadresse als eine Seite wie „Wie ist meine IP“.

1. **Den Anbieter fragen** nach einer öffentlichen IPv4-Adresse oder „Dual Stack“; manche geben sie auf Nachfrage kostenlos, manche nur in bestimmten Tarifen.
2. **IPv6:** geht, wenn beide Seiten es haben. Im Router den Port für die IPv6-Adresse des Servers öffnen und einen Namen verwenden, der dorthin führt. Es gibt dann nur den Einladungslink, keinen Code, und der Test deckt es nicht ab.
3. **Ein VPN ohne Freigabe,** etwa Tailscale ([[vpn]]).

Steht dein Router hinter einem anderen, muss der äußere an den inneren weiterleiten.

## vpn | VPN, Tailscale, WireGuard
? Geht es über VPN, Tailscale oder WireGuard? | FRITZ!Box-VPN | ohne Portfreigabe | Brauche ich mit VPN eine Portweiterleitung?
Ja. Mit einem VPN ist das Gerät wie zu Hause, und du brauchst keine Freigabe für Cinevia und keine Einladung; es geht auch mit älteren Serverversionen.

- **WireGuard,** in vielen Routern eingebaut, zum Beispiel in der FRITZ!Box (Internet, Freigaben, VPN): Verbindung anlegen, WireGuard-App auf dem iPhone installieren, QR-Code scannen. Der Router muss von außen erreichbar sein, mit DS-Lite oder CGNAT geht es deshalb meist nicht.
- **Tailscale:** auf Server und Gerät installieren (auch fürs Apple TV gibt es eine App); hilft bei DS-Lite. Selbst getestet haben wir es nicht.

Das Gerät zuerst zu Hause koppeln. Findet die App den Server unterwegs nicht, die Adresse von Hand eingeben ([[app-does-not-find-server]]), bei Tailscale die mit 100 am Anfang. Auch hier begrenzt der Upload deines Anschlusses die Qualität.

## travel-server | Den Server mitnehmen: Wohnmobil, Boot, Ferienhaus
? Wir nehmen den Pi mit eigenem Router ohne Internet im Wohnmobil mit, geht das? | Camper ohne Internet | anderer Router, bleibt die Kopplung | eigener Apple TV in der Ferienwohnung
**Ist der Server dabei, braucht es kein Internet,** nur einen eigenen Router oder ein WLAN. Die Kopplung hängt am Schlüssel des Servers, nicht an der Adresse, und übersteht einen anderen Router. Findet die App den Server nicht: „Server verbinden …“ und seine Adresse eintippen. Zu Hause geholte Poster und Beschreibungen liegen auf dem Server; blättere vor der Abfahrt einmal durch die Mediathek. Neue Filme bekommen ihre Daten, sobald wieder Internet da ist. Eine ganze Reise haben wir nicht erprobt.

**Der Server bleibt daheim, ein Apple TV steht in der Ferienwohnung:** Zugriff aus dem Internet einschalten ([[away]]) und, bevor du ihn mitnimmst, bei diesem Apple TV unter „Meine Geräte“ „Auch unterwegs“ ankreuzen und Cinevia darauf einmal zu Hause öffnen. Dann läuft es dort von selbst, mit demselben Profil und Fortschritt. Steht er schon in der Wohnung? Dann lade ihn mit einem Link ein ([[invite]]) und wähle dein eigenes Profil.

**Aus einem Büro- oder Hotelnetz** kann der Zugriff gesperrt sein, weil er einen ungewöhnlichen Port benutzt; versuch dann das Mobilfunknetz oder ein VPN ([[vpn]]).

## away-bandwidth | Bandbreite unterwegs
? Welche Bandbreite brauche ich unterwegs? | Upload | Datenvolumen | Qualität unterwegs | langsames Netz unterwegs, kein Transcoding
**Beide Enden zählen: der Upload deines Anschlusses zu Hause und das Netz, in dem du gerade bist.** Das langsamere entscheidet. Der Film kommt im Original; er wird nicht verkleinert.

- DVD: etwa 5 bis 10 Mbit/s; typische Blu-ray: 20 bis 35 Mbit/s; 4K-Disc: oft über 60 Mbit/s.
- Mobil verbraucht eine Blu-ray etwa 12 GB pro Stunde.

Mit 10 Mbit/s Upload laufen nur DVDs und kleine Dateien, mit 40 Mbit/s Blu-rays. `"awayMbits"` in der Konfiguration begrenzt die Nutzung auf zum Beispiel 80 % deines Uploads, damit der Rest des Haushalts nicht ausgebremst wird. Eine kleinere Fassung für unterwegs gibt es nicht. Reicht es am Urlaubsort oder zu Hause nicht? Dann hält der Film zum Laden an. Ausweg: die Filmdateien vor der Abfahrt auf das Gerät kopieren; einen Download-Knopf hat die App nicht ([[offline]]).

## away-security | Ist der Zugriff aus dem Internet sicher?
? Ist der Zugriff aus dem Internet sicher? | Risiko offener Port | Hacker | Sicherheit Fernzugriff | Kann jemand aus dem Internet auf meinen Server? | prüfen ob er offen ist
Jeder offene Port ist eine Angriffsfläche; darum ist er ab Werk aus. Was dich schützt:

- **Eigener Port nur zum Schauen:** Einrichtung, Verwaltung, Koppeln, MCP und Weboberfläche gibt es dort nicht.
- **Nur eingeladene Geräte:** Jede Einladung gilt einmal, für ein Gerät, und läuft ab. Wer nicht eingeladen ist, bekommt nichts, nicht einmal Titel.
- **Verschlüsselt** mit TLS; die App prüft den Schlüssel deines Servers und lehnt einen falschen ab.
- **„Zugang beenden“** stoppt ein Gerät sofort, auch mitten im Film.
- Grenzen gegen Ausprobieren und ein Protokoll der Zugriffe.

Was du tun solltest: nie 8443 weiterleiten, Updates einspielen, eine Einladung nur an die Person schicken, für die sie ist. Eine unabhängige Sicherheitsprüfung gab es nicht. Willst du keinen offenen Port, nimm ein VPN ([[vpn]]).

**Ist mein Server gerade von außen erreichbar?** Im Router unter Portfreigaben nachsehen: Ohne Freigabe (auch keine für IPv6) kommt aus dem Internet nichts herein. Eine Freigabe auf 48443 ist fürs Schauen unterwegs; eine auf **8443 bitte löschen**. Allein durch die Installation ist nichts offen.

