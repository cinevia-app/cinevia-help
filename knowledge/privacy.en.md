## data-collected | Which data Cinevia collects
? Which data does Cinevia collect? | privacy | telemetry | tracking | GDPR
@ website privacy page, SECURITY.md:101-103, src/feedback.ts, src/http.ts
> {{website}}/en/privacy/
**App and server: none.** No account, no analytics, no ads, no telemetry. Films, titles, progress and watchlist stay on your server. Apple tells us purchase numbers, and anonymous crash reports only if you have allowed them on the device.

**This public help** keeps no conversations and no log of questions; for protection against abuse, the shortened network address is kept in memory only, for one day at most. Only what you expressly send with `send_feedback` is stored: the text you saw before, plus receipt number, day and language. Your assistant itself is a service of its provider; its rules apply there.

Which services the server talks to: [[outgoing-connections]].

## outgoing-connections | Which internet services the server talks to
? Which internet services does the server talk to? | outgoing connections | phone home | block internet | Does the server fetch data from the internet, from where, and can I switch it off?
@ Help.swift privacy, docs/operations.md, docs/remote-access.md
- **Wikidata and Wikimedia** (`query.wikidata.org`, `commons.wikimedia.org`, `upload.wikimedia.org`): title and year of films to look up. Off: `"lookup": false`.
- **TMDB** (`api.themoviedb.org`, `image.tmdb.org`): only with your own key. Off together with `lookup`, or remove the key.
- **GitHub** (`github.com` and its download servers): asks for updates once a day. Off: `"updateChannel": ""`.
- **Reachability test** (`reach.juergenkoller.software`, run by us): only when you press "Test access"; learns your address, port and the server's public key, keeps nothing. Off: `"awayCheck": ""`.

The settings belong in `/etc/cinevia/configuration.json`, then restart. Nothing else. Watching works even if the server has no internet at all.

So titles and years of your films do go to Wikidata (and TMDB with your key) as long as `lookup` is on, which is the default. Docker: the file goes into the volume as described in [[settings]]. The app itself talks only to your server.

## assistant-sees | What an assistant sees of your collection
? What does my AI assistant see of my collection? | AI privacy | data sent to Claude or ChatGPT
@ docs/mcp-getting-started.md, protocol/mcp.md:75-106
**Without a token: nothing.** This public help knows nothing about your server either.

With a token for your server the assistant sees what the permissions allow: with `read` titles, file names with their subfolder, technical data, progress and watchlist; with `maintain` or `manage` also the full path of your film folders; with `manage` settings and diagnosis. It never sees keys, PINs, tokens or, by default, pairing codes, and no pictures or sound of films.

What it reads becomes part of your conversation and goes to the provider of the assistant, for example Anthropic or OpenAI, under its privacy rules. If you do not want that, use no assistant or one that runs on your own computer. Change your mind at any time: [[revoke-token]].

## watch-history | Who watched what, and deleting it
? Does the server store who watched what and when? | delete watch history | see what my daughter has watched lately | GDPR at work, break room
@ Catalog+Profile.swift:80-92,268-290, openapi.yaml:1214-1262,4802-4845
**Stored on your server, nowhere else:** for each profile and title the last position, watched or not, the time of the last change and the device. A newer state replaces the older one; there is no list of every single viewing, and the logs do not record films.

**Looking it up as a parent:** in the app switch to the child's profile; "Continue Watching" shows what was started and not finished. A complete list exists only through the interface: with a token `read,control` switch the profile (`PATCH /api/v2/me`), then `GET /api/v2/progress`, newest first.

**Deleting:** one title with `DELETE /api/v2/progress/<title_id>` ([[mark-watched]]); everything of a person by deleting the profile ([[change-profile]]). There is no button "delete history". Backups contain the old state until they are replaced.

**At work or in a club:** profiles and device names can be linked to people, so tell them or use one common profile. That is general advice, not legal advice; showing films there also needs a licence ([[commercial-use]]).

## permissions | Permissions for tokens
? Which permissions are there for tokens and which should I give? | token rights | read, control, maintain, manage
@ protocol/permissions.md, docs/mcp-getting-started.md
- `read`: look at the library, progress, jobs
- `control`: start and control films on your devices
- `play`: fetch films; change progress, watchlist and sound offset
- `maintain`: correct matches, start jobs, scans, profiles
- `manage`: settings, folders, updates, diagnosis, tokens
- `convert`: only for the converter; `measure`: only metrics

None includes another. **Recommendations:** only ask: `read`. Ask and control: `read,control`. An assistant that looks after everything: `read,play,control,maintain,manage`.

`sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name assistant --permissions read,control`

Limited in time: add `--valid-until 2027-06-30T00:00:00Z`. The token is shown once; keep it like a password.

## revoke-token | Withdrawing a token
? How do I withdraw a token? | revoke token | delete token | token leaked
@ Commands.swift:567-615
On the server machine:

1. `sudo -u cinevia cinevia-server token list --data /var/lib/cinevia` shows number, name and permissions.
2. `sudo -u cinevia cinevia-server token revoke --data /var/lib/cinevia tok-3`

It is invalid within 10 seconds. Then remove the entry in the assistant, for example `claude mcp remove cinevia`. If a token got into a chat or onto the internet, do this at once and create a new one.

## assistant-delete | Can an assistant delete something?
? Can an assistant delete something? | danger | what can go wrong | can AI delete my films
@ protocol/mcp.md:75-106, docs/server.md
**It cannot delete, rename or move films;** there is no such function in the server. What it can change depends on the permissions: with `play` watchlist and sound offset; with `maintain` matches, duplicates merged into one title, jobs, clearing away companion files of missing films; with `manage` settings and installing an update.

Its tools cannot: create tokens, approve pairings, invite, open internet access, change profiles, PIN and keys. An assistant that may run commands on your computer could use the token directly, though; so give only the permissions it needs. Changes are recorded in a log on the server. If you want to be sure, give only `read`; then it can only look. A backup makes even matches recoverable ([[backup]]).

**From server 2.3.0** it can prepare some of these (approve a pairing, invite, internet access, a new profile) as a link; nothing happens until you confirm it in the browser.

## report-vulnerability | Reporting a security problem
? How do I report a security vulnerability? | security contact | responsible disclosure
@ SECURITY.md:8-13
> {{repo}}/security
Please **not in a public issue**. Either on GitHub in the project under "Security", **Report a vulnerability**, or by e-mail to {{support}} with the subject "Cinevia security". Helpful: version, system, steps to repeat, effect. We confirm receipt within 7 days. Please not through `send_feedback`.

## own-certificate | Is the self-made certificate safe?
? Is the self-generated certificate safe? | self-signed certificate | own certificate | Let's Encrypt | fingerprint | own name such as filme.lan without a certificate warning | Let's Encrypt certificate
@ SECURITY.md:19-29, docs/operations.md:609-612
**Yes, for the home network.** The connection is encrypted just as strongly as with a bought certificate. What is missing is a public authority that confirms the name; the app does that differently: when pairing it remembers the key of your server and refuses any other later. The certificate is valid for 825 days and renews itself with the same key.

The browser warns on the first visit because it does not know this method. Be careful if the warning comes back later although you changed nothing.

**Your own certificate** (for example through a domain of yours): in `/etc/cinevia/configuration.json` `"certificate": "/path/chain.pem"` and `"key": "/path/key.pem"`, both readable for `cinevia`, then restart. As the key changes, pair the devices again. With Let's Encrypt keep the key at renewal (certbot: `--reuse-key`), otherwise you must pair again every time.

**Names in the self-made certificate:** the machine's name, `<name>.local` and `localhost`. The IP address and names of your own such as `filme.lan` are not in it, so the browser warns there. For your own name give Cinevia your own certificate for it, for example from a private authority such as `mkcert`; devices must then be paired again. A renewed certificate of your own is loaded at the next restart of the server. The app checks the key, not the name.

## encrypted-at-home | Can others on the Wi-Fi see what I watch?
? Can my flatmates see what I am watching on the Wi-Fi? | sniff, eavesdrop, encrypted streaming | is playback encrypted at home | film studio or authority finds out what is on my server
@ Configuration.swift:29, SECURITY.md:28,125, LibraryView.swift:1248-1261
**On the Wi-Fi: no.** App, browser and server talk over HTTPS, also at home and also for the film itself. Someone in the same network sees only that a device talks to the server, when and how much data. Exception: a server started with `--without-tls`, which is meant for tests only.

**Without being paired** a device can ask the server only for its name, version and state, never for titles or files. So pair only devices you trust, and end the access of others ([[revoke-device]]).

**From outside:** the server sends no list of your films to anyone. To find descriptions, title and year of single films go to Wikidata, and to TMDB with your key; switch it off with `"lookup": false` ([[outgoing-connections]]).

## who-can-watch | Who in my network can watch?
? Can somebody in my guest Wi-Fi watch my films? | visitors in my network | is a login needed | neighbours
@ SECURITY.md:30-38,125-127,156-159; permissions.md:16-17
**Nobody without pairing.** Every device has to be paired with a six-digit code that only the administrator sees. Being in the same network is not enough.

Without pairing, somebody in your network can see only the server's name, its version and that it runs; no titles, files or devices. They can ask for pairing, but without the code nothing comes of it.

Two things to take care of:
- Create the first access right after installing: until then, whoever in the network is first becomes administrator.
- A device once paired stays paired; end access that is no longer wanted ([[revoke-device]]).

A guest Wi-Fi usually cannot reach your home network at all.
