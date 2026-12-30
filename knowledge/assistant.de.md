## which-mcp | Welcher MCP-Server wofür
? Welchen MCP-Server brauche ich: Setup, Server oder App? | Unterschied der MCP-Server | cinevia-setup
1. **cinevia-help** (dieser hier, öffentlich): Fragen, Beratung, Fehlersuche, Rückmeldung. Kein Zugriff auf dein Zuhause.
2. **cinevia-setup** (läuft auf deinem Rechner): prüft den Zielrechner per SSH, installiert, findet den Server, koppelt. Für den Anfang: `{{setupCommand}}`
3. **Dein Server** (`https://<name>.local:8443/mcp`, mit Token): deine Filme, Zuordnungen, Aufträge, Diagnose, Updates, Filme starten. **Der für den Alltag.** [[connect-assistant]]
4. **Die App** (Mac oder Gerät, ab Werk aus): bedient die App selbst, Bildschirm für Bildschirm. Nur für Sonderfälle. [[app-mcp]]

Empfehlung: 1 und 2 vor der Installation, danach 3.

## connect-assistant | Einen Assistenten mit deinem Server verbinden
? Wie verbinde ich einen Assistenten mit meinem Server? | Claude Code | MCP-Token | mcp add | Bearer
> {{clientsGuide}}
1. **Token erstellen** am Server-Rechner (wird einmal gezeigt, nicht in einen Chat schreiben):
   `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name assistent --permissions read,play,control,maintain,manage`
2. **Zertifikat holen** auf deinen Rechner: [[certificate-refused]].
3. **Eintragen.** Claude Code: `claude mcp add --transport http --scope user cinevia https://<name>.local:8443/mcp --header "Authorization: Bearer mh1_..."`. Claude Desktop: [[claude-desktop]]. Andere: [[other-clients]].
4. **Testen:** „Wie ist der Stand meines Cinevia-Servers?“

Der Assistent muss auf einem Rechner in deinem Heimnetz laufen. Assistenten, die nur in der Cloud arbeiten, erreichen einen Server zu Hause nicht. Welche Rechte: [[permissions]].

## claude-desktop | Claude Desktop
? Wie verbinde ich Claude Desktop mit meinem Server? | claude_desktop_config.json | mcp-remote | eigener Connector
> {{clientsGuide}}
„Eigene Connectors“ kommen aus der Cloud und sehen einen Server zu Hause nicht. Deshalb die Brücke `mcp-remote` verwenden (braucht Node.js):

1. Token erstellen und Zertifikat holen ([[connect-assistant]], [[certificate-refused]]).
2. Claude Desktop: Einstellungen, Entwickler, „Konfiguration bearbeiten“, in `claude_desktop_config.json`:
```json
{"mcpServers": {"cinevia": {
  "command": "npx",
  "args": ["-y", "mcp-remote", "https://<name>.local:8443/mcp", "--header", "Authorization:${CINEVIA_AUTH}"],
  "env": {"CINEVIA_AUTH": "Bearer mh1_...", "NODE_EXTRA_CA_CERTS": "/Users/<du>/.cinevia/certificate.pem"}
}}}
```
3. Claude Desktop ganz beenden und neu starten. „cinevia“ erscheint bei den Werkzeugen.

Nach `Authorization:` steht absichtlich kein Leerzeichen. Diese öffentliche Hilfe kannst du dagegen direkt mit ihrer Adresse als Connector hinzufügen.

## chatgpt | ChatGPT
? Wie verbinde ich ChatGPT? | OpenAI | ChatGPT-App | Connector
**Mit deinem eigenen Server zu Hause: nicht direkt.** ChatGPT ruft MCP-Server aus den Rechenzentren von OpenAI auf und sieht einen Server zu Hause nicht. OpenAI bietet für private Server einen Tunnel an (Secure MCP Tunnel); er braucht einen API-Schlüssel und einen passenden Tarif, und wir haben ihn nicht mit Cinevia getestet. Öffne dafür nicht Port 8443.

Was geht:
- **Diese öffentliche Hilfe** lässt sich mit ihrer Adresse in ChatGPT hinzufügen, wenn dein Tarif eigene Connectors erlaubt.
- **Codex von OpenAI** läuft auf deinem Rechner und erreicht deinen Server: [[other-clients]].
- Claude Code oder Claude Desktop auf deinem Rechner: [[connect-assistant]].

## other-clients | Codex, Cursor, VS Code
? Wie verbinde ich Codex, Cursor oder VS Code? | mcp.json | config.toml | Copilot | andere MCP-Clients | lokales Modell mit Ollama | MCP-Server nach ein paar Minuten getrennt
> {{clientsGuide}}
Zuerst Token und Zertifikat ([[connect-assistant]]). Jedes Programm muss `NODE_EXTRA_CA_CERTS` kennen ([[certificate-refused]]).

**Codex,** `~/.codex/config.toml`, über die Brücke:
```toml
[mcp_servers.cinevia]
command = "npx"
args = ["-y", "mcp-remote", "https://<name>.local:8443/mcp", "--header", "Authorization:${CINEVIA_AUTH}"]
env = { CINEVIA_AUTH = "Bearer mh1_...", NODE_EXTRA_CA_CERTS = "/Users/<du>/.cinevia/certificate.pem" }
```
**Cursor,** `~/.cursor/mcp.json`: dieselben Werte unter `"mcpServers"` wie bei Claude Desktop ([[claude-desktop]]).

**VS Code (Copilot),** `~/.copilot/mcp-config.json`: dieselben Werte unter `"mcpServers"`; die ältere `.vscode/mcp.json` hat den Schlüssel `"servers"` und läuft aus. Cursor und VS Code haben wir nicht selbst getestet.

**Jeder andere:** Art „Streamable HTTP“, Adresse `https://<name>.local:8443/mcp`, Kopfzeile `Authorization: Bearer <token>`. Dateien mit Token nicht in ein Repository einchecken.

**Lokale Modelle (Ollama, LM Studio):** geht mit einem Client, der MCP über Streamable HTTP spricht oder lokale Programme startet; welches Modell dahintersteckt, ist Cinevia gleich. Dann verlässt keine Frage dein Zuhause. Ein bestimmtes haben wir nicht erprobt. **„Disconnected“ nach einigen Minuten:** Ungenutzte Verbindungen werden nach fünf Minuten geschlossen; das ist normal, ein guter Client verbindet sich von selbst neu. Sonst den Client neu starten; prüfe auch, ob der Server neu gestartet wurde oder der Computer schlief.

## certificate-refused | Der Assistent lehnt das Zertifikat ab
? Der Assistent lehnt das Zertifikat ab, was tun? | selbstsigniert | DEPTH_ZERO_SELF_SIGNED_CERT | NODE_EXTRA_CA_CERTS
Der Server hat sein Zertifikat selbst erzeugt; dem Programm muss man sagen, dass es ihm vertrauen darf.

1. Am Server: `sudo cat /var/lib/cinevia/tls/certificate.pem > ~/cinevia-certificate.pem` (das Zertifikat ist nicht geheim).
2. **Mac und Linux,** auf deinem Rechner: `mkdir -p ~/.cinevia && scp <benutzer>@<name>.local:cinevia-certificate.pem ~/.cinevia/certificate.pem`, dann `export NODE_EXTRA_CA_CERTS=~/.cinevia/certificate.pem` (dauerhaft: diese Zeile in `~/.zshrc` oder `~/.bashrc` schreiben) und den Assistenten aus diesem Terminal starten.
   **Windows** (Eingabeaufforderung, von uns nicht getestet): `mkdir %USERPROFILE%\.cinevia`, `scp <benutzer>@<name>.local:cinevia-certificate.pem %USERPROFILE%\.cinevia\certificate.pem`, `setx NODE_EXTRA_CA_CERTS "%USERPROFILE%\.cinevia\certificate.pem"`, dann ein neues Fenster öffnen.

- Die Adresse muss ein Name aus dem Zertifikat sein: der Rechnername, `<name>.local` oder `localhost`; die IP-Adresse steht nicht darin.
- Per Symbol gestartete Programme kennen die Zeile aus dem Terminal nicht: die Variable in ihrer Konfiguration („env“) eintragen.
- Die Prüfung nie ganz abschalten (`NODE_TLS_REJECT_UNAUTHORIZED=0`); dann könnte sich jemand in deinem Netz als der Server ausgeben und deinen Token bekommen.

## assistant-can | Was ein Assistent für dich tun kann
? Was kann der Assistent alles für mich tun? | Beispiele | MCP-Werkzeuge | Was kann ich fragen?
**Mit deinem Server verbunden** (je nach Rechten):
- **Mediathek:** „Welche Filme mit X habe ich in 4K?“, „Etwas Lustiges unter zwei Stunden“
- **Abspielen** (Server {{awayServer}}): „Starte Dune im Wohnzimmer“, „zehn Minuten vor“
- **Pflege:** falsche Zuordnungen, unbestätigte Titel, Doppelte, Merkliste
- **Betrieb:** Zustand, Diagnose mit Erklärung, gescheiterte Aufträge, DVDs umwandeln, Updates, Einstellungen
- **Fehlerbericht** ohne persönliche Angaben, den du prüfst

**Diese öffentliche Hilfe:** erklären, zur Hardware beraten, durch die Einrichtung führen, Probleme lösen, Rückmeldung weitergeben.

**Immer selbst machst du:** ersten Zugang, Ordner wählen, Kopplungen freigeben, einladen, Internetzugriff, Tokens, Profile und PIN, TMDB-Schlüssel. Der Assistent sagt dir, wo. Frag einfach in deinen eigenen Worten.

**Ab Server 2.3.0** kann er einen Teil davon vorbereiten (`prepare_action`): Ordner hinzufügen, Profil anlegen, Kopplung freigeben, Gerät umbenennen oder entfernen, einladen, Internetzugriff schalten. Du bekommst einen Link, siehst, was geschehen wird, und bestätigst im Browser. Ohne das geschieht nichts.

## app-mcp | Die App per MCP steuern
? Kann ich die App per MCP steuern? | App-API | Port 47811 | 47812
> {{repoApp}}
Ja, meist brauchst du es aber nicht: Filme starten und steuern geht einfacher über deinen Server ([[start-remote]]).

1. In der App Einstellungen, **API & MCP**, „Steuerung per API und MCP“ einschalten (ab Werk aus).
2. „Neuer Zugang“, „Token erzeugen“.
3. Adresse: auf demselben Mac `http://127.0.0.1:47811/mcp`; im Netz `https://<Geräteadresse>:47812/mcp` (am Mac zuerst „Im lokalen Netz“ einschalten); dort muss der Assistent außerdem dem Zertifikat des Geräts vertrauen ([[certificate-refused]]).

Rund 80 Werkzeuge: Seiten öffnen, suchen, abspielen, Spuren, Versatz, Einstellungen, Bildschirmfotos, Diagnose. Die App muss geöffnet sein. Diese Ports nie im Router weiterleiten.

## scripts-home-assistant | Wiedergabe per Skript oder Home Assistant steuern
? Kann ich das Apple TV per Skript pausieren, zum Beispiel wenn es klingelt? | Home Assistant | REST-API | Automatisierung | aktuelle Wiedergabe in Home Assistant anzeigen | welcher Film läuft gerade | REST-API mit Dokumentation
Ja, über die REST-Schnittstelle des Servers; die Cinevia-App muss auf dem Apple TV offen sein. Eine fertige Anbindung an Home Assistant gibt es nicht, aber dessen `rest_command` kann dieselben Aufrufe schicken. Einen Token mit `read,control` anlegen ([[connect-assistant]]).

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'
curl -k -H "$T" $S/devices            # zeigt die Geräte mit Kennung, zum Beispiel ger-3
curl -k -X POST -H "$T" -H 'Content-Type: application/json' -d '{"command":"pause"}' $S/devices/ger-3/commands
curl -k -X POST -H "$T" -H 'Content-Type: application/json' -d '{"title_id":"tit-12"}' $S/devices/ger-3/playback
```

Weitere Befehle: `next` (nach einer Pause weiter), `stop`, `relative` mit `seconds`, `jump` mit `position`, `volume`. Die Antwort 409 heißt, dass die App nicht offen ist. Das Beispiel ist aus der Schnittstellenbeschreibung gebaut und nicht mit Home Assistant erprobt: {{repo}}/blob/main/protocol/openapi.yaml

**Was läuft gerade?** `GET /api/v2/devices` mit einem Token, das `read` hat: je Gerät `connected` und `state` mit `status` (`playing`, `paused` …), `title_id`, `position`, `duration`. Den Namen liefert `GET /api/v2/titles/<title_id>`. In Home Assistant kann der RESTful-Sensor das abrufen, mit `verify_ssl: false` wegen des selbst erstellten Zertifikats. Laufend statt per Abfrage: `GET /api/v2/events`.

## this-help | Was diese öffentliche Hilfe kann
? Was kannst du hier für mich tun? | Was ist dieser MCP-Server im Verzeichnis? | Siehst du meinen Server, ist er online? | Welche Werkzeuge?
Das ist die öffentliche Hilfe von Cinevia als MCP-Server, ohne Konto und Schlüssel. Sie beantwortet Fragen, empfiehlt Hardware für deine Sammlung, führt Schritt für Schritt durch die Einrichtung, hilft bei Problemen und Fehlermeldungen, nennt die aktuellen Versionen und gibt Rückmeldungen an die Entwickler weiter, nachdem du den Text gelesen und freigegeben hast.

**Dein Zuhause sieht sie nicht:** weder deinen Server noch Filme, Fortschritt oder Geräte, auch nicht, ob dein Server läuft. Dafür:
- **Läuft mein Server?** Im Browser `https://<name>.local:8443/web/` öffnen, oder am Rechner `systemctl status cinevia-server`.
- **Einen Assistenten hineinsehen lassen:** ihn mit **deinem** Server verbinden. Dann kann er deine Filme durchsuchen, etwas für heute Abend vorschlagen, sehen, wo du aufgehört hast, Filme am Apple TV starten und anhalten, den Zustand des Servers prüfen und Zuordnungen korrigieren: [[connect-assistant]], [[assistant-can]].
