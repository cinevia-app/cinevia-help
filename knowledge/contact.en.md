## report-bug | Reporting a bug
? How do I report a bug? | something does not work | bug report | issue | tell somebody what I dislike, complaint
@ SUPPORT.md, Diagnosis.swift:256-271, src/feedback.ts
> {{issues}} | {{repoApp}}/issues
**Simplest: right here.** Tell me what you did, what happened, what you expected, and versions and device. I write a short text, you read it, and only after your yes I send it with `send_feedback` to the developers. No account needed; you get a receipt number.

**On GitHub** (public, account needed, there you get answers): server {{issues}}, app {{repoApp}}/issues. On the server, `sudo cinevia-server diagnose --report` writes a ready text without tokens, user names, machine name and addresses; film titles can be in it, so read it first.

**By e-mail:** {{support}}. Security problems: [[report-vulnerability]].

## suggest-idea | Suggesting an improvement
? I have a suggestion for improvement, where do I put it? | feature request | wish | Please tell the developers that I want an Android app | I find the search in the app bad, who do I tell?
@ CONTRIBUTING.md, src/feedback.ts
> {{discussions}}
**Tell me:** which problem should it solve, and what would you like? I write it down, show you the text and send it after your yes with `send_feedback`. That counts just as much as any other way.

If you want to discuss it with others or follow it: {{discussions}} (GitHub account needed, German or English). We read every wish, but promise no implementation and no date.

## reach-human | Reaching a person, without a GitHub account
? I have no GitHub account, how do I reach you? | How do I get help from a human and how fast? | support contact | phone
@ support page
**E-mail: {{support}}**, usually answered within a few working days. Please include: what does not work, server and app version, device, and if possible the output of `sudo cinevia-server diagnose --report`. No passwords, tokens or codes.

There is no telephone support and no guaranteed response time. For a quick note without an account there is `send_feedback`; if you leave an e-mail address, we can write back. In public: {{discussions}}.

## known-problem | Is my problem already known?
? Is my problem already known? | known issues | search issues
@ GitHub
> {{issues}} | {{repoApp}}/issues
1. Describe it to me; many problems are solved with `troubleshoot`.
2. Reported problems (reading works without an account): server {{issues}}, app {{repoApp}}/issues. Use the search with a word from the message; also look under "Closed", often it is fixed in a newer version.
3. Version notes: `latest_version`.

If you find nothing, report it ([[report-bug]]). This help cannot search the GitHub list for you.

## support-us | Rating and supporting Cinevia
? I like Cinevia, where can I rate or support it? | donate | review | star
@ App Store, no donation page exists
> {{appStore}} | {{repo}}
Thank you! What helps:

- **A review in the App Store:** {{appStore}}, "Write a Review".
- **A star on GitHub** and telling others: {{repo}}.
- **Buying the app** funds development; there is no donation account.
- **Reports and ideas,** also praise: I gladly pass it on with `send_feedback`.

## gave-up | You gave up the installation
? I gave up the installation because it was too complicated, whom do I tell? | too difficult | frustrated
@ src/feedback.ts
Tell me, that is particularly valuable: **at which step** did it stop, and what was unclear? I write it down in one or two sentences and send it after your yes with `send_feedback`.

If you would like another try: give me the last message on the screen, and we go on from there. It often gets easier with a Raspberry Pi and the guided way ([[first-time-linux]]) or if cinevia-setup does the steps on the machine ([[which-mcp]]). Undoing everything: [[uninstall]].

## contribute | Contributing
? How can I contribute? | develop | pull request | pull requests written with AI, do I need hardware to test | translate | build from source
@ CONTRIBUTING.md
> {{repo}}/blob/main/CONTRIBUTING.md
- **Code, server and protocol** (Swift 6): `git clone {{repo}}`, `swift build && swift test`, on Linux also `libsqlite3-dev`. Pull request: one topic, with tests, `git commit -s`, one open at a time. No server hardware and no discs needed: tests that need disc images are skipped. For larger things ask in the discussions first.
- **Apps:** {{repoApp}}, with a Mac and the current Xcode ([[build-app]]); most works in the simulator, changes to playback have to be tried on a real device.
- **Written with AI? Welcome,** with rules: say so in the form, include a test run with its output, no mass changes, and a human answers questions.
- **Without programming:** report bugs, test with your hardware (NAS!), improve guides, disc experience in {{repoDiscs}}.
- **Translations:** there is no ready-made process for further languages yet; ask in the discussions.

Not accepted: decryption, keys, telemetry, code under GPL, real film content.

**Trying it without discs of your own:** `swift build && swift test` needs none; tests that need disc images are skipped. The app has a demo with invented titles.

## own-client | Writing your own client
? Can I write my own client for Cinevia? | API | protocol | OpenAPI | Android client | own web front end, CORS
@ docs/third-party-clients.md, protocol/conformance.md
> {{repo}}/blob/main/docs/third-party-clients.md
Yes, expressly. The protocol is open (Apache-2.0) and described: `protocol/openapi.yaml` and the guide `docs/third-party-clients.md` in {{repo}}. In short: find the server by Bonjour, pair with a code, get a token, REST under `/api/v2`, fetch films with range requests.

There are three levels: A playback, B controllable, C maintenance, with a test tool for them. A finished example is the web interface in `clients/reference-web`. You may say "for Cinevia", but the app needs its own name and icon. Open an issue with the test report if you want to be listed.

**A web page of your own (CORS):** the server allows other origins only if you name them: `"corsOrigins": ["https://my-page.lan:3000"]` in `/etc/cinevia/configuration.json`, then restart. The page sends its token in the `Authorization` header; there are no cookies.

## commercial-use | Commercial use or in a club
? May I use Cinevia commercially or in a club? | business | school | hotel | public screening
@ LICENSE (Apache-2.0); no further statement by the maker
**The software: yes.** Apache-2.0 allows use for any purpose, also commercially, without a fee; keep the licence texts when you pass it on. For the app from the App Store, Apple's terms apply.

**The films are another matter:** discs you buy are generally licensed for private viewing. Showing them in public, in a club, a school or a hotel usually needs permission from the rights holder or a licence for screenings (in Germany, for example, through MPLC). Cinevia does not clear that, and this is no legal advice.

## press | Press kit
? Where do I find a press kit? | logo | press contact | screenshots for an article
@ dot-github README.md:16-29
> {{website}} | https://github.com/cinevia-app
There is no press kit as such yet. Material: pictures and facts on {{website}} and the App Store page, logos in https://github.com/cinevia-app (may point to Cinevia, but not label your own product). Contact for questions and interviews: {{support}}, {{company}}, Heilbronn.

In short: Cinevia is an open-source home film server with apps for Apple TV, iPhone, iPad and Mac that plays your own discs in original quality; server free, app {{price}} once.
