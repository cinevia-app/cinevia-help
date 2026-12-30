## which-mcp | Which MCP server for what
? Which MCP server do I need: setup, server or app? | difference between the MCP servers | cinevia-setup
@ setup/src/server.ts, docs/mcp-clients.md, cinevia-apple docs/mcp-app.md
1. **cinevia-help** (this one, public): questions, advice, troubleshooting, feedback. No access to your home.
2. **cinevia-setup** (runs on your computer): checks the target machine through SSH, installs, finds the server, pairs. For the beginning: `{{setupCommand}}`
3. **Your server** (`https://<name>.local:8443/mcp`, with a token): your films, matches, jobs, diagnosis, updates, starting films. **The one for daily use.** [[connect-assistant]]
4. **The app** (Mac or device, off by default): operates the app itself, screen by screen. Only for special cases. [[app-mcp]]

Recommended: 1 and 2 before the installation, afterwards 3.

## connect-assistant | Connecting an assistant with your server
? How do I connect an assistant with my server? | Claude Code | MCP token | mcp add | Bearer
@ docs/mcp-clients.md:32-97, docs/mcp-getting-started.md
> {{clientsGuide}}
1. **Create a token** on the server machine (shown once, do not paste it into a chat):
   `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name assistant --permissions read,play,control,maintain,manage`
2. **Fetch the certificate** to your computer: [[certificate-refused]].
3. **Enter it.** Claude Code: `claude mcp add --transport http --scope user cinevia https://<name>.local:8443/mcp --header "Authorization: Bearer mh1_..."`. Claude Desktop: [[claude-desktop]]. Others: [[other-clients]].
4. **Test:** "What is the state of my Cinevia server?"

The assistant must run on a computer in your home network. Assistants that work only in the cloud cannot reach a server at home. Which permissions: [[permissions]].

## claude-desktop | Claude Desktop
? How do I connect Claude Desktop with my server? | claude_desktop_config.json | mcp-remote | custom connector
@ docs/mcp-clients.md:75-97
> {{clientsGuide}}
"Custom connectors" come from the cloud and cannot see a server at home. So use the bridge `mcp-remote` (needs Node.js):

1. Create a token and fetch the certificate ([[connect-assistant]], [[certificate-refused]]).
2. Claude Desktop: Settings, Developer, "Edit Config", in `claude_desktop_config.json`:
```json
{"mcpServers": {"cinevia": {
  "command": "npx",
  "args": ["-y", "mcp-remote", "https://<name>.local:8443/mcp", "--header", "Authorization:${CINEVIA_AUTH}"],
  "env": {"CINEVIA_AUTH": "Bearer mh1_...", "NODE_EXTRA_CA_CERTS": "/Users/<you>/.cinevia/certificate.pem"}
}}}
```
3. Quit Claude Desktop completely and start it again. "cinevia" appears under the tools.

There is no space after `Authorization:`, on purpose. This public help, on the other hand, you can add as a connector directly by its address.

## chatgpt | ChatGPT
? How do I connect ChatGPT? | OpenAI | ChatGPT app connector
@ docs/mcp-clients.md; OpenAI requires a public HTTPS address
**With your own server at home: not directly.** ChatGPT calls MCP servers from OpenAI's data centres and cannot see a server at home. OpenAI offers a tunnel for private servers (Secure MCP Tunnel); it needs an API key and a suitable plan, and we have not tested it with Cinevia. Do not open port 8443 for it.

What works:
- **This public help** can be added to ChatGPT by its address, if your plan allows own connectors.
- **OpenAI's Codex** runs on your computer and reaches your server: [[other-clients]].
- Claude Code or Claude Desktop on your computer: [[connect-assistant]].

## other-clients | Codex, Cursor, VS Code
? How do I connect Codex, Cursor or VS Code? | mcp.json | config.toml | Copilot | other MCP clients | local model with Ollama | MCP server disconnected after a few minutes
@ docs/mcp-clients.md:101-111 (Codex); Cursor and VS Code from their documentation, not tested by us
> {{clientsGuide}}
Token and certificate first ([[connect-assistant]]). Start each program so that it knows `NODE_EXTRA_CA_CERTS` ([[certificate-refused]]).

**Codex,** `~/.codex/config.toml`, through the bridge:
```toml
[mcp_servers.cinevia]
command = "npx"
args = ["-y", "mcp-remote", "https://<name>.local:8443/mcp", "--header", "Authorization:${CINEVIA_AUTH}"]
env = { CINEVIA_AUTH = "Bearer mh1_...", NODE_EXTRA_CA_CERTS = "/Users/<you>/.cinevia/certificate.pem" }
```
**Cursor,** `~/.cursor/mcp.json`: the same values under `"mcpServers"` as with Claude Desktop ([[claude-desktop]]).

**VS Code (Copilot),** `~/.copilot/mcp-config.json`: the same values under `"mcpServers"`; the older `.vscode/mcp.json` uses the key `"servers"` and is being retired. We have not tested Cursor and VS Code ourselves.

**Any other:** type "Streamable HTTP", address `https://<name>.local:8443/mcp`, header `Authorization: Bearer <token>`. Do not check files with a token into a repository.

**Local models (Ollama, LM Studio):** possible with a client that speaks MCP over Streamable HTTP or starts local programs; Cinevia does not care which model is behind it. Then no question leaves your home. We have not tested a particular one. **"Disconnected" after some minutes:** idle connections are closed after five minutes; that is normal, a good client connects again by itself. Otherwise restart the client; also check whether the server was restarted or the computer slept.

## certificate-refused | The assistant refuses the certificate
? The assistant refuses the certificate, what do I do? | self-signed certificate error | DEPTH_ZERO_SELF_SIGNED_CERT | NODE_EXTRA_CA_CERTS
@ docs/mcp-clients.md:52-60
The server made its certificate itself; the program must be told that it may trust it.

1. On the server: `sudo cat /var/lib/cinevia/tls/certificate.pem > ~/cinevia-certificate.pem` (the certificate is not secret).
2. **Mac and Linux,** on your computer: `mkdir -p ~/.cinevia && scp <user>@<name>.local:cinevia-certificate.pem ~/.cinevia/certificate.pem`, then `export NODE_EXTRA_CA_CERTS=~/.cinevia/certificate.pem` (permanently: put this line into `~/.zshrc` or `~/.bashrc`), and start the assistant from this terminal.
   **Windows** (Command Prompt, not tested by us): `mkdir %USERPROFILE%\.cinevia`, `scp <user>@<name>.local:cinevia-certificate.pem %USERPROFILE%\.cinevia\certificate.pem`, `setx NODE_EXTRA_CA_CERTS "%USERPROFILE%\.cinevia\certificate.pem"`, then open a new window.

- The address must be a name in the certificate: the machine's name, `<name>.local` or `localhost`; the IP address is not in it.
- Programs started by icon do not know the line from the terminal: enter the variable in their configuration ("env").
- Never switch off the check altogether (`NODE_TLS_REJECT_UNAUTHORIZED=0`); then someone in your network could pose as the server and get your token.

## assistant-can | What an assistant can do for you
? What can the assistant do for me? | examples | MCP tools | what can I ask
@ protocol/mcp.md:75-106
**Connected with your server** (depending on permissions):
- **Library:** "Which films with X do I have in 4K?", "Something funny under two hours"
- **Playing** (server {{awayServer}}): "Start Dune in the living room", "ten minutes ahead"
- **Care:** wrong matches, unconfirmed titles, duplicates, watchlist
- **Operation:** state, diagnosis with explanation, failed jobs, converting DVDs, updates, settings
- **Bug report** without personal data, which you check

**This public help:** explain, advise on hardware, guide through setup, solve problems, pass on feedback.

**You always do yourself:** first access, choosing folders, approving pairings, inviting, internet access, tokens, profiles and PIN, TMDB key. The assistant tells you where. More questions: just ask in your own words.

**From server 2.3.0** it can prepare some of that (`prepare_action`): add a folder, create a profile, approve a pairing, rename or remove a device, invite, switch internet access. You get a link, see what will happen and confirm in the browser. Nothing happens without that.

## app-mcp | Controlling the app through MCP
? Can I control the app by MCP? | app API | port 47811 | 47812
@ cinevia-apple docs/mcp-app.md, docs/control.md, ControlHub.swift:87
> {{repoApp}}
Yes, but you usually do not need it: starting and controlling films is easier through your server ([[start-remote]]).

1. In the app Settings, **API & MCP**, switch on "Control via API and MCP" (off by default).
2. "New Access", "Create Token".
3. Address: on the same Mac `http://127.0.0.1:47811/mcp`; in the network `https://<device address>:47812/mcp` (on the Mac first switch on "On the local network"); there the assistant must also trust the certificate of the device ([[certificate-refused]]).

About 80 tools: open pages, search, play, tracks, offset, settings, screenshots, diagnosis. The app has to be open. Never forward these ports in the router.

## scripts-home-assistant | Controlling playback by script or Home Assistant
? Can I pause the Apple TV by script, for example when the doorbell rings? | Home Assistant | REST API playback | automation | now playing in Home Assistant | which film is running right now | REST API with documentation
@ openapi.yaml:4678-4760,9991-10026; protocol/mcp.md:80-82
Yes, through the server's REST interface; the Cinevia app must be open on the Apple TV. There is no ready-made Home Assistant integration, but its `rest_command` can send the same calls. Create a token with `read,control` ([[connect-assistant]]).

```sh
S=https://<name>.local:8443/api/v2; T='Authorization: Bearer <token>'
curl -k -H "$T" $S/devices            # shows the devices with their id, for example ger-3
curl -k -X POST -H "$T" -H 'Content-Type: application/json' -d '{"command":"pause"}' $S/devices/ger-3/commands
curl -k -X POST -H "$T" -H 'Content-Type: application/json' -d '{"title_id":"tit-12"}' $S/devices/ger-3/playback
```

Other commands: `next` (continue after a pause), `stop`, `relative` with `seconds`, `jump` with `position`, `volume`. The answer 409 means that the app is not open. The example is made from the interface description and has not been tried with Home Assistant: {{repo}}/blob/main/protocol/openapi.yaml

**What is playing right now?** `GET /api/v2/devices` with a token that has `read`: per device `connected` and `state` with `status` (`playing`, `paused` …), `title_id`, `position`, `duration`. The name comes from `GET /api/v2/titles/<title_id>`. In Home Assistant the RESTful sensor can call it, with `verify_ssl: false` because of the self-made certificate. Live instead of polling: `GET /api/v2/events`.

## this-help | What this public help can do
? What can you do for me here? | what is this MCP server in the directory | can you see my server, is my server online | which tools
@ src/server.ts
This is the public help of Cinevia as an MCP server, without account or key. It answers questions, recommends hardware for your collection, leads through the setup step by step, helps with problems and error messages, names the current versions and passes feedback on to the developers, after you have read and approved the text.

**It cannot see your home:** not your server, films, progress or devices, nor whether your server is online. For that:
- **Is my server online?** Open `https://<name>.local:8443/web/` in the browser, or on the machine `systemctl status cinevia-server`.
- **Let an assistant see it:** connect it with **your** server. Then it can search your films, suggest something for tonight, see where you stopped, start and pause films on the Apple TV, check the server's health and correct matches: [[connect-assistant]], [[assistant-can]].
