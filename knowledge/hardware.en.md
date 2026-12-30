## hardware-minimum | What hardware you need
? What hardware do I need? | minimum requirements | What do I need for Cinevia? | shopping list | What do I have to buy when I start from zero?
@ server docs/installation.md, docs/operations.md, setup SKILL
1. **A server:** Raspberry Pi 4 or 5 with a 64-bit system (recommended: 4 GB RAM or more, microSD card from 16 GB), or a machine or NAS with 64-bit Linux or Docker (arm64 or amd64).
2. **A disk** for the films, for example by USB. See [[storage-size]].
3. **A device to watch:** Apple TV, iPhone, iPad or Mac with {{minOS}}. For 4K and Dolby Vision we recommend an Apple TV 4K, 2nd generation or newer.
4. **Home network,** the server best by cable.
5. **Films as files.** For your own discs also a suitable drive on a Mac or Linux computer.

Not needed: a graphics card, a fast processor, a receiver, an account. The tool `recommend_hardware` gives a recommendation for your case.

**From zero, the whole list:** Raspberry Pi 4 or 5 with power supply, microSD card, network cable, USB disk; a computer with a card reader for the setup; Apple TV 4K; the app ({{price}}). Your films: Cinevia brings none, so for discs a drive on a Mac or Linux computer and time to read them. Prices: [[total-cost]]. Setup takes a beginner about an hour ([[install-duration]]).

## raspberry-pi | Which Raspberry Pi
? Which Raspberry Pi should I buy for 4K and how much RAM? | Is a Raspberry Pi 3 enough? | Pi Zero | Pi 4 or Pi 5
@ docs/operations.md, docs/spike-6-pi.md, docs/server.md
**Recommendation: Raspberry Pi 5 with 4 GB.** A Pi 4 with 4 GB is enough too, also for 4K, because the server only delivers the files and never converts while you watch. More RAM brings nothing for watching.

Measured on a Pi 5 (16 GB, USB disks in RAID 1, gigabit cable): 112 MB/s with three streams at once, about 40 MB of RAM for the server. A 4K disc needs up to about 16 MB/s. We have no measurement for the Pi 4.

**Pi 3:** not recommended. The server runs on it with a 64-bit system, but its network (100 Mbit/s, or about 300 on the 3B+) and USB 2 are tight for 4K. For DVDs and single Blu-rays a 3B+ you already have is worth a try; we have not tested it. **Pi Zero 2 and 32-bit systems:** not suitable; the installer refuses 32-bit.

If the Pi is also to convert DVDs or make Dolby tracks, a Pi 5 is clearly better.

## nas | Synology, QNAP, Unraid, TrueNAS, Proxmox
? Does the server run on my Synology or QNAP? | Does it run on Unraid, TrueNAS or Proxmox? | NAS with Docker | Container Manager
@ docs/installation.md, Dockerfile.dist, docs/operations.md
Yes, if the device can run **Docker containers** and has a 64-bit processor (amd64 or arm64). Synology: Container Manager; QNAP: Container Station; Unraid and TrueNAS SCALE: their app or Docker function; Proxmox: a small Debian VM or container with the normal installation. We have **not tested these systems ourselves**; what we test is Debian, Ubuntu, Raspberry Pi OS and Docker on Linux.

Watch out for:
- image `ghcr.io/cinevia-app/cinevia-server:latest`, data volume at `/data`, films read-only at `/films`;
- the container runs as user 65532, which must be allowed to read the films;
- `network_mode: host` instead of `ports`, and in the example file also remove `--without-bonjour`, so the app finds the server by itself; otherwise open port 8443 and type the address in the app;
- with read-only films set `"sidecars": false` ([[settings]]).

If the NAS has no Docker, let the server run on a Raspberry Pi and mount the NAS folder there ([[network-share]]). Tell us with `send_feedback` how it went on your NAS.

**Processor:** many small QNAP and Synology models with ARM are 32-bit and cannot run it. Check: `uname -m` by SSH must show `aarch64` or `x86_64`, or look up the model's data sheet. **Converter on a small processor (Celeron):** not measured; it uses at most half the cores and can run on another computer ([[converter-elsewhere]]). The server alone needs little.

## windows-server | The server on Windows
? Does the server run on Windows? | Windows PC as a server | WSL
@ install.sh:107, docs/installation.md
There is no Windows version of the server. The way that could work is Docker Desktop on Windows; we have not tested it, the app will not find the server by itself there (type the address `https://<PC address>:8443`), and the PC has to be on whenever you watch. We recommend a Raspberry Pi or small Linux machine that reads the films from a shared Windows folder ([[network-share]]).

## mac-server | The server on a Mac
? Does the server run on a Mac? | Mac mini as a server | macOS server
@ install.sh:107, docs/operations.md
There is no ready-made package for the Mac: the installer is for Linux. Two ways for experienced users: Docker Desktop (the app then does not find the server by itself, type the address), or building the server from source with Swift; we develop on the Mac, but do not offer it as a finished product. Easier is a Raspberry Pi.

If you only want to watch on this Mac, you need no server for single files: the app opens films directly (File, "Open File…"). A Mac can also do the work of the converter.

## storage-size | How much storage you need
? How much storage do I need for 200 Blu-rays? | How big is a film? | disk size | TB
@ cinevia-sichern docs/checking.md
Per disc: **DVD 4-8 GB, Blu-ray 25-50 GB, 4K UHD 50-100 GB, HD DVD 15-30 GB.**

- 200 Blu-rays: 5 to 10 TB, so plan a disk with 12 TB.
- 200 DVDs: 0.8 to 1.6 TB.
- 100 4K UHDs: 5 to 10 TB.

While reading a disc you need about twice its size temporarily on the computer. The server itself needs little: at least 200 MB to install, and more than 1 GB must stay free on its own drive. Plan a second disk for a copy of the films.

## which-disk | Disk, file system, RAID
? Which hard disk or RAID makes sense? | Can I use a USB disk on the Pi, which file system? | NTFS, exFAT, ext4 | SSD or HDD
@ install-server.sh, docs/spike-6-pi.md
**An ordinary USB 3 hard disk is enough.** One stream needs at most about 16 MB/s, a hard disk delivers around 100. An SSD brings nothing for watching. Large 3.5" disks need their own power supply; do not feed them from the Pi.

**File system:** ext4 if the disk stays on the server. exFAT or NTFS work as well and are practical if you also plug the disk into a PC or Mac. The installer finds connected disks with ext4, btrfs, xfs, exFAT, FAT and NTFS and mounts them permanently; it formats nothing.

**RAID** is not necessary. RAID 1 keeps things running if a disk fails, but is **no backup**: a second disk with a copy, kept elsewhere, protects better. Cinevia does not set up a RAID.

## network-share | Films on a NAS or network share
? Can the films be on a NAS (SMB, NFS)? | network drive | mount a share | fstab
@ docs/server.md:51, docs/operations.md
Yes. Mount the share on the server machine, then choose the folder like any other. In `/etc/fstab`, one line each:

- **NFS:** `nas.local:/volume1/films /srv/films nfs ro,_netdev,nofail,x-systemd.automount 0 0` (needs `sudo apt install nfs-common`)
- **SMB:** `//nas.local/films /srv/films cifs credentials=/etc/cinevia-smb,uid=cinevia,gid=cinevia,ro,_netdev,nofail 0 0` (needs `cifs-utils`; the file `/etc/cinevia-smb` contains `username=` and `password=`, set `chmod 600`)

Then `sudo mkdir -p /srv/films && sudo systemctl daemon-reload && sudo mount /srv/films`. Without `ro` the server can write its small companion files next to the films, which keeps matches and progress when files move.

On network shares the server notices new films not immediately but at its regular scan, every 10 minutes. The film travels through the network twice, so use a cable.

## wifi-or-cable | Wi-Fi or cable
? Is Wi-Fi enough for 4K or do I need a cable? | network speed | bandwidth at home
@ docs/remote-access.md, docs/server.md:1569
**Server: always by cable** if possible. **Apple TV:** cable is best; good Wi-Fi 5 or 6 near the router is usually enough.

What a film needs: DVD up to 10 Mbit/s, Blu-ray usually 20-35 and at most about 50, 4K discs often more than 60 with peaks above 100. The Wi-Fi has to deliver this steadily, not just briefly. If a film stops to load, try a cable first.

## power-consumption | Power consumption
? How much electricity does it use? | power consumption | cost of electricity
@ Raspberry Pi power supply ratings; not measured by us
We have not measured it. Upper limits: the official power supply for the Raspberry Pi 4 has 15 watts, the one for the Pi 5 27 watts; in normal operation a Pi needs only a few watts. A 3.5" hard disk adds roughly 5 to 10 watts while it turns.

As a calculation: 10 watts around the clock are about 88 kWh a year, at €0.35 per kWh around €31. Measure your own setup with a plug-in meter if you need it exactly.

## which-apple-tv | Which Apple TV and which system versions
? Which Apple TV do I need? | Which iOS, tvOS and macOS version do I need? | Apple TV HD | system requirements app
@ App Store 2026-12-29, project.yml, app README.md
> {{appStore}}
**System:** {{minOS}}. {{macNote}}

**Apple TV:** we recommend an **Apple TV 4K, 2nd generation (2021) or newer**, above all for 4K with Dolby Vision. The first Apple TV 4K (2017) plays 4K HEVC too, we have measured that. The Apple TV HD runs tvOS 18 as well, but outputs at most 1080p and is not tested by us with Cinevia.

An Apple TV is not required: iPhone, iPad and Mac play as well.

## receiver | Receiver and soundbar
? Do I need an AV receiver? | soundbar | home cinema system
@ app AudioFormat.swift, AppFacade.swift
No. The app hands its sound to the Apple TV, which passes it on to the TV, a soundbar or HomePods; we have not tested particular models such as Sonos Beam or HomePods. Is only some films' sound missing there, it is the format of the track: [[no-sound]]. With a receiver on the Apple TV you get surround sound from Dolby Digital and Dolby Digital Plus. What happens with DTS, TrueHD and Atmos is in [[sound-formats]].

## headphones | AirPods and headphones
? Can two pairs of AirPods be used on the Apple TV? | Bluetooth headphones | watch quietly at night | audio sharing
@ PlaybackEngine.swift:939, docs/device-test.md:973
Cinevia hands its sound to the Apple system, and that sends it to the connected headphones. Connect them in the Apple TV's Control Center or under Settings, Remotes and Devices, Bluetooth. For two pairs Apple offers "Share Audio" in the same place. **We have not tested AirPods or Share Audio with Cinevia yet;** if picture and sound are not in step, see [[audio-sync]] and tell us.

## total-cost | What a complete setup costs
? What does a complete setup cost roughly? | budget | total price hardware
@ calculation from the parts list
We give no fixed total, because prices for boards and disks change a lot. Add up:

1. Raspberry Pi 5 with 4 GB, power supply, case, microSD card (nothing, if you have a NAS with Docker or an old 64-bit PC);
2. a USB hard disk in the size you need ([[storage-size]]), best a second one as a copy;
3. the app: {{price}} once;
4. for your own discs, if you have no drive: a DVD or Blu-ray drive; for 4K UHD a suitable model ([[uhd]]); for Blu-ray possibly a MakeMKV licence;
5. an Apple TV, if you have none and want to watch on a TV.

The disk is usually the largest item. Server software: free. Look up current prices for these parts in a shop of your choice.

## old-computer | An old laptop or PC as the server
? Can I use my old laptop instead of a Raspberry Pi? | do I need a Raspberry Pi | mini PC, NUC | Celeron
@ install.sh:78-81, docs/operations.md:361-366, converter.service
A Raspberry Pi is not required. An old laptop, PC, mini PC or NUC works if it has a **64-bit processor and runs Linux**: Debian 12 or Ubuntu 22.04 or newer. Windows or macOS on it has to give way to Linux, or stays with the drawbacks in [[windows-server]] and [[mac-server]].

- **Power:** almost any is enough, the server only hands out files; it needs less than 100 MB of memory.
- **Converting DVDs** takes processor time. The converter runs with low priority and leaves room for the server; we have not measured how long it takes on a Celeron. It can also run on another machine ([[converter-elsewhere]]).
- **Laptop:** it must not sleep when the lid is closed: in `/etc/systemd/logind.conf` set `HandleLidSwitch=ignore`, then restart. Use a network cable.
- It has to be on whenever you watch; a Pi needs less electricity ([[power-consumption]]).

## side-by-side | Next to Plex, Jellyfin, Pi-hole or Home Assistant
? Can Cinevia run on the same machine as Plex, Jellyfin or Emby? | same box, ports | Pi-hole and Home Assistant on the same Pi
@ Configuration.swift (port 8443); standard ports of the other programs
Yes. Cinevia uses port **8443** (TCP) and Bonjour (UDP 5353) to be found, and 48443 only if you switch on access from the internet ([[ports]]). These usually do not collide:

- Plex 32400, Jellyfin and Emby 8096 and 8920, Pi-hole 53 and 80 or 443, Home Assistant 8123.
- UniFi uses 8443 as well: give Cinevia another port ([[change-port]]).

Check before installing: `sudo ss -ltnp | grep 8443` prints nothing if the port is free.

**Same film folder:** all of them may read it at once. Cinevia puts a small file `<film>.cinevia.json` next to each film; the others ignore it. If you do not want that, set `"sidecars": false` ([[settings]]).

**Memory:** the server itself needs less than 100 MB. Converting DVDs uses about half the processor cores at low priority and up to about 1 GB of memory per job; on a small Pi with other services, limit it to the night ([[converter]]). We have not tested these combinations ourselves.

## memory-sd-card | Memory, SD card, database
? Is 2 GB of memory enough? | SD card or SSD for the database | where is the database | wear of the SD card | NVMe or SSD for the Pi, is it worth it? | size of posters and database
@ docs/operations.md:28,361-366,510-564
**Memory:** the server uses 13 MB after starting and stayed under 40 MB with three films at once. So a Pi 4 with 2 GB is enough for watching. We recommend 4 GB if DVDs are converted on it (up to about 1 GB per job) or if several people watch in the browser (about 100 MB each).

**Database:** `/var/lib/cinevia/catalog.sqlite`, with Docker in the volume at `/data`. **The SD card is enough;** an SSD is not needed. Idle, nothing is written, while watching about 0.6 MB per hour. The films themselves belong on a disk, not on the card.

An SD card can still die one day: switch on the daily backup to the film disk ([[backup]]); then a new card is set up quickly ([[restore]]).

**How large does the catalog get?** About 5 KB per film for the database and 30 KB for the stored answers, plus one or two pictures. For 2000 films that is about 70 MB and the posters, whose size we have not measured; a 32 GB card is ample. Generated subtitle texts take at most 512 MB.

