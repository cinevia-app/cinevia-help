## data-collected | Welche Daten Cinevia sammelt
? Welche Daten sammelt Cinevia? | Datenschutz | Telemetrie | Tracking | DSGVO
> {{website}}/datenschutz/
**App und Server: keine.** Kein Konto, keine Analyse, keine Werbung, keine Telemetrie. Filme, Titel, Fortschritt und Merkliste bleiben auf deinem Server. Apple teilt uns nur Verkaufszahlen mit und, wenn du es am Gerät erlaubt hast, anonyme Absturzberichte.

**Diese öffentliche Hilfe** speichert keine Gespräche und kein Protokoll der Fragen; zum Schutz vor Missbrauch wird die gekürzte Netzadresse nur im Arbeitsspeicher gehalten, höchstens einen Tag. Gespeichert wird nur, was du ausdrücklich mit `send_feedback` schickst: der Text, den du vorher gesehen hast, dazu Eingangsnummer, Tag und Sprache. Dein Assistent selbst ist ein Dienst seines Anbieters; dort gelten dessen Regeln.

Mit welchen Diensten der Server spricht: [[outgoing-connections]].

## outgoing-connections | Mit welchen Diensten der Server spricht
? Mit welchen Diensten im Internet spricht der Server? | ausgehende Verbindungen | nach Hause telefonieren | Internet sperren | Holt der Server Daten aus dem Internet, von wo, und kann ich das abschalten?
- **Wikidata und Wikimedia** (`query.wikidata.org`, `commons.wikimedia.org`, `upload.wikimedia.org`): Titel und Jahr der Filme zum Nachschlagen. Aus: `"lookup": false`.
- **TMDB** (`api.themoviedb.org`, `image.tmdb.org`): nur mit deinem eigenen Schlüssel. Aus zusammen mit `lookup` oder den Schlüssel entfernen.
- **GitHub** (`github.com` und dessen Download-Server): fragt einmal am Tag nach Updates. Aus: `"updateChannel": ""`.
- **Erreichbarkeitstest** (`reach.juergenkoller.software`, von uns betrieben): nur wenn du „Zugriff testen“ drückst; erfährt deine Adresse, den Port und den öffentlichen Schlüssel des Servers, speichert nichts. Aus: `"awayCheck": ""`.

Die Einstellungen gehören in `/etc/cinevia/configuration.json`, danach neu starten. Sonst nichts. Schauen geht auch, wenn der Server gar kein Internet hat.

Titel und Jahr deiner Filme gehen also an Wikidata (mit deinem Schlüssel auch an TMDB), solange `lookup` an ist; das ist ab Werk so. Docker: Die Datei kommt wie in [[settings]] beschrieben in das Volume. Die App selbst spricht nur mit deinem Server.

## assistant-sees | Was ein Assistent von deiner Sammlung sieht
? Was sieht mein KI-Assistent von meiner Sammlung? | KI und Datenschutz | Daten an Claude oder ChatGPT
**Ohne Token: nichts.** Auch diese öffentliche Hilfe weiß nichts über deinen Server.

Mit einem Token für deinen Server sieht der Assistent, was die Rechte erlauben: mit `read` Titel, Dateinamen samt Unterordner, technische Daten, Fortschritt und Merkliste; mit `maintain` oder `manage` auch den vollen Pfad deiner Filmordner; mit `manage` Einstellungen und Diagnose. Nie sieht er Schlüssel, PINs, Tokens oder, ab Werk, Kopplungscodes, und kein Bild und keinen Ton der Filme.

Was er liest, wird Teil deines Gesprächs und geht an den Anbieter des Assistenten, zum Beispiel Anthropic oder OpenAI, nach dessen Datenschutzregeln. Willst du das nicht, nutze keinen Assistenten oder einen, der auf deinem eigenen Rechner läuft. Zurücknehmen kannst du es jederzeit: [[revoke-token]].

## watch-history | Wer was geschaut hat, und wie man es löscht
? Speichert der Server, wer wann was geschaut hat? | Verlauf löschen | nachsehen, was meine Tochter zuletzt geschaut hat | DSGVO im Büro, Pausenraum
**Gespeichert auf deinem Server, sonst nirgends:** je Profil und Titel die letzte Stelle, gesehen oder nicht, die Zeit der letzten Änderung und das Gerät. Ein neuer Stand ersetzt den alten; eine Liste jedes einzelnen Anschauens gibt es nicht, und die Protokolle halten keine Filme fest.

**Als Eltern nachsehen:** in der App auf das Profil des Kindes wechseln; „Weiterschauen“ zeigt Angefangenes. Eine vollständige Liste gibt es nur über die Schnittstelle: mit einem Token `read,control` das Profil wechseln (`PATCH /api/v2/me`), dann `GET /api/v2/progress`, Neuestes zuerst.

**Löschen:** einen Titel mit `DELETE /api/v2/progress/<title_id>` ([[mark-watched]]); alles einer Person, indem du das Profil löschst ([[change-profile]]). Einen Knopf „Verlauf löschen“ gibt es nicht. Sicherungen enthalten den alten Stand, bis sie ersetzt werden.

**Im Büro oder Verein:** Profile und Gerätenamen lassen sich Personen zuordnen, sag es ihnen also oder nimm ein gemeinsames Profil. Das ist ein allgemeiner Rat, keine Rechtsberatung; Filme dort zu zeigen braucht außerdem eine Lizenz ([[commercial-use]]).

## permissions | Rechte für Tokens
? Welche Rechte gibt es für Tokens und welche soll ich vergeben? | Token-Rechte | read, control, maintain, manage
- `read`: Mediathek, Fortschritt, Aufträge ansehen
- `control`: Filme auf deinen Geräten starten und steuern
- `play`: Filme abrufen; Fortschritt, Merkliste und Tonversatz ändern
- `maintain`: Zuordnungen korrigieren, Aufträge, Einlesen, Profile
- `manage`: Einstellungen, Ordner, Updates, Diagnose, Tokens
- `convert`: nur für den Umwandler; `measure`: nur Messwerte

Keins enthält ein anderes. **Empfehlung:** nur fragen: `read`. Fragen und steuern: `read,control`. Ein Assistent, der sich um alles kümmert: `read,play,control,maintain,manage`.

`sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name assistent --permissions read,control`

Befristet: `--valid-until 2027-06-30T00:00:00Z` anhängen. Der Token wird einmal gezeigt; bewahre ihn wie ein Passwort auf.

## revoke-token | Einen Token zurückziehen
? Wie ziehe ich einen Token zurück? | Token löschen | Token ist bekannt geworden
Am Server-Rechner:

1. `sudo -u cinevia cinevia-server token list --data /var/lib/cinevia` zeigt Nummer, Name und Rechte.
2. `sudo -u cinevia cinevia-server token revoke --data /var/lib/cinevia tok-3`

Er ist binnen 10 Sekunden ungültig. Dann den Eintrag im Assistenten entfernen, zum Beispiel `claude mcp remove cinevia`. Ist ein Token in einen Chat oder ins Internet geraten, mach das sofort und erstelle einen neuen.

## assistant-delete | Kann ein Assistent etwas löschen?
? Kann ein Assistent bei mir etwas löschen? | Gefahr | was kann schiefgehen | kann die KI Filme löschen
**Filme löschen, umbenennen oder verschieben kann er nicht;** so eine Funktion gibt es im Server nicht. Was er ändern kann, hängt von den Rechten ab: mit `play` Merkliste und Tonversatz; mit `maintain` Zuordnungen, Zusammenlegen doppelter Titel, Aufträge, Begleitdateien fehlender Filme wegräumen; mit `manage` Einstellungen und das Einspielen eines Updates.

Mit seinen Werkzeugen nicht möglich: Tokens erstellen, Kopplungen freigeben, einladen, den Internetzugriff öffnen, Profile, PIN und Schlüssel ändern. Ein Assistent, der auf deinem Rechner Befehle ausführen darf, könnte den Token aber auch direkt benutzen; gib deshalb nur die Rechte, die er braucht. Änderungen stehen in einem Protokoll am Server. Willst du sichergehen, gib nur `read`; dann kann er nur schauen. Mit einer Sicherung lassen sich selbst Zuordnungen zurückholen ([[backup]]).

**Ab Server 2.3.0** kann er einiges davon als Link vorbereiten (Kopplung freigeben, einladen, Internetzugriff, neues Profil); geschehen kann erst etwas, wenn du es im Browser bestätigst.

## report-vulnerability | Eine Sicherheitslücke melden
? Wie melde ich eine Sicherheitslücke? | Sicherheitskontakt
> {{repo}}/security
Bitte **nicht in einem öffentlichen Issue**. Entweder auf GitHub im Projekt unter „Security“, **Report a vulnerability**, oder per E-Mail an {{support}} mit dem Betreff „Cinevia security“. Hilfreich: Version, System, Schritte zum Wiederholen, Auswirkung. Den Eingang bestätigen wir innerhalb von 7 Tagen. Bitte nicht über `send_feedback`.

## own-certificate | Ist das selbst erzeugte Zertifikat sicher?
? Ist das selbst erzeugte Zertifikat sicher? | selbstsigniertes Zertifikat | eigenes Zertifikat | Let's Encrypt | Fingerabdruck | eigener Name wie filme.lan ohne Zertifikatswarnung | Zertifikat von Let's Encrypt
**Ja, fürs Heimnetz.** Die Verbindung ist genauso stark verschlüsselt wie mit einem gekauften Zertifikat. Es fehlt nur eine öffentliche Stelle, die den Namen bestätigt; die App löst das anders: Beim Koppeln merkt sie sich den Schlüssel deines Servers und lehnt später jeden anderen ab. Das Zertifikat gilt 825 Tage und erneuert sich mit demselben Schlüssel.

Der Browser warnt beim ersten Besuch, weil er dieses Verfahren nicht kennt. Sei vorsichtig, wenn die Warnung später wiederkommt, obwohl du nichts geändert hast.

**Ein eigenes Zertifikat** (etwa über eine eigene Domain): in `/etc/cinevia/configuration.json` `"certificate": "/pfad/chain.pem"` und `"key": "/pfad/key.pem"`, beide für `cinevia` lesbar, dann neu starten. Da sich der Schlüssel ändert, die Geräte neu koppeln. Bei Let's Encrypt den Schlüssel beim Erneuern behalten (certbot: `--reuse-key`), sonst musst du jedes Mal neu koppeln.

**Namen im selbst erstellten Zertifikat:** der Name des Rechners, `<Name>.local` und `localhost`. Die IP-Adresse und eigene Namen wie `filme.lan` stehen nicht darin, dort warnt der Browser also. Für einen eigenen Namen gib Cinevia ein eigenes Zertifikat dafür, zum Beispiel von einer privaten Stelle wie `mkcert`; die Geräte müssen dann neu gekoppelt werden. Ein erneuertes eigenes Zertifikat lädt der Server beim nächsten Neustart. Die App prüft den Schlüssel, nicht den Namen.

## encrypted-at-home | Können andere im WLAN sehen, was ich schaue?
? Können meine Mitbewohner im WLAN sehen, was ich schaue? | mitlesen, abhören, verschlüsselte Übertragung | ist die Wiedergabe zu Hause verschlüsselt | bekommt ein Filmstudio oder eine Behörde mit, was auf meinem Server liegt
**Im WLAN: nein.** App, Browser und Server sprechen über HTTPS, auch zu Hause und auch beim Film selbst. Wer im selben Netz ist, sieht nur, dass ein Gerät mit dem Server spricht, wann und wie viele Daten. Ausnahme: ein mit `--without-tls` gestarteter Server, das ist nur für Tests gedacht.

**Ohne Kopplung** kann ein Gerät den Server nur nach Name, Version und Zustand fragen, nie nach Titeln oder Dateien. Koppele also nur Geräte, denen du traust, und beende den Zugang anderer ([[revoke-device]]).

**Von außen:** Der Server schickt niemandem eine Liste deiner Filme. Um Beschreibungen zu finden, gehen Titel und Jahr einzelner Filme an Wikidata, mit deinem Schlüssel auch an TMDB; abschalten mit `"lookup": false` ([[outgoing-connections]]).

## who-can-watch | Wer in meinem Netz kann schauen?
? Kann jemand in meinem Gäste-WLAN meine Filme schauen? | Besuch im WLAN | Ist eine Anmeldung nötig? | Nachbarn
**Niemand ohne Kopplung.** Jedes Gerät muss mit einem sechsstelligen Code gekoppelt werden, den nur der Verwalter sieht. Im selben Netz zu sein genügt nicht.

Ohne Kopplung sieht jemand in deinem Netz nur Name und Version des Servers und dass er läuft; keine Titel, Dateien oder Geräte. Eine Kopplung anfragen kann er, aber ohne den Code wird nichts daraus.

Zwei Dinge beachten:
- Den ersten Zugang gleich nach der Installation anlegen: Bis dahin wird Verwalter, wer im Netz zuerst kommt.
- Ein gekoppeltes Gerät bleibt gekoppelt; nicht mehr erwünschte Zugänge beenden ([[revoke-device]]).

Ein Gäste-WLAN erreicht dein Heimnetz meist gar nicht erst.
