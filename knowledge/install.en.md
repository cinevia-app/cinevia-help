## quick-start | Quick start with your AI assistant
? Can you set up everything for me, server and app? | Can you install Cinevia for me? | Set up Cinevia completely, the server and the app on my iPhone | Can my AI assistant install Cinevia? | How do I get started with Cinevia and an assistant? | quick start | How do I get started? | Please do the whole installation for me | Install Cinevia on my Raspberry Pi | Set it up for me | getting started with AI | Install the app on my phone and the server on my Raspberry Pi
@ setup/src/server.ts, setup/src/ssh.ts, docs/installation.md, docs/mcp-clients.md, eval/journey in cinevia-setup
> {{website}}/en/quick-start/
Paste this into your assistant:

> Help me set up Cinevia, from the first question to the first film. Instructions: {{website}}/en/quick-start/ . Go one step at a time and ask me before every change.

**How much the assistant can do depends on where it runs:**
- **On your computer** (Claude Code, Claude Desktop, Codex, Cursor): it installs the server itself. For that, add the helper cinevia-setup, in Claude Code: `{{setupCommand}}`. The helper needs Node.js 20 or newer on your computer and SSH access with a key to the machine that becomes the server: [[ssh-key]].
- **On the phone or in the web browser:** it cannot reach your home. It leads you with the public help `{{helpServer}}` (in Claude: connector "Cinevia Help"), and you enter the commands yourself: [[first-time-linux]].

**You want the assistant to do as much as possible?** Then use one on your computer, with cinevia-setup.

**The way**
1. Clarify: which machine becomes the server (any computer with 64-bit Linux, for example a Raspberry Pi 4 or 5 or an old PC, or a 64-bit NAS with Docker: [[hardware-minimum]]), where are the films, which Apple device plays them ({{minOS}})?
2. Check the machine, install the server.
3. Open the web page of the server, create the access (no user name, no password), choose the film folder: [[first-access]].
4. Load the app: [[get-the-app]]. Pair it: the **server shows** a six-digit code, you **type it into the app**: [[pair]].
5. Play a film. For daily use, connect the assistant with your server: [[connect-assistant]].

**You always do yourself,** no assistant can: buy and load the app in the App Store ({{price}} once), create the first access in the browser (one click, Cinevia has no passwords), enter the pairing code in the app, create the token for the assistant. If the server machine asks for its own administrator password, type it there, never into the chat.

## guide-links | Where the instructions are
? Where is the guide? | manual | documentation | Where are the instructions?
@ public repositories
> {{installGuide}} | {{operationsGuide}} | {{repoDiscs}}
- **Installing the server:** {{installGuide}}
- **Operation, backup, moving, all settings:** {{operationsGuide}}
- **Backing up DVD, Blu-ray, 4K UHD, HD DVD:** {{repoDiscs}}
- **Connecting assistants:** {{clientsGuide}}
- **In the app:** Settings, "Help".

You can also be guided here step by step: tool `setup_guide`. If the assistant runs on your own computer, the helper cinevia-setup can check the machine and install on your word: `{{setupCommand}}`

## first-time-linux | From the box to the first film, without Linux knowledge
? I have never used Linux, how do I start, from unpacking the Pi to the first film? | beginner | step by step from the start | How do I install the server step by step on the Raspberry Pi?
@ docs/operations.md:23-79
You need: Raspberry Pi 4 or 5 with power supply, microSD card (16 GB or more), network cable, disk with films, a computer with a card reader.

1. **Prepare the card** with Raspberry Pi Imager: [[pi-os]]. Set name, user, password and SSH there.
2. **Connect:** card, network cable and disk into the Pi, power last. Wait two minutes.
3. **Log in** from your computer: open the program Terminal (Mac) or PowerShell (Windows), type `ssh <user>@<name>.local`, confirm with `yes`, enter the password. It is not shown while typing, that is normal.
4. **Install:** paste this line and press Enter:
   `{{installCommand}}`
   If it asks for "Folder:", just press Enter; it mounts the disk by itself. At the end it waits up to five minutes for the app; go on with step 5 meanwhile.
5. **Set up in the browser:** open the address shown at the end, `https://<name>.local:8443/web/`, accept the certificate warning, create your access and tick the folder with your films.
6. **App:** load Cinevia on the Apple TV or iPhone, choose the server, type the six-digit code from the browser page "Pair".
7. After the first scan the films appear. Done.

The guide estimates about ten minutes; for the first time plan more, plus loading and scanning. Is something different from what is described? Send me the exact message.

## pi-os | Writing Raspberry Pi OS 64-bit to the card
? How do I install Raspberry Pi OS 64 bit? | Raspberry Pi Imager | prepare the SD card
@ docs/operations.md:33
> https://www.raspberrypi.com/software/
1. Install Raspberry Pi Imager from https://www.raspberrypi.com/software/ on your computer and insert the microSD card. **Everything on the card is erased.**
2. Device: your Pi. System: "Raspberry Pi OS (other)", **Raspberry Pi OS Lite (64-bit)**. Storage: the card.
3. When asked, edit the settings: a name such as `cinevia`, user name and password, Wi-Fi only if there is no cable, time zone; under "Services" switch on **SSH**.
4. Write, wait for the check, card into the Pi, power on, wait two minutes.
5. Check: `ssh <user>@cinevia.local`, then `dpkg --print-architecture` must show `arm64`. `armhf` means a 32-bit system, even if `uname -m` says `aarch64`: Cinevia needs the 64-bit one, so write the card anew.

## ssh-key | SSH with a key
? How do I set up SSH with a key? | ssh-keygen | log in without a password
@ OpenSSH standard; cinevia-setup needs key login
On your computer (Mac, Linux; on Windows in PowerShell):

1. Create a key, if you have none: `ssh-keygen -t ed25519` (Enter for the default place; a passphrase is recommended).
2. Copy it to the Pi: `ssh-copy-id <user>@<name>.local`, enter the password once. On Windows: `type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh <user>@<name>.local "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"`
3. Test: `ssh <user>@<name>.local` must work without the Pi's password.

Easier: Raspberry Pi Imager can put the public key on the card when you prepare it (Services, SSH, "public-key authentication only"). Never pass on the file without `.pub`. With a passphrase, load the key for cinevia-setup first: `ssh-add`. You need the key only for the helper cinevia-setup or for convenience.

## which-way | Script, package or Docker
? Which way should I take: script, package or Docker? | install options compared
@ docs/installation.md
- **Script: recommended** for Raspberry Pi, Debian and Ubuntu. Sets up the service, the converter and newly connected disks, with a daily backup of the catalog to such a disk.
- **Debian package:** if you like to manage everything with `apt`. Mounts no disks and sets up no backup.
- **Docker:** for a NAS or if you run containers anyway. You take care of mounts, permissions and updates yourself.

All three give the same server; you can move later with a backup.

## install-script | Installing with the script
? How do I install the server? | install script | curl install.sh | unattended installation | installation options
@ install.sh:9-18, docs/installation.md
> {{installGuide}}
On a Raspberry Pi 4/5, Debian 12+ or Ubuntu 22.04+ (64-bit):

`{{installCommand}}`

It checks the system and the checksum, creates a user `cinevia` and the service, and mounts attached disks that are not mounted yet under `/srv/cinevia/<name>` (entry in `/etc/fstab`, no formatting; not with `--without-disks`). Then open `https://<name>.local:8443/web/` ([[first-access]]).

Useful options after downloading the file: `--dry-run` (only show), `--source /srv/films`, `--port 9443` (first installation), `--non-interactive` (no questions), `--without-disks`, `--without-converter`. The converter is included; it needs `sudo apt update && sudo apt install -y ffmpeg`. With the pipe: `... | sudo bash -s -- --source /srv/films`.

## install-docker | Installing with Docker Compose
? How do I install with Docker Compose? | docker-compose.yml | container | docker run
@ docs/installation.md, docs/operations.md:1040-1063
> {{installGuide}}
```yaml
services:
  cinevia:
    image: ghcr.io/cinevia-app/cinevia-server:latest
    restart: unless-stopped
    network_mode: host        # Linux only: so the app finds the server
    volumes:
      - cinevia_data:/data
      - /srv/films:/films:ro
    command: ["start", "--data", "/data", "--source", "/films"]
volumes:
  cinevia_data:
```
`docker compose up -d`, then `https://<machine>:8443/web/`. The ready example is `compose.example.yml` in the repository.

- User 65532 in the container must be able to read the films: `sudo setfacl -R -m u:65532:rX /srv/films` (`rwX` for the companion files).
- Without `:ro` the server can write its small companion files next to the films; with `:ro` set `"sidecars": false` in the configuration ([[settings]]).
- `network_mode: host` works on Linux only. Without it: `ports: ["8443:8443"]`, and type the address in the app.
- Update: `docker compose pull && docker compose up -d`. Logs: `docker compose logs -f`.

## install-deb | Installing the Debian package
? How do I install the Debian package? | deb | apt install
@ docs/installation.md:43-53
> {{serverReleases}}
1. Download from {{serverReleases}}: `cinevia_<version>_arm64.deb` for the Raspberry Pi, `_amd64.deb` for PCs.
2. `sudo apt install ./cinevia_<version>_arm64.deb` (with `./`).
3. Open `https://<name>.local:8443/web/` and set up.

The package asks nothing, mounts no disks and sets up no backup; you do that yourself ([[mount-disk]], [[backup]]). Update: install the newer package the same way.

## dry-run | Seeing beforehand what the installation does
? Can I see beforehand what the install script does? | dry run | is the script safe | curl pipe bash
@ install.sh:9-18
Yes, and it is a good idea:

`curl -fsSLO https://github.com/cinevia-app/cinevia/releases/latest/download/install.sh`
`less install.sh`
`sudo bash install.sh --dry-run`

`--dry-run` changes nothing and lists every step. In short, the script checks system, space and checksum, puts the program to `/usr/local`, the configuration to `/etc/cinevia`, data to `/var/lib/cinevia`, creates the user `cinevia`, enters attached unmounted disks in `/etc/fstab` and starts the service. It does not touch your films and formats nothing.

## verify-download | Checking that the download is genuine
? How do I check that the download is genuine? | checksum | SHA256 | signature | Are the releases signed? | read the install script before running it
@ docs/operations.md:1030, install.sh
> {{serverReleases}}
The script checks the checksum by itself. By hand: download the file and `SHA256SUMS` from {{serverReleases}} into one folder, then

`sha256sum -c SHA256SUMS --ignore-missing` (Mac: `shasum -a 256 -c SHA256SUMS`)

"OK" must appear behind your file. This shows that the file arrived complete and matches the release on GitHub. Later updates started from Cinevia are additionally checked against a signature with a key built into the server.

**Signed?** `SHA256SUMS` itself is not signed; it proves an undamaged download. Updates through the browser are signed (Ed25519), and the server checks that before installing. The files are built by GitHub Actions from the public source, with visible logs; we do not claim that a build of your own is identical byte by byte. If you trust only the source, build it yourself.

## install-duration | How long the installation takes
? How long does the installation take?
@ docs/operations.md:23-79 (stated, not measured)
The guide estimates about ten minutes in all: card 5, installation 2, setup in the browser 3. Slow cards or a slow connection take longer. If you have never worked with a terminal, plan an hour in peace. The first scan runs by itself afterwards ([[first-scan]]).

## change-port | Changing the port
? How do I change the port? | other port than 8443
@ docs/operations.md, install-server.sh:331
**Script or package:** `sudo nano /etc/cinevia/configuration.json`, set `"port": 9443`, save, `sudo systemctl restart cinevia-server`. If the converter runs on the same machine, change the port in `SERVER=` in `/etc/cinevia/converter.env` too and `sudo systemctl restart cinevia-converter`.

**Docker:** with `ports:` change only the left number, `"9443:8443"`, then `docker compose up -d`. With `network_mode: host` instead append `"--port", "9443"` to `command:` and set `healthcheck: {test: ["CMD", "/opt/cinevia/cinevia-server", "health", "--port", "9443"]}`.

Then use the new port in the browser. The app finds the server by itself again; with Docker and `ports:` type the address with the new port. Choose a port from 1024 up; open it in the firewall if you use one: `sudo ufw allow 9443/tcp`. Running the installer again with `--port` does not change an existing configuration.

## reverse-proxy | Behind nginx, Caddy or Traefik
? Can I run the server behind a reverse proxy? | nginx, Caddy, Traefik | own domain with Let's Encrypt | TLS termination
@ Configuration.swift:29, ServerConnection.swift:497-503, Requests+Setup.swift:14-29, docs/operations.md:610
**You need none,** and there is no tested guide for it. What follows from how Cinevia works:

- **The app remembers the server's key.** If the proxy ends the TLS connection and the server keeps its own certificate, the app refuses: "The server reports a different key than the one it uses."
- **Best ways:** let the proxy pass the TCP connection through untouched (nginx `stream`), or leave out the proxy and give Cinevia your own certificate, `"certificate"` and `"key"` (PEM) in the configuration.
- **Proxy ends TLS, server with `"tls": false`:** should work, but that switch is meant for tests on your own network only, and access away from home then does not work. If the proxy renews its certificate with a new key, every device must be paired again.
- Use a host name of its own, not a subfolder.
- **Create the first access before you add the proxy.** A proxy that does not pass on the visitor's address makes everyone look local, and whoever comes first becomes administrator.
- Do not make 8443 reachable from the internet through a proxy either. For that there is a separate port with invitations ([[away]]).

## ports | Which ports the server uses
? Which ports does the server listen on? | firewall, ufw, open ports | port list | UDP 5353
@ Configuration.swift:14-18, MDNSResponder.swift:14-19, docs/remote-access.md:12-22
| Port | Purpose |
|---|---|
| **TCP 8443** | everything at home: apps, web interface, films, assistant (HTTPS) |
| **UDP 5353** | Bonjour, so that the apps find the server |
| **TCP 48443** | only for watching away from home, **off by default** (from server 2.2.0); the only one that may be forwarded in the router |

For `ufw`, limited to the home network (adapt the addresses):

```sh
sudo ufw allow from 192.168.0.0/16 to any port 8443 proto tcp
sudo ufw allow 5353/udp
```

**Never forward 8443 in the router.** Away from home: [[port-forward]]. Another port than 8443: [[change-port]].

## uninstall | Uninstalling
? How do I uninstall everything? | remove Cinevia | Will my films be kept when uninstalling? | delete
@ docs/operations.md:1257-1264, install.sh:156
**Your films stay in every case.** Also kept are the small files `<film>.cinevia.json` next to them; you can delete them.

- **Script:** download the archive for your system from {{serverReleases}}, unpack it, and in its folder `sudo ./install.sh --uninstall`. That keeps settings and catalog; to delete them too: `sudo ./install.sh --uninstall --delete-data`.
- **Debian package:** `sudo apt remove cinevia` (keeps data) or `sudo apt purge cinevia` (everything).
- **Docker:** `docker compose down` (keeps data) or `docker compose down -v` (also the catalog).

Lines the installer added to `/etc/fstab` for your disks stay, so the disks remain available; remove them by hand if you wish. Delete the app like any other. A port forward for access away from home: delete it in the router.

## sell-machine | Selling or giving away the machine
? I am selling the Raspberry Pi, how do I wipe Cinevia and my data? | erase everything | hand over the server | dispose of the disk
@ install-server.sh:100-127
1. **Need it again?** Make a backup and keep it elsewhere ([[backup]]).
2. **Simplest and safest:** keep the microSD card and the film disk, and sell the machine without them.
3. **Selling the card too?** Writing a new system does not erase everything. Overwrite the whole card first, for example with the "SD Card Formatter" and its overwrite option.
4. **Only removing Cinevia:** uninstall with `--delete-data` ([[uninstall]]). Still there afterwards: films, the small `.cinevia.json` files, the folders `.conversions` and `.orphaned`, and **`.cinevia-backup` on the film disk; it contains keys and access data.** Delete that too.
5. Remove the port forwarding in the router, if there is one.

## two-servers | Running two servers
? Can I run two servers? | several servers | second instance
@ docs/server.md, ServerChoice.swift
Yes.

- **On two machines:** simply install both. The app can be paired with several servers and shows one at a time: Settings, "Library Server", "Choose Server …", "Pair Another Server …". Progress and watchlist are separate per server.
- **On one machine:** each needs its own data folder (`--data`) and port (`--port`). If both read the same films, set `"sidecars": false` in the second.

## second-server | Two households, trying a new version
? Can profiles and progress be shared between two servers? | second server at my place, children every other weekend | test the next server version on a copy | server for the holiday flat
@ docs/operations.md:1072-1080,1363-1453, docs/server.md:28
**Two servers do not synchronise** profiles, progress or watchlist. Mostly it is better to have one server and to watch from the other place through the internet ([[away]]); the children then keep profile and progress. If both homes need their own, you can transfer the state once by a backup ([[move-machine]]); afterwards the two go separate ways.

**Trying a new version on a copy,** for experienced users; the steps are documented singly, we have not tried the combination:

1. `sudo -u cinevia cinevia-server backup --after <folder>`; never copy the folder of a running server.
2. With the new program and your own user: `restore --data ~/cinevia-test --from <folder> --without-configuration`.
3. Give the copy a configuration with `"sidecars": false`, so it writes nothing next to the films.
4. `start --data ~/cinevia-test --source <films> --port 9443 --without-bonjour`.

The copy has the same key and tokens as the real server: stop it after the test and delete it.

## nas-steps | Container Manager, Portainer, Unraid: step by step
? How do I set up Cinevia in Synology Container Manager? | Portainer stack | Unraid template | DSM project
@ docs/installation.md, Dockerfile.dist, compose.example.yml; menu names from the makers, not tested
We have not tested this on these devices; the menu names may differ. There is no ready-made Unraid template and no package in the makers' shops; you use the Compose file from [[install-docker]].

1. **Adapt the Compose file:** replace `/srv/films` on the left with your folder, on a Synology for example `/volume1/films:/films:ro`. For several folders: [[several-folders]].
2. **Paste it:**
   - Synology: Container Manager, "Project", "Create", choose a folder, "Create docker-compose.yml".
   - Portainer: "Stacks", "Add stack", "Web editor".
   - Unraid: with the plugin "Compose Manager"; or "Add Container" with image, `/data`, `/films` and network "host" by hand.
3. **Read permission:** the container runs as user 65532. If the films are not found, give that user or everybody read permission for the folder ([[folder-unreadable]]).
4. Start, then open `https://<NAS address>:8443/web/` and create the first access ([[first-access]]).

Newer versions: fetch the image again and start the project again; the volume at `/data` must remain.
