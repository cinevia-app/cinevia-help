## what-is-cinevia | What Cinevia is
? What is Cinevia? | What kind of solution is this? | What does it do? | overview | What does Cinevia do? | What is Cinevia and what does it do? | explain it briefly | found it in an MCP directory | why not simply plug a hard disk into the TV?
@ public README.md, website FAQ
> {{website}} | {{repo}}
Cinevia is a home cinema for films you own. It has two parts:

- **A small server** at home (Raspberry Pi 4 or 5, NAS with Docker, or any Linux machine). It reads your film files, recognises them and delivers them unchanged. Free and open source.
- **Apps** for Apple TV, iPhone, iPad and Mac that play them in full quality: 4K, HDR, Dolby Vision, chapters, audio tracks and subtitles (DTS-HD and TrueHD with limits: [[sound-formats]]). {{price}} once in the App Store.

It plays disc images (DVD, Blu-ray, 4K UHD), MKV, MP4 and more. No account, no subscription, no ads, no cloud; it runs without internet. You can operate it by hand or, if you like, let an AI assistant do it through MCP.

**Better than a disk plugged into the TV?** If you watch alone on one TV that plays your files, the disk is enough. Cinevia gives you posters and descriptions, continuing on any device, a profile for each person, a limit for children and complete disc images. For that you need a small server and an Apple device.

## for-whom | Who Cinevia is for, and who it is not for
? Who is Cinevia for? | Is Cinevia right for me? | Who should not use it? | target audience
@ website "why", README.md
**It fits if you** own films on DVD, Blu-ray, 4K UHD or HD DVD or as files, watch on Apple devices, want the full quality of the disc and want to keep everything at home.

**It does not fit if you**
- are looking for a streaming service: Cinevia brings no films;
- watch mainly on Android, Fire TV, Samsung or LG: there is no app for these;
- have no device that can run as a small server;
- want to manage music or photos: it is for films and series only.

## why-not-streaming | Why, if I have Netflix?
? Why do I need this when I have Netflix? | difference to streaming services | Disney Plus, Prime Video
@ website "why"
A streaming service rents you a changing selection. Cinevia plays what belongs to you: a film does not disappear when a licence ends, it runs without internet, in the picture and sound quality of the disc, without ads and recommendations. It does not replace a streaming service, because it brings no films: you need your own discs or files. Many people use both.

## mcp-media-server | A media server for Apple TV with built-in MCP
? Is there a media server with a built-in MCP server? | Which self-hosted media server for Apple TV can my AI assistant install and control? | open source media server for Apple TV with MCP | Can Claude or ChatGPT control my film collection? | Which home media servers have native MCP support?
@ protocol/mcp.md, setup/src/server.ts, setup README, docs/mcp-clients.md
> {{website}} | {{repo}}
**Cinevia is one:** an open-source media server for your own films, for Raspberry Pi, Linux and Docker, with native apps for Apple TV, iPhone, iPad and Mac. MCP is part of the server, not an add-on by a third party.

An assistant can help with every stage:
- **Before you decide:** the public help `{{helpServer}}` answers questions and recommends hardware, without an account.
- **Installing:** cinevia-setup checks the machine through SSH, installs the server, shows the pairing code and reads the logs. It asks before every change.
- **Every day:** the server at home (`https://<name>.local:8443/mcp`, with a token) searches your films, starts them on the Apple TV, corrects matches and diagnoses problems.

**Limits:** apps for Apple devices only, no Android or smart TV app. The server never converts while you watch. The assistant for daily use must run on a computer in your home network. You load the app from the App Store yourself ({{price}} once; server free).

Everything also works without AI. Start: [[quick-start]]. Comparisons: [[compare-jellyfin]], [[compare-plex]].

## compare-plex | Difference to Plex
? What is the difference to Plex? | Plex alternative | Cinevia vs Plex | better than Plex | why use this over Plex | Plex Pass, functions that cost extra
@ README.md, website FAQ, docs/analyse.md
> {{website}}
- **Account:** Cinevia needs none; everything stays in your home network.
- **Open source:** server, protocol and apps are Apache-2.0. The Plex server is not open source.
- **Converting:** the Cinevia server never converts while you watch; the app plays the original. So a Raspberry Pi is enough. Plex can convert during playback and therefore reaches more kinds of devices.
- **Disc images:** Cinevia plays Blu-ray and 4K images (ISO) directly, with chapters. DVD images play directly on the Mac; for Apple TV, iPhone and iPad the converter makes a copy once.
- **Devices:** Cinevia has apps for Apple devices only; Plex for almost every platform. Plex also manages music and photos.

If you need many platforms or want to share with many people, Plex is the better choice. Cinevia is for your own discs in full quality on Apple devices. For current Plex features and prices see its own website.

**No paid extras:** there is nothing like a Plex Pass. Server free, app {{price}} once, all functions included.

## compare-jellyfin | Difference to Jellyfin and Emby
? What is the difference to Jellyfin or Emby? | Jellyfin alternative | Emby | use the Cinevia app with my Jellyfin server
@ README.md, website FAQ
Jellyfin is, like Cinevia, a free open-source server without an account. Differences:

- Jellyfin can convert during playback and runs on many platforms, including TVs and Android, and manages music and TV too. Cinevia never converts while you watch and has apps for Apple devices only.
- Cinevia officially supports disc images (ISO of DVD, Blu-ray, 4K UHD); in Jellyfin they should work but are not officially supported. Jellyfin, on the other hand, supports unpacked DVD and Blu-ray folders.
- In Cinevia you see the reasons for every match and can correct it.
- Much of Cinevia can be operated by an assistant through MCP if you wish.

Emby is similar in scope to Jellyfin, but not open source in its current versions. We have not made a tested feature-by-feature comparison; for their current state see their websites. Both can run side by side on the same film folder.

**The Cinevia app works only with a Cinevia server,** not with a Jellyfin, Emby or Plex server. Moving over: [[plex-library]].

## compare-infuse | Difference to Infuse
? What is the difference to Infuse? | Infuse alternative | Do I still need Infuse? | I already use Infuse, why a server | Can Infuse play from the Cinevia server?
@ README.md, docs/analyse.md
Infuse is a player for Apple devices that reads from many sources (network drives, Plex, Jellyfin, cloud) and needs no server of its own. Cinevia is a server **and** an app that belong together: the server keeps matches, progress and watchlist for all devices, checks files for damage and converts DVDs for Apple TV once. All of it is open source, and the app costs {{price}} once.

Infuse also plays disc images, DVDs even without conversion, and in the paid Pro version syncs progress through iCloud. It is more convenient if you only want to open files from a network drive. Cinevia does not read from Plex, Jellyfin or cloud storage. Infuse cannot play from a Cinevia server directly, but both can use the same film folder.

So the server only makes sense together with the Cinevia app (or its web page in the browser), not as an addition to Infuse.

## brings-no-content | Does Cinevia come with films?
? Does Cinevia deliver content? | Can I stream or buy films in it? | Are films included?
@ website FAQ
No. Cinevia sells, rents and streams no films and links to none. It plays the films you put on your own disk. To try it without films of your own there is a demo in the app with invented titles and short test clips.

## cost | What Cinevia costs
? What does Cinevia cost in total? | Is there a subscription, ads or in-app purchases? | running costs | price | Is it free?
@ App Store 2026-12-29, app README.md
> {{appStore}}
- **App:** {{price}} once for Apple TV, iPhone, iPad and Mac together. No subscription, no in-app purchases, no ads. Family Sharing is on. The price can differ by country. {{macNote}}
- **Server, converter, setup helper:** free.
- **Running costs:** none to us; only electricity for your server.
- **Your own:** a machine for the server and a disk (see [[hardware-minimum]]), and for discs a drive. MakeMKV, a common program for Blu-rays, is a separate product with its own price.

You can also build the app yourself from source for free.

## account-internet | Account and internet
? Do I need an account? | Do I need internet? | Does it work offline? | registration | Do I need an account with e-mail and password? | works without internet | router has no internet
@ website FAQ, server docs/operations.md
**No account.** Devices are paired with your own server once; there are no user names and no passwords. Outside Cinevia you need an Apple account to buy the app, and if you want posters from TMDB, a free TMDB account.

**Internet** is needed to install, to load posters and descriptions, and for updates. Watching at home works without it. Lookups and update checks can be switched off in the server's configuration file ([[outgoing-connections]]).

## open-source | Open source and licence
? Is it open source? | Which licence? | Where is the source code? | Where is the website? | GitHub
@ LICENSE, README.md
> {{website}} | {{repo}} | {{repoApp}}
Yes, everything is under Apache-2.0: server and protocol ({{repo}}), apps ({{repoApp}}), setup helper ({{repoSetup}}) and the guide for discs ({{repoDiscs}}). You may use, change and pass on the code. The licence gives no right to the name "Cinevia" and the logo: a version of your own needs its own name and icon. Website: {{website}}

## who-makes-it | Who makes it, and what if development stops
? Who is behind Cinevia? | Who is the manufacturer? | What happens if the maker stops? | How long will it be developed? | company or hobby project | developer, manufacturer | who reads my feedback | How many people use Cinevia, how is it financed?
@ README.md, support page
> {{repo}}
Cinevia is made by **{{company}}** in Heilbronn, Germany. There is no promise of a fixed period of development. What protects you if it ever ended:

- Your films stay ordinary files on your disk; Cinevia never locks them in.
- Server and app keep running: they need no service of ours, no account and no licence check.
- The source is open; anyone may continue it under a different name.

**Money and users:** the price of the app pays for the development; there are no ads and no data sales. How many people use it we do not know, because neither app nor server report anything.

## languages | Languages
? Which languages does Cinevia support? | Is it available in German? | French, Spanish
@ App Store, Localizable.xcstrings
From version {{timesApp}} the app speaks **all 24 official languages of the EU**, among them English, German, French, Spanish, Italian and Polish; older versions only English and German. It follows the language of the device. Web interface and assistant tools are available in **English and German**; the web interface has a switch at the top. Descriptions and genres of the films also come in German or English only. Audio tracks and subtitles of your films work in every language.

## try-demo | Trying it out
? Can I try it first? | Is there a demo or trial version? | pictures, screenshots, video of the app
@ app LibraryView.swift, DemoMode.swift
> {{appStore}} | {{website}}
The app has a demo that needs no server, only an Apple device with {{minOS}}: on the first screen choose **View Demo**. It shows invented titles and short test clips, also in 4K HDR. End it in Settings, "End Demo". There is no separate free trial version; the app costs {{price}}.

The **server is free**, so you can try it completely first and look at your library in the browser. Pictures are on the App Store page and on {{website}}.

## cannot-do | What Cinevia cannot do
? What can Cinevia not do? | limitations | missing features | disadvantages | Netflix and Disney+ in one interface | Trakt, Kodi add-on | import watched status from Infuse
@ app and server sources, checked 2026-12-29
Honestly, today there is:

- no app for Android, Fire TV, Samsung or LG;
- no download for offline viewing, no AirPlay button;
- no disc menus: the main film starts directly;
- no AV1, and no interlaced VC-1; DTS-HD and TrueHD play only through their core or a Dolby track the converter makes (see [[sound-formats]]);
- no conversion while watching: what a device cannot play has to be converted beforehand or watched on another device;
- no own collections or playlists, only the watchlist;
- no posters of your own, no import of NFO files;
- no music, photos, live TV or recording (no TV card);
- no streaming services in its interface (Netflix, Disney+), no downloading of films (Radarr, torrents), no trailers before the film;
- no Chromecast, and no link with Home Assistant or Trakt;
- no decryption of discs: that is a separate step with other programs.

If you miss something, tell us with `send_feedback`.

**Not connected with other programs:** no Trakt, no Kodi add-on, no import of the watched status from Infuse, Plex or others. Kodi can read the same film folder next to Cinevia, but not play from the Cinevia server; the same goes for Infuse.

## news | What is new
? What is new in the current version? | changelog | release notes
@ CHANGELOG.md of server and app
> {{serverReleases}} | {{appStore}}
The tool `latest_version` shows the versions published right now, with notes.

- **Server 2.1:** finds damaged files, recognises HD DVD images, keeps picture and sound in step on UHD discs.
- **Server {{awayServer}}** (may not be released yet): watching away from home by invitation, starting and controlling films from an assistant.
- **App {{remoteApp}}** (may not be released yet): VC-1, iPhone and iPad as a remote, pausing when you leave the app.

## roadmap | What is planned
? What is planned? | roadmap | Will there be an Android app? | future features
@ no public roadmap found
> {{discussions}}
There is no public roadmap and we promise no dates. Changes that are finished but not released are in the changelog under "unreleased". Wishes count: send yours with `send_feedback` or write in the discussions. An Android app is not announced; the protocol is open, so others can write a client.

## what-is-mcp | What MCP is, and whether I need AI
? What does MCP mean? | Do I need AI for Cinevia? | Do I have to use an assistant?
@ website FAQ, docs/mcp-getting-started.md
**No, you do not need AI.** Everything can be done in the app and in the browser.

MCP (Model Context Protocol) is an open standard through which an AI assistant such as Claude can use programs. With it you can ask "Which of my films are in 4K?" or "Start the film in the living room". It is an offer; without a token no assistant has access to your server.

## small-collection | Is it worth it for a small collection?
? Is it worth it if I only have 30 films? | small collection | effort | I am not technical, can I manage it
@ docs/operations.md; own estimate marked as such
It works the same with 30 films as with 3000. The effort is what counts:

- **Set up once:** about ten minutes by the guide, for a first-timer rather an evening. You copy commands into a terminal window; no programming. The setup can be led step by step (`setup_guide`), and if you get stuck, `troubleshoot` helps with the exact message.
- **Read each disc once:** put it in, wait, swap. A DVD takes roughly half an hour, a Blu-ray often an hour or more, depending on the drive. That is the largest part of the work.
- **Costs:** a small computer or an existing one, a disk, the app ([[total-cost]]).

It is worth it if you watch your films again and again and no longer want to look for discs. If you watch three a year, the disc player is less work. Trying costs nothing: the demo in the app needs no server, and the server is free ([[try-demo]]).

## large-library | Large collections and limits
? How many films can Cinevia handle? | very large library, thousands of discs, can Cinevia cope, does it get slow | maximum number of films, profiles or devices | performance with a big collection
@ docs/server.md:755-808,1190,1525; Configuration.swift:82-91
There is **no fixed maximum** for films, profiles, paired devices or tokens.

- **Measured on a Mac:** 10,013 titles, 30 minutes with two streams, no error; lists answer in a few milliseconds. We estimate a Raspberry Pi at four to six times slower, which is still well under a tenth of a second per list.
- **In real use on a Raspberry Pi:** about 700 titles. Several thousand on a Pi we have not tried over a long time.
- **First scan:** a few thousand films take minutes ([[first-scan]]).
- **The real limits:** disk space ([[storage-size]]) and your time. Reading one disc takes roughly half an hour to an hour or more; 1000 discs are hundreds of hours, so begin with your favourites.
- **Watching at once:** three streams are measured on a Pi 5 ([[device-limit]]).

## maturity | How mature Cinevia is
? How mature is Cinevia, is it stable? | first release | version history | who uses it daily
@ CHANGELOGs, GitHub releases, App Store 2026-12-29
It is young. The server was first published on 17 December 2026 and has had several releases since; the app 1.0 came out on 24 December 2026. The current versions are given by the tool `latest_version`.

Its makers use it with their own collection (how often, we do not record) on a Raspberry Pi with Apple TV, iPhone, iPad and Mac; that is also the hardware it is tested on. We have no figures on other users, because neither server nor app report anything. Expect rough edges on devices we do not have, for example NAS systems and older Apple TV models.

Your risk is small: Cinevia never changes your film files, and everything is open source. Keep a backup of the catalog ([[backup]]).
