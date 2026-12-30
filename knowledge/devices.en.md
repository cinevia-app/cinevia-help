## pair | Pairing an Apple TV, iPhone, iPad or Mac
? How do I pair my Apple TV? | Where do I find the six-digit code? | connect the app to the server | pairing code
@ LibraryView.swift:1019,1178-1191, PairingHelp.swift:13-23
1. Open the app in the home network, choose **Connect Server …** and your server from the list. Not listed? See [[app-does-not-find-server]].
2. The app asks for a **six-digit code**. The server shows it in the browser: `https://<name>.local:8443/web/`, page **Pair**, in the browser where you created the first access. Another browser or a phone is not signed in; it needs `sudo cinevia-server web-link` on the server first (there is no password). Or, also without a screen, by SSH on the server machine: `sudo cinevia-server pairing`.
3. Type the code within 5 minutes, "Confirm". Your films appear.

Every device needs its own code, once. The code stays with you; do not type it into a chat. You can also approve the request on the page "Pair" without typing.

**Two devices at once** are no problem: each has its own code, and a new request replaces only the older one of the same device. After resetting an Apple TV the old access stays in the list beside the new one; revoke it ([[revoke-device]]).

## which-code | Who shows the code, who asks for it?
? The Apple TV shows a code, where do I enter it? | the television is asking for a code | which code is meant | code on the TV screen
@ LibraryView.swift:1099-1137, RemoteCard.swift:121,142,396, SettingsView.swift:609-610
- **The Apple TV (or the app) ASKS for a code:** it wants to pair with your server. The code is **on the server**: in the browser under `https://<name>.local:8443/web/`, page "Pair", or on the server machine with `sudo cinevia-server pairing`. If someone else set it up, ask that person or use the second way ([[pair]]).
- **The Apple TV SHOWS a code** ("… wants to be the remote control for this device."): type it **on the iPhone or iPad**, in Cinevia under Settings, "Use as a remote", in the field "Which code does the screen show?" ([[iphone-remote]]). You did not ask for it? Do nothing; it expires.
- **The app shows a PIN** and "… wants to control this device.": it belongs into the assistant or program that asks ([[app-mcp]]).
- **A code with 16 or 20 characters** is an invitation for watching away from home: in the app "Invitation" ([[invite]]).

## code-rejected | The code is not accepted
? The code is not accepted, what do I do? | wrong code | code expired | too many attempts | 429 | code invalid or expired, get a new one
@ PairingHelp.swift:26-46, SECURITY.md
- **Wrong:** each device has its own code. Compare with the one that belongs to this device's name on the page "Pair".
- **Expired:** a code is valid for 5 minutes and ends when the server restarts. In the app: **Request New Code**.
- **Too many attempts:** after 5 wrong tries the request is discarded, request a new code. After 10 wrong codes within 15 minutes, the server locks this address for 15 minutes; wait, or `sudo systemctl restart cinevia-server`.
- **No code to be seen:** `sudo cinevia-server pairing show --wait` on the server machine shows it as soon as the app asks.

## app-does-not-find-server | The app does not find the server
? The app does not find the server, what do I do? | How do I enter the address by hand? | server not in the list | local network permission | Bonjour | iPad can't find the server but the web page works on my laptop
@ LibraryView.swift:1174-1191, docs/operations.md
1. **Same network?** No guest Wi-Fi, no mobile data, VPN off.
2. **Permission** on iPhone and iPad: Settings, Privacy & Security, Local Network, switch on Cinevia. Mac: System Settings, same place.
3. **Does the server run?** Open `https://<name>.local:8443/web/` in a browser on the same device.
4. **Enter the address by hand:** in the app "Connect Server …", section "Address", for example `https://192.168.1.20:8443`, then "Connect". The number is shown on the server by `hostname -I`.
5. **Docker:** the app finds the server by itself only with `network_mode: host`.
6. **Firewall on the server:** `sudo ufw allow 8443/tcp && sudo ufw allow 5353/udp`.
7. Some routers separate Wi-Fi and cable ("client isolation"): switch that off.
8. **Only one device does not find it, others do?** Then the server is fine: restart that device and check that it is in the same network, not the guest Wi-Fi; if it still does not appear, enter the address by hand (step 4).

## revoke-device | Disconnecting a lost device
? How do I disconnect a lost device? | device stolen | unpair | revoke access | rename device | phone stolen, lock the device out of the server
@ Commands.swift:567-615, docs/server.md
On the server machine:

1. `sudo -u cinevia cinevia-server token list --data /var/lib/cinevia` shows all devices with number, for example `tok-3`.
2. `sudo -u cinevia cinevia-server token revoke --data /var/lib/cinevia tok-3`. After at most 10 seconds the device is out, also in the middle of a film.

Devices invited for outside can be ended in the browser: "Pair", "End access". The browser you are using: "Unpair". There is no list of all home devices with buttons in the browser yet. "Remove <name> …" in the app only makes that device forget the server; the access on the server remains until you revoke it.

That is all: there is no Cinevia password on the device that you would have to change.

**What the other person sees:** the app says that the server no longer allows this device to play; a running film stops. No message is sent. The guest's profile stays until you delete it ([[change-profile]]).

## device-limit | How many devices
? How many devices can I pair and use at the same time? | simultaneous streams | users
@ docs/server.md:779-783, Configuration.swift
There is no limit on paired devices and none by licence. Your hardware limits simultaneous films: on a Raspberry Pi 5 with a cable we measured three streams with 112 MB/s together; a 4K film needs about 10 MB/s, a Blu-ray 4. Calculated, that is enough for several 4K films; more than three at once we have not measured. The disk is usually the limit. Internally 32 connections per network address and 512 in total are allowed.

## iphone-remote | iPhone or iPad as a remote
? How do I use the iPhone as a remote? | remote control Apple TV with iPhone
@ RemoteCard.swift:117-400, CHANGELOG 1.0.1
**From app {{remoteApp}}**, on both devices, in the same network.

1. Open Cinevia on the Apple TV and on the iPhone.
2. iPhone: Settings, **Use as a remote**, choose the Apple TV, "Pair", "Show code".
3. Type the code from the TV on the iPhone, "Pair".

From then on a bar at the bottom opens the remote: pause, 10 seconds back, 30 forward, time line and "What was that?" (12 seconds back, briefly with subtitles). Audio track and subtitles you choose on the TV. On a film page, "Play on …" starts it on the TV. If the Apple TV does not appear: there under Settings, "API & MCP", "Allow remote control from iPhone and iPad" and "On the local network" must be on.

## invite | Inviting friends or family
? How do I invite friends or family? | share my library | give access to others | grandparents at their home watch our films | other households | invite with a QR code | invite someone from the Apple TV | approve a guest first
@ docs/remote-access.md, docs/operations.md:1693
**In your home:** the person installs the app and pairs like you ([[pair]]). Family Sharing covers the purchase for the family.

**Outside your home,** from server {{awayServer}} and app {{remoteApp}}: first set up access ([[away]]), then in the browser "Pair", **Invite a device away from home**. Send the link (7 days) only to that person: whoever has it gets in. On iPhone, iPad and Mac they open it and connect. **For an Apple TV:** open the invitation in Cinevia on an iPhone in the same Wi-Fi, "Set Up an Apple TV", scan the QR code on the TV; or open the link on any phone or computer and type the 20-character code shown there, valid as long as the link. A second, 16-character code for reading out on the phone is valid for 10 minutes. One invitation is for exactly one device, for watching only. "End access" stops it at once. The guest gets a profile of their own by default, so your progress stays separate, and then sees **everything** (unless your default profile has an age limit). Only children's films: when inviting, choose a profile with an age rating instead of "New profile for this person"; the server enforces it, and a guest cannot change profile. Releasing single films or folders is not possible.

Whom you may let watch your films depends on the law of your country; within the family is generally the simplest case.

**More control:** with "New devices wait for my approval" in the browser, a new device can watch only after you approve it there; there is no message to you. **Inviting from the Apple TV:** tick "May invite" once under "My devices" in the browser; then Settings, "Invite Someone" shows a QR code, valid for one day.

## device-rights | What a paired device may do
? Can my kids delete or change something from the remote? | delete films by accident | what can family members change
@ Access.swift:72,301; permissions.md:44-93
**Films cannot be deleted** through Cinevia at all, neither in the app nor in the browser nor by an assistant.

A paired device may watch, change its own progress, watchlist and sound offset, switch profile (with PIN, if one is set) and control other devices, for example stop the film in the living room. It may **not** correct matches, choose folders, change server settings, start scans or pair others.

**Exception:** if a device was paired while nobody was administrator yet, it is administrator itself. Then keep that one away from the children, or give them another device.

If a film is missing nevertheless, its file or disk is gone: [[missing-film]], [[all-films-gone]]. To limit what children see: [[parental-control]].
