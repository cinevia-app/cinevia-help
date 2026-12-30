## get-the-app | Getting the app
? Where can I download the app? | App Store link | Does one purchase cover all my devices? | What does the app cost? | Family Sharing | Do I have to buy the app twice, for TV and iPhone? | bought on Apple TV, also on the Mac? | my partner's phone
@ App Store 2026-12-29
> {{appStore}}
In the App Store: {{appStore}} (on the Apple TV search for "Cinevia").

- **{{price}} once**, for Apple TV, iPhone, iPad and Mac with the same Apple account. No subscription.
- **Family Sharing is on:** up to six family members can use the app.
- **Requires** {{minOS}}. {{macNote}}

The app needs a Cinevia server for your library; without one it shows a demo and, on iPhone, iPad and Mac, opens single files.

## other-platforms | Android, Fire TV, Samsung, LG, Google TV
? Is there an app for Android or Google TV? | Is there an app for Samsung or LG TVs? | Is there an app for Fire TV? | Chromecast, Roku, Xbox, Windows app | cast, Android TV, Roku app coming
@ README.md; no such target in the source
No. Cinevia has apps only for Apple TV, iPhone, iPad and Mac, and nothing else is announced.

What you can do: connect an Apple TV to the TV; or open the server's web interface in the browser of the device, which plays only what that browser can play, usually MP4 ([[browser]]). Many TV boxes, for example Roku, have no browser. The protocol is open, so anyone can write a client ([[own-client]]).

Want an app for your device? Tell us with `send_feedback`, so we see how many ask for it.

## browser | Watching in the browser
? Can I watch in the browser? | web player | Chrome, Firefox, Safari
@ reference-web core/texts.js, docs/third-party-clients.md
Yes, with limits. Open `https://<server>.local:8443/web/`, choose a title, **Play**. The browser plays only what it can play itself: Safari the most, including many Blu-ray and MKV films; Chrome cannot play Dolby Digital, DTS or TrueHD, so most disc copies do not play there; MP4 files with AAC sound are the likeliest to work. Expect the same of Edge and Firefox; we have not tested them. The server does not convert for it. For full quality use the app.

## vision-carplay | Vision Pro and CarPlay
? Is there the app for Vision Pro or CarPlay? | visionOS | car
@ App Store 2026-12-29; no CarPlay code
- **Vision Pro:** no app of its own, but the App Store offers the iPad app for visionOS 2 or newer. We have not tested it there.
- **CarPlay:** no.

## refund | Refund
? How do I get my money back? | return the app | refund
@ Apple's general procedure
> https://reportaproblem.apple.com
Apple sells the app, so only Apple can refund it: sign in at https://reportaproblem.apple.com with the Apple account that bought it, choose "Request a refund", select Cinevia and give the reason. Apple decides, usually within a few days; a refund is not guaranteed. If something does not work, write to us as well ({{support}}): often it can be solved.

## build-app | Building the app yourself
? Can I build the app myself? | Xcode | compile from source | free Apple account
@ cinevia-apple README.md:76-93
> {{repoApp}}
Yes, for free, from the app's own repository (`cinevia-apple`, not the server's). You need a Mac with the current Xcode and an Apple account.

1. `git clone --recurse-submodules {{repoApp}}`
2. Copy `Local.xcconfig.example` to `Local.xcconfig` and enter your team ID and a bundle ID of your own.
3. Open `Cinevia.xcodeproj`, choose the scheme Cinevia-tvOS, Cinevia-iOS or Cinevia-macOS and your device, Run.

With a free Apple account the app runs for 7 days, then you install it again; with a paid developer account for a year.

## why-paid | Why the app costs money although it is open source
? Why does the app cost money if it is open source? | open source but paid
@ website FAQ
You pay for convenience, not for freedom. The App Store version installs and updates itself on all your devices, and the {{price}} fund development. If you do not want to pay, build the app yourself ([[build-app]]); the source is the same and the server is free anyway.

## app-update | Current version and updating the app
? Which version is current and how do I update the app? | update app | app version | TestFlight or beta version | is the app ever on sale | give the app as a present | what does the icon look like
@ Services.swift:13, App Store
> {{appStore}}
The tool `latest_version` shows the current version. The app updates through the App Store: automatically if automatic updates are on, or by hand on the app's store page with "Update". On the Apple TV: Settings, Apps, "Automatically Update Apps". The server is updated separately ([[update-server]]).

**Beta or TestFlight:** there is no public test version we could name. Who wants new things earlier builds the app from source ([[build-app]]). **Offers:** none announced; the price can differ by country. **As a present:** within Family Sharing one purchase is enough; otherwise an App Store gift card is the simplest way. **Finding it:** the app is called **Cinevia**, subtitle "Your movies, your own server"; the icon shows a shimmering rainbow disc rising like a sun behind light waves.

## app-needs-server | The app is bought, what now?
? I bought the app and it asks for a server, what did I miss? | only invented films in the app | leave the demo | how do my own films get in | Can I use a USB drive on the Apple TV without a server?
@ SettingsView.swift:405-407, LibraryView.swift
The app is the player. Your films come from the **Cinevia server**, a free program on a small computer at home (Raspberry Pi, Linux machine, NAS with Docker). The invented films are the demo.

1. Set up the server: `setup_guide` leads through it, or let me know which machine you have ([[hardware-minimum]]).
2. Put your films on it as files ([[film-names]]); from your own discs: [[dvd]], [[blu-ray]].
3. In the app: Settings, **End Demo**. On the first screen choose your server, or **Connect Server …**, and pair with the six-digit code ([[pair]]).

No server wanted? On iPhone, iPad and Mac the app also opens single files: "Address & Files", "Choose File …". If it is not for you, Apple decides on refunds ([[refund]]).

**Apple TV without a server:** not possible except for the demo; it has no connection for USB disks.

## open-file | Opening a file without a server
? Can the app play directly from an SMB share, like Infuse? | does Cinevia need the server at all | open a single file on iPhone, iPad or Mac | play without a server
@ SelectionView.swift:36-39,139-183, App.swift:371,580-589
**For the library and for the Apple TV: the server is needed.** On **iPhone, iPad and Mac** the app also opens single files without one: "Address & Files", then "Choose File …" or "Choose Blu-ray Folder …"; on the Mac also Cmd-O.

- Formats there: MKV, WebM, M2TS, TS, MP4, MOV. Disc images (ISO) only through the server.
- **From an SMB share:** the app does not speak SMB itself, but its dialog shows servers that you connected in the Files app or the Finder. That should work; we have not tested it with large films.
- **Without a server there is** no library, no posters and no saved position; the list "Recent" lasts until the app is closed.

**With a server** the films can stay on the share: the server machine mounts it and reads it ([[network-share]]).

## chromecast | Chromecast
? Can I cast to the TV with Chromecast? | Google Cast | cast from phone
@ no cast function in the app source
No, Cinevia does not support Chromecast or Google Cast, neither in the app nor in the browser interface. For the TV you need an Apple TV with the Cinevia app; the iPhone can then be its remote ([[iphone-remote]]). The app has no AirPlay button either ([[airplay]]).
