## pair | Apple TV, iPhone, iPad oder Mac koppeln
? Wie kopple ich mein Apple TV? | Wo finde ich den sechsstelligen Code? | App mit dem Server verbinden | Kopplungscode
1. Die App im Heimnetz öffnen, **Server verbinden …** und deinen Server aus der Liste wählen. Nicht dabei? Siehe [[app-does-not-find-server]].
2. Die App fragt nach einem **sechsstelligen Code**. Den zeigt der Server im Browser: `https://<name>.local:8443/web/`, Seite **Koppeln**, in dem Browser, in dem du den ersten Zugang angelegt hast. Ein anderer Browser oder ein Handy ist nicht angemeldet; dafür erst am Server `sudo cinevia-server web-link` (ein Passwort gibt es nicht). Oder, auch ohne Bildschirm, per SSH am Server-Rechner: `sudo cinevia-server pairing`.
3. Den Code innerhalb von 5 Minuten eintippen, „Bestätigen“. Deine Filme erscheinen.

Jedes Gerät braucht einmal einen eigenen Code. Der Code bleibt bei dir; nicht in einen Chat schreiben. Auf der Seite „Koppeln“ kannst du die Anfrage auch ohne Tippen freigeben.

**Zwei Geräte zugleich** sind kein Problem: Jedes hat seinen eigenen Code, und eine neue Anfrage ersetzt nur die ältere desselben Geräts. Nach dem Zurücksetzen eines Apple TV bleibt der alte Zugang neben dem neuen in der Liste stehen; zieh ihn zurück ([[revoke-device]]).

## which-code | Wer zeigt den Code, wer fragt danach?
? Der Apple TV zeigt einen Code an, wo gebe ich ihn ein? | der Fernseher fragt nach einem Code | welcher Code ist gemeint | Code auf dem Bildschirm
- **Der Apple TV (oder die App) FRAGT nach einem Code:** Er will sich mit deinem Server koppeln. Der Code steht **auf dem Server**: im Browser unter `https://<Name>.local:8443/web/`, Seite „Koppeln“, oder am Serverrechner mit `sudo cinevia-server pairing`. Hat jemand anderes alles eingerichtet, frag diese Person oder nimm den zweiten Weg ([[pair]]).
- **Der Apple TV ZEIGT einen Code** („… möchte dieses Gerät fernbedienen.“): Tippe ihn **auf dem iPhone oder iPad** ein, in Cinevia unter Einstellungen, „Als Fernbedienung benutzen“, im Feld „Welcher Code steht auf dem Bildschirm?“ ([[iphone-remote]]). Du hast das nicht angestoßen? Nichts tun, er verfällt.
- **Die App zeigt eine PIN** und „… möchte dieses Gerät steuern.“: Sie gehört in den Assistenten oder das Programm, das fragt ([[app-mcp]]).
- **Ein Code mit 16 oder 20 Zeichen** ist eine Einladung für das Schauen von unterwegs: in der App „Einladung“ ([[invite]]).

## code-rejected | Der Code wird nicht angenommen
? Der Code wird nicht angenommen, was tun? | falscher Code | Code abgelaufen | zu viele Versuche | 429 | Code ungültig oder abgelaufen, neuen holen
- **Falsch:** Jedes Gerät hat seinen eigenen Code. Vergleiche mit dem, der auf der Seite „Koppeln“ beim Namen dieses Geräts steht.
- **Abgelaufen:** Ein Code gilt 5 Minuten und endet, wenn der Server neu startet. In der App: **Neuen Code anfordern**.
- **Zu viele Versuche:** Nach 5 falschen Eingaben wird die Anfrage verworfen, neuen Code anfordern. Nach 10 falschen Codes in 15 Minuten sperrt der Server diese Adresse 15 Minuten; warten oder `sudo systemctl restart cinevia-server`.
- **Kein Code zu sehen:** `sudo cinevia-server pairing show --wait` am Server-Rechner zeigt ihn, sobald die App fragt.

## app-does-not-find-server | Die App findet den Server nicht
? Die App findet den Server nicht, was tun? | Wie gebe ich die Adresse von Hand ein? | Server nicht in der Liste | Lokales Netzwerk | Bonjour | iPad findet den Server nicht, die Weboberfläche geht aber am Laptop
1. **Selbes Netz?** Kein Gäste-WLAN, keine mobilen Daten, VPN aus.
2. **Erlaubnis** auf iPhone und iPad: Einstellungen, Datenschutz & Sicherheit, Lokales Netzwerk, Cinevia einschalten. Mac: Systemeinstellungen, gleiche Stelle.
3. **Läuft der Server?** `https://<name>.local:8443/web/` im Browser desselben Geräts öffnen.
4. **Adresse von Hand eingeben:** in der App „Server verbinden …“, Abschnitt „Adresse“, zum Beispiel `https://192.168.1.20:8443`, dann „Verbinden“. Die Nummer zeigt am Server `hostname -I`.
5. **Docker:** Von selbst findet die App den Server nur mit `network_mode: host`.
6. **Firewall am Server:** `sudo ufw allow 8443/tcp && sudo ufw allow 5353/udp`.
7. Manche Router trennen WLAN und Kabel („Geräte dürfen nicht untereinander kommunizieren“): abschalten.
8. **Nur ein Gerät findet ihn nicht, andere schon?** Dann ist der Server in Ordnung: dieses Gerät neu starten und prüfen, ob es im selben Netz ist, nicht im Gäste-WLAN; erscheint er weiter nicht, die Adresse von Hand eingeben (Schritt 4).

## revoke-device | Ein verlorenes Gerät trennen
? Wie trenne ich ein verlorenes Gerät? | Gerät gestohlen | entkoppeln | Zugang entziehen | Gerät umbenennen | Handy gestohlen, Gerät vom Server aussperren
Am Server-Rechner:

1. `sudo -u cinevia cinevia-server token list --data /var/lib/cinevia` zeigt alle Geräte mit Nummer, zum Beispiel `tok-3`.
2. `sudo -u cinevia cinevia-server token revoke --data /var/lib/cinevia tok-3`. Nach höchstens 10 Sekunden ist das Gerät draußen, auch mitten im Film.

Für unterwegs eingeladene Geräte beendest du im Browser: „Koppeln“, „Zugang beenden“. Den gerade benutzten Browser: „Entkoppeln“. Eine Liste aller Geräte zu Hause mit Knöpfen gibt es im Browser noch nicht. „<Name> entfernen …“ in der App lässt nur dieses Gerät den Server vergessen; der Zugang am Server bleibt, bis du ihn zurückziehst.

Mehr ist nicht nötig: Ein Cinevia-Passwort, das du ändern müsstest, gibt es auf dem Gerät nicht.

**Was der andere sieht:** Die App sagt, dass der Server diesem Gerät das Abspielen nicht mehr erlaubt; ein laufender Film hält an. Eine Nachricht wird nicht verschickt. Das Profil des Gastes bleibt, bis du es löschst ([[change-profile]]).

## device-limit | Wie viele Geräte
? Wie viele Geräte kann ich koppeln und gleichzeitig nutzen? | gleichzeitige Streams | Benutzer
Für gekoppelte Geräte gibt es keine Grenze, auch nicht durch die Lizenz. Gleichzeitige Filme begrenzt deine Hardware: Am Raspberry Pi 5 mit Kabel haben wir drei Streams mit zusammen 112 MB/s gemessen; ein 4K-Film braucht etwa 10 MB/s, eine Blu-ray 4. Rechnerisch reicht das für mehrere 4K-Filme; mehr als drei zugleich haben wir nicht gemessen. Meist ist die Platte die Grenze. Intern sind 32 Verbindungen je Netzwerkadresse und 512 insgesamt erlaubt.

## iphone-remote | iPhone oder iPad als Fernbedienung
? Wie nutze ich das iPhone als Fernbedienung? | Apple TV mit dem iPhone steuern
**Ab App {{remoteApp}}**, auf beiden Geräten, im selben Netz.

1. Cinevia auf Apple TV und iPhone öffnen.
2. iPhone: Einstellungen, **Als Fernbedienung benutzen**, das Apple TV wählen, „Koppeln“, „Code anzeigen“.
3. Den Code vom Fernseher am iPhone eintippen, „Koppeln“.

Danach öffnet eine Leiste unten die Fernbedienung: Pause, 10 Sekunden zurück, 30 vor, Zeitleiste und „Was war das?“ (12 Sekunden zurück, kurz mit Untertiteln). Tonspur und Untertitel wählst du am Fernseher. Auf einer Filmseite startet „Auf … abspielen“ den Film am Fernseher. Erscheint das Apple TV nicht: Dort muss unter Einstellungen, „API & MCP“, „Fernbedienung durch iPhone und iPad erlauben“ und „Im lokalen Netz“ an sein.

## invite | Freunde oder Familie einladen
? Wie lade ich Freunde oder Familie ein? | Mediathek teilen | anderen Zugriff geben | Großeltern schauen bei sich zu Hause unsere Filme | andere Haushalte | per QR-Code einladen | vom Apple TV aus einladen | Gast erst freigeben
**Bei dir zu Hause:** Die Person installiert die App und koppelt wie du ([[pair]]). Den Kauf deckt in der Familie die Familienfreigabe.

**Außer Haus,** ab Server {{awayServer}} und App {{remoteApp}}: zuerst den Zugriff einrichten ([[away]]), dann im Browser „Koppeln“, **Gerät für unterwegs einladen**. Den Link (7 Tage) nur dieser Person schicken: Wer ihn hat, kommt hinein. Auf iPhone, iPad und Mac öffnet sie ihn und verbindet. **Für ein Apple TV:** die Einladung in Cinevia auf einem iPhone im selben WLAN öffnen, „Apple TV einrichten“, den QR-Code am Fernseher scannen; oder den Link auf irgendeinem Handy oder Rechner öffnen und den dort gezeigten Code mit 20 Zeichen eintippen, der so lange gilt wie der Link. Ein zweiter Code mit 16 Zeichen zum Vorlesen am Telefon gilt 10 Minuten. Eine Einladung gilt für genau ein Gerät und nur zum Schauen. „Zugang beenden“ stoppt sofort. Der Gast bekommt von Haus aus ein eigenes Profil, damit dein Fortschritt getrennt bleibt, und sieht dann **alles** (außer dein Standardprofil hat eine Altersgrenze). Nur Kinderfilme: beim Einladen statt „Neues Profil für diese Person“ ein Profil mit Altersfreigabe wählen; der Server setzt sie durch, und ein Gast kann das Profil nicht wechseln. Einzelne Filme oder Ordner freigeben geht nicht.

Wen du deine Filme schauen lassen darfst, richtet sich nach dem Recht deines Landes; innerhalb der Familie ist es im Allgemeinen am einfachsten.

**Mehr Kontrolle:** Mit „Neue Geräte warten auf meine Freigabe“ im Browser kann ein neues Gerät erst schauen, wenn du es dort freigibst; eine Mitteilung bekommst du nicht. **Vom Apple TV aus einladen:** im Browser unter „Meine Geräte“ einmal „Darf einladen“ ankreuzen; dann zeigt Einstellungen, „Jemanden einladen“ einen QR-Code, der einen Tag gilt.

## device-rights | Was ein gekoppeltes Gerät darf
? Können meine Kinder über die App etwas löschen oder verstellen? | Film aus Versehen gelöscht | Was dürfen andere ändern?
**Filme löschen geht** über Cinevia überhaupt nicht, weder in der App noch im Browser noch durch einen Assistenten.

Ein gekoppeltes Gerät darf schauen, eigenen Fortschritt, Merkliste und Tonversatz ändern, das Profil wechseln (mit PIN, wenn eine gesetzt ist) und andere Geräte steuern, zum Beispiel den Film im Wohnzimmer anhalten. Es darf **nicht** Zuordnungen korrigieren, Ordner wählen, Servereinstellungen ändern, das Einlesen starten oder andere koppeln.

**Ausnahme:** Wurde ein Gerät gekoppelt, als es noch keinen Verwalter gab, ist es selbst Verwalter. Das dann nicht den Kindern geben.

Fehlt trotzdem ein Film, ist seine Datei oder Platte weg: [[missing-film]], [[all-films-gone]]. Was Kinder sehen, begrenzt [[parental-control]].
