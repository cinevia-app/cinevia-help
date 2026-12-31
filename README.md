# Cinevia Help

The public MCP server of [Cinevia](https://github.com/cinevia-app), the open home server for your own films. An assistant that has
added it can say what Cinevia is and for whom, advise on hardware, lead through the setup step by step, solve problems, name the current
versions and pass feedback to the developers. No account, no key.

It knows nothing about your own server, library or devices. For those, connect your assistant with
[your server](https://github.com/cinevia-app/cinevia/blob/main/docs/mcp-clients.md) or use
[cinevia-setup](https://github.com/cinevia-app/cinevia-setup) on your computer.

**New here?** [Quick start with your AI assistant](https://cinevia-app.github.io/en/quick-start/).

## Tools

| Tool | What for |
|---|---|
| `search_help` | answers a question from the help |
| `get_topic` | one topic, or the list of all |
| `recommend_hardware` | server, storage, network and drives for a collection |
| `setup_guide` | from the bare machine to the first film, one step at a time |
| `troubleshoot` | causes and steps for a problem or an error message |
| `latest_version` | published versions, and whether an update is available |
| `send_feedback` | bug, wish, question or praise to the developers; sent only after you have read the text and agreed |

Everything exists in English and German.

## Try it

- "What is Cinevia, and what do I need for 200 Blu-rays?"
- "Walk me through installing Cinevia on a Raspberry Pi 5."
- "Cinevia says: bind: Address already in use. What now?"
- "Is TrueHD Atmos preserved on the Apple TV?"
- "Tell the developers I would like an audio language filter."

## Privacy

Questions are answered and forgotten: no log, no analytics, no cookies. Against abuse the shortened network address is kept in memory
only, for one day at most. Only feedback you send yourself is stored: the text you saw, a receipt number, the day and the language, and a
contact if you gave one; it is deleted when dealt with, at the latest after twelve months.
[Privacy policy](https://cinevia-app.github.io/en/privacy/). Contact: support@juergenkoller.software.

## Develop

```sh
npm ci && npm test
node dist/index.js            # stdio
PORT=8080 npm start           # HTTP: POST /mcp, GET /health
```

`knowledge/*.en.md` and `*.de.md` hold the topics, `knowledge/facts.json` everything that changes (versions, price, addresses).
`npm run knowledge` checks that both languages have the same topics, that links and references exist and that no text is too long.
Each English topic names its sources (`@`). The same knowledge feeds the website:
`node scripts/build-pages.mjs <website folder>`.

`eval/bench.mjs` asks a real model questions that are not in the knowledge base and has a second one judge the answers.
`eval/discovery.mjs` asks assistants with web search, mostly without the name, whether they find Cinevia. The whole way from the first question to the
first film is tested in cinevia-setup, `eval/journey`.

| Variable | Meaning |
|---|---|
| `PORT`, `HOST` | default 8080, 127.0.0.1 |
| `TRUST_PROXY=1` | take the client address from `X-Real-IP`; only behind a proxy that overwrites it |
| `CINEVIA_HELP_FEEDBACK` | folder for feedback; without it, sending is off |
| `OPENAI_APPS_CHALLENGE` | token for the domain check of the ChatGPT directory |

Feedback becomes confidential issues with `scripts/import-feedback.mjs`. Running it in public: [deploy](deploy).

Licence: Apache-2.0. [Imprint](https://juergenkoller.software).
