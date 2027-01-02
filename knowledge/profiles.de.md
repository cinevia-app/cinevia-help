## profiles | Profile für die Familie
? Kann jeder in der Familie sein eigenes Profil haben? | Benutzerkonten | mehrere Benutzer | getrennter Fortschritt
**Ja.** Jedes Profil hat eigenen Fortschritt, eigenes „Weiterschauen“ und eine eigene Merkliste, auf Wunsch eine Altersfreigabe und eine PIN. Bei mehr als einem Profil fragt die App beim Start „Wer schaut?“; wechseln: Einstellungen, **Profil wechseln …**.

**Für ein Kind,** ab Server {{kidsServer}} und App {{kidsApp}}: Einstellungen, **Kinder** ([[child-profile]]). Zum **Anlegen** für Erwachsene gibt es in App und Browser noch keinen Knopf; es geht über die Schnittstelle des Servers, ebenfalls dort beschrieben. Ab Server 2.3.0 kann ein Assistent an deinem Server es vorbereiten (`prepare_action`), und du bestätigst im Browser.

## parental-control | Kindersicherung nach Altersfreigabe
? Gibt es eine Kindersicherung nach Altersfreigabe? | FSK | Filme für Kinder sperren | nur bestimmte Filme freigeben | PIN | verhindern dass das Kind Horrorfilme sieht | nur bestimmte Filme für die Kinder | Fernsehzeiten, nichts nach 19 Uhr | Bildschirmzeit
**Ja.** Stufen: FSK 0, 6, 12, 16, 18.

- **Kinderbereich, ab Server {{kidsServer}} und App {{kidsApp}}, der beste Weg:** Jedes Kind bekommt seine eigene Ansicht mit Filmen für sein Alter, oder nur, was du freigibst. Heraus geht es nur mit deiner Eltern-PIN. Einrichten in der App: [[child-profile]].
- **Je Gerät, am schnellsten:** in der App auf dem Gerät des Kindes Einstellungen, **Altersfreigabe**, „Einrichten …“, bei „Höchste Freigabe“ die höchste Stufe einstellen, die das Kind sehen darf (zum Beispiel 6), dazu eine PIN mit 4 bis 8 Ziffern.
- **Je Profil:** Die Grenze gilt überall, wo das Kind sein Profil wählt ([[child-profile]]).

Filme über der Grenze werden nicht gezeigt; direkt geöffnet sind sie gesperrt. Bei der Gerätegrenze öffnet „Mit PIN freigeben“ einen Film bis zum Neustart der App. Ist beides gesetzt, gilt die strengere. Nach 5 falschen PINs wartet das Gerät 60 Sekunden, dann immer länger; ein Profil ist 15 Minuten gesperrt.

Die Freigabe ist nur die deutsche FSK aus Wikidata; **amerikanische und andere Angaben (PG, R) werden nicht umgerechnet**, und von Hand lässt sie sich nicht setzen. Im Kinderbereich kannst du stattdessen einzelne Filme und Serien freigeben oder ausblenden. Filme ohne FSK-Angabe sind ausgeblendet, außer du erlaubst sie: im Kinderbereich einzeln („Titel ohne Altersangabe“), am Gerät mit „Titel ohne Freigabe zeigen“, für ein Profil mit `show_without_fsk`. Sieh einmal nach, was angezeigt wird, bevor du dich darauf verlässt. Weboberfläche und andere Apps sperrt die Geräteeinstellung nicht.

**Nur bestimmte Filme:** im Kinderbereich beim Kind „Sichtbar“ auf „Nur was ich freigebe“ stellen, dann auf der Seite jedes Films oder jeder Serie **Für Kinder** wählen. Ältere Fassungen können das nicht. **Nicht möglich:** nach Genre sperren (alle Horrorfilme).

**Feste Fernsehzeiten und eine Menge am Tag** (nichts nach 19 Uhr, zwei Folgen am Tag): im Kinderbereich, ab Server {{timesServer}} und App {{timesApp}} ([[time-rules]]).

## time-rules | Zeitregeln für Kinder
? Kann ich begrenzen, wie lange mein Kind schaut? | Bildschirmzeit | Fernsehzeiten, nichts nach 19 Uhr | nur zwei Folgen am Tag | Schlafenszeit | heute mehr Zeit | Filmabend
**Ja, ab Server {{timesServer}} und App {{timesApp}},** je Kind und ab Werk aus: in der App Einstellungen, **Kinder**, das Kind wählen, **Zeitregeln**.

- **Am Tag:** Filme und Folgen oder Minuten. **Ab, Bis:** die Uhrzeiten, in denen Schauen geht. Beides getrennt für Schultage und Wochenende.
- **Nie mitten in der Szene:** Eine Folge läuft zu Ende, ein Film bis zum Kapitelende, höchstens 15 Minuten länger. Am nächsten Tag geht der Film dort weiter.
- **Ausnahme für heute:** auf dem Gerät des Kindes Einstellungen, **Für Eltern**, Eltern-PIN: 30 Minuten mehr, 1 Folge mehr, heute ohne Limit oder zusammen schauen, ohne dass es zählt.

Gezählt wird über alle Geräte des Kindes, aber nur in Cinevia; andere Apps sind nicht begrenzt. Auf iPhone, iPad und Mac kann das Apples Bildschirmzeit. Cinevia führt dafür keine Liste, was das Kind geschaut hat, nur was heute verbraucht ist.

**Dein eigenes Profil auf demselben Gerät:** Mit **PIN bei jedem Start** (Einstellungen, Kinder) öffnet es nur mit der Eltern-PIN.

Ältere Fassungen haben keine Zeitregeln. Zuerst das Kind einrichten: [[child-profile]].

## child-profile | Ein Kinderprofil anlegen
? Wie lege ich ein Kinderprofil an? | Profil hinzufügen | Kinderbereich einrichten | Kind soll sein Profil nicht verlassen | einen Film für mein Kind freigeben
**Ab Server {{kidsServer}} und App {{kidsApp}}:** in der App Einstellungen, **Kinder**. Name und Alter eingeben, eine Eltern-PIN mit 4 bis 8 Ziffern wählen und „Auf diesem Gerät als … starten“. Das Kind sieht dann nur die Mediathek mit Titeln für sein Alter, keine Einstellungen. Zurück für dich: Reiter Einstellungen, **Für Eltern**, PIN. Auch die Weboberfläche hält sich daran.

- **Einzelne Filme oder Serien** freigeben oder ausblenden: **Für Kinder** auf ihrer Seite. Titel ohne Altersangabe sind ausgeblendet, bis du sie durchgehst: Einstellungen, Kinder, **Titel ohne Altersangabe**.
- **Neue Geräte** starten als das jüngste Kind, bis jemand mit der PIN ein anderes Profil wählt.
- **Ausschalten:** Einstellungen, Kinder, **Kinderbereich ausschalten**; Kinder und Freigaben bleiben erhalten.

**Ältere Fassungen:** die Altersfreigabe direkt auf dem Gerät des Kindes setzen ([[parental-control]]).

**Ein einfaches Profil,** auch für Erwachsene, über die Schnittstelle des Servers, am Server-Rechner:

1. `T=$(sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name profile --permissions read,maintain | grep -o 'mh1_[A-Za-z0-9_-]*')`
2. `curl -k https://localhost:8443/api/v2/profiles -H "Authorization: Bearer $T" -H "Content-Type: application/json" -d '{"name":"Kinder","color":"#33AA55","symbol":"star","fsk":6}'`

In der App erscheint das Profil dann unter „Wer schaut?“. Das Kinderprofil braucht keine PIN. Gib **jedem anderen** Profil eine (`PATCH /api/v2/profiles/<id>` mit `{"pin":"…"}`, 4 bis 8 Ziffern) und stell das Gerät nach dem Schauen wieder auf das Kinderprofil: Das aktive Profil bleibt ohne PIN offen. Sicherer auf einem gemeinsamen Gerät: die Altersfreigabe des Geräts. Danach den Token zurückziehen: `token list`, `token revoke`.

**Ab Server 2.3.0:** Ein Assistent an deinem Server bereitet das Profil mit Name und Altersfreigabe vor (`prepare_action`) und gibt dir einen Link; du bestätigst im Browser. Die PIN setzt du weiterhin selbst.

## change-profile | Profil ändern oder löschen, „Wer schaut?“
? Der Apple TV fragt jedes Mal, wer schaut, kann ich das abstellen? | Profil löschen | Profil umbenennen | Altersgrenze eines vorhandenen Profils ändern
**„Wer schaut?“** erscheint bei jedem Start, sobald es mehr als ein Profil gibt. Abschalten lässt es sich nicht; die Zurück-Taste schließt es und behält das letzte Profil. Wohnst du allein, lösch das überzählige Profil, dann ist die Frage weg.

Ein Kind änderst oder löschst du in der App: Einstellungen, **Kinder** (ab App {{kidsApp}}). Sonst können App und Browser Profile nur wechseln. **Ändern und Löschen** geht über die Schnittstelle, mit einem Token, das `maintain` hat ([[permissions]]); `GET $S/profiles` nennt die Nummern:

```sh
S=https://<Name>.local:8443/api/v2; T='Authorization: Bearer <Token>'; J='Content-Type: application/json'
curl -sk -X PATCH -H "$T" -H "$J" -d '{"name":"Mia"}' $S/profiles/pro-2    # umbenennen
curl -sk -X PATCH -H "$T" -H "$J" -d '{"fsk":12}' $S/profiles/pro-2        # Altersgrenze: 0, 6, 12, 16, 18 oder null
curl -sk -X DELETE -H "$T" $S/profiles/pro-2                               # löschen, samt Fortschritt und Merkliste
```

Das Standardprofil lässt sich nicht löschen; mach vorher ein anderes zum Standard (`{"standard":true}`).

**Poster von Erwachsenenfilmen auf dem Startbildschirm des Apple TV:** Die Reihe dort zeigt das zuletzt in der App benutzte Profil. Öffne Cinevia einmal mit dem Profil des Kindes.

## forgotten-pin | PIN vergessen
? Ich habe die PIN vergessen, was tun? | PIN zurücksetzen | Kindersicherung PIN
**Eltern-PIN des Kinderbereichs:** am Server-Rechner `sudo cinevia-server kids pin <neue PIN>`, oder in der Weboberfläche unter „Koppeln“ mit einem Verwalter-Zugang.

**PIN eines Profils:** Sie lässt sich am Server ersetzen. Mit einem Token wie in [[child-profile]] die Nummer des Profils finden: `curl -k https://localhost:8443/api/v2/profiles -H "Authorization: Bearer $T"`, dann die PIN entfernen: `curl -k -X PATCH https://localhost:8443/api/v2/profiles/pro-2 -H "Authorization: Bearer $T" -H "Content-Type: application/json" -d '{"pin":null}'`.

**PIN der Altersfreigabe auf einem Gerät:** Die App kennt kein Zurücksetzen; jede Änderung braucht die alte PIN. Nach 5 falschen Versuchen gibt es eine wachsende Pause. Die PIN liegt im Schlüsselbund des Geräts, Löschen und Neuinstallieren der App entfernt sie also nicht verlässlich. Fällt sie dir nicht mehr ein, schreib an {{support}} oder `send_feedback`.
