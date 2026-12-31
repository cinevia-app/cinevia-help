## server-health | Is my server all right?
? Is my server running and is everything all right? | server status | health check | diagnose
@ docs/operations.md, Diagnosis.swift:95-210
- **Browser:** `https://<name>.local:8443/web/`, page "Server".
- **On the machine:** `systemctl status cinevia-server` (should say "active (running)") and `sudo cinevia-server diagnose`, which checks folders, space, backup and network and names the next step for each problem.
- **Assistant** on your server: "Is everything all right with my server?"

"Restricted" (in the API "limited") means it runs but something needs attention: too little space, the newest backup cannot be restored, a restart after a crash, a converter without its tool. A backup that is switched off is not reported here. Unreadable folders: [[folder-unreadable]].

This public help cannot look at your server; you can paste the output of `diagnose` here, I explain it.

**How full is the disk?** On the server: `df -h`. An assistant connected to your server needs `manage` to see the space (`diagnose`); `read` is not enough.

## update-server | Updating the server
? How do I update the server? | new version | upgrade | automatic updates | do I lose profiles or library when updating? | a feature I used is gone after the update | How long do old versions get fixes? | which server version am I running?
@ docs/operations.md:724-893,1063
> {{serverReleases}}
Current version: tool `latest_version`.

- **In the browser** (installed by script or package): "Server", "Check now", then **Install**. The server checks the signature, restarts and goes back by itself to the old version if the new one does not run within 30 seconds. If someone is watching, it waits up to ten minutes and otherwise does not install; only "Install despite stream" interrupts the film.
- **Debian package:** or `sudo apt install ./cinevia_<new version>_arm64.deb`.
- **Docker:** `docker compose pull && docker compose up -d`.
- **Setup helper:** if you start it with `npx`, you need not do anything.

It looks for new versions every night but never installs on its own. **Your data stay:** catalog, progress and paired devices are in the data folder (Docker: the volume at `/data`), not in the program; the new version adapts the database itself at its first start. No backup is made before an update, so make one if yours is not daily ([[backup]]). Going back (script and package): `sudo /usr/local/share/cinevia/tools/update.sh --rollback`; this restores the program, not the database. Update app and server independently; a newer app shows what an older server cannot do.

**Profiles, watchlist, progress, matches and pairings stay.** Is a feature missing afterwards? What changed is in the release notes ({{serverReleases}}); tell us what you miss ([[suggest-idea]]), and go back meanwhile if you need it.

**Old versions:** only the latest release gets corrections. You need not update often, but for a security fix there is no other way.

**Which version is running?** Browser, page "Server"; on the machine `curl -sk https://localhost:8443/api/v2/server`.

## backup | Backing up catalog and settings
? How do I back up catalog and settings? | backup | save my matches and progress | are passwords in the backup? | backup to Dropbox
@ docs/operations.md:207-254, install-server.sh
> {{operationsGuide}}
The backup contains catalog, matches, progress, paired devices, settings and certificate, **not the films**.

**Automatically:** if the installer mounted a disk, it runs daily at 3:30 to `<disk>/.cinevia-backup`, with 7 generations. In every other case it is off: Debian package, Docker, and also the script if the disk was already mounted. Switch it on in the browser under "Settings", with time and folder (another disk than the server's own).

**Once, by hand.** Create the folder first (also needed if the browser reports that it may not write there):
`sudo install -d -m 700 -o cinevia -g cinevia /srv/films/.cinevia-backup`
`sudo -u cinevia cinevia-server backup --data /var/lib/cinevia --configuration /etc/cinevia/configuration.json --after /srv/films/.cinevia-backup --keep 7`

The server test-reads every backup. **Films:** copy them to a second disk yourself, for example `rsync -a /srv/films/ /srv/copy/`.

**Choose a folder on another disk.** Without one the backups lie inside the data folder on the same card and are lost with it. Only the newest seven are kept.

**Keep it private:** the backup contains the server's key and access data. In a cloud such as Dropbox only encrypted, for example with `gpg -c` or in an encrypted archive.

## restore | Restoring a backup
? How do I restore a backup? | restore catalog | Pi broken, how do I get back quickly? | SD card dead
@ docs/operations.md:207-254
**New or broken machine:**
1. Write a new card with the same name as before ([[pi-os]]), connect the disk with films and backup.
2. Download and unpack the archive of the same or a newer version from {{serverReleases}}.
3. In its folder: `sudo ./install-server.sh --restore`. If the backup lies elsewhere: add `--backup /path`.

Catalog, progress, pairings and film folders chosen in the browser are back; the devices stay paired. **Not** restored is `/etc/cinevia/configuration.json`: if you named the film folder at installation or changed the port, first mount the disk at the same place and add `--source /srv/films` and `--port …`. The old file is in the backup folder.

**Only an earlier state on the same machine:**
`sudo systemctl stop cinevia-server`
`sudo -u cinevia cinevia-server restore --data /var/lib/cinevia --from <backup folder> --without-configuration --probe` (only checks)
the same without `--probe`, then `sudo systemctl start cinevia-server`.

**Is there one?** If the installer mounted your disk, it was made daily in the hidden folder `<disk>/.cinevia-backup` (`ls -a`). **None?** Install anew. Matches come back from the `.cinevia.json` files next to the films, if the server was allowed to write them. Progress, watchlist, profiles and settings are lost, and the devices have to be paired again.

## move-machine | Moving to a new machine
? How do I move to a new machine? | migrate the server | from Pi to NAS
@ docs/operations.md:207-254,1363-1392
1. On the old machine make a fresh backup onto the film disk ([[backup]]), then `sudo systemctl disable --now cinevia-server`.
2. Connect the disk to the new machine, unpack the archive of the same or a newer version, `sudo ./install-server.sh --restore`.
3. Give the new machine the same name, then devices find it by themselves and stay paired.
4. If the films are in a different folder now, add it in the browser under "Setup" (or change `sources` in `/etc/cinevia/configuration.json`, if you use that). Keep the `.cinevia.json` files next to the films.

**To Docker** (not tested by us): copy the newest folder `backup-…` to the new machine, `sudo chown -R 65532:65532 <folder>`, then with the container stopped `docker compose run --rm -v <folder>:/restore:ro cinevia restore --data /data --from /restore --without-configuration`, then `docker compose up -d`. Remove the old server only when everything works.

## disk-full | The disk is full
? My disk is full, what do I do? | no space left | move films to a bigger disk | second disk
@ docs/operations.md:1583-1634, docs/server.md:312-318
**Film disk full** - three ways:
1. **Add a second disk:** mount it ([[mount-disk]]) and add it as another folder ([[choose-folders]]).
2. **Move films:** first add the new folder as a source, wait for the scan, then move the films together with their `.cinevia.json` files. Matches and progress stay.
3. **Make room:** large ones: `du -ah /srv/films | sort -rh | head -20`. Delete double versions yourself.

**The server's own drive full (SD card):** then it takes in no new films and makes no backups; watching continues. See what is large with `sudo du -xh / | sort -rh | head -20`; often it is logs or packages (`sudo journalctl --vacuum-size=100M`, `sudo apt clean`).

## logs | Viewing the logs
? How do I see the logs? | journalctl | log file | error messages
@ docs/operations.md
- **Server:** `journalctl -u cinevia-server -n 100` (last 100 lines), `-f` to follow live, `--since "1 hour ago"` for a period.
- **Converter:** `journalctl -u cinevia-converter -n 100`. **Updates:** `journalctl -u cinevia-update`.
- **Docker:** `docker compose logs --tail 100`.
- **Short version with explanation:** `sudo cinevia-server diagnose`.

Put `sudo` in front if you see nothing. Before you show logs to somebody: film titles, folder names and addresses may be in them. `sudo cinevia-server diagnose --report` removes tokens, user names, machine name and addresses, but not titles.

**From server 2.3.0** an assistant with the permission for operation reads the latest lines itself (`read_log`).

## restart-service | Restarting the service
? How do I restart the service? | stop, start server | reboot
@ docs/operations.md
- **Script or package:** `sudo systemctl restart cinevia-server`, converter: `sudo systemctl restart cinevia-converter`. Check: `systemctl status cinevia-server`.
- **Docker:** `docker compose restart`.
- **Whole machine:** `sudo reboot`; Cinevia starts by itself.

A running film pauses briefly and continues. A restart is needed after changes in `/etc/cinevia/configuration.json`, not after changes in the browser.

## server-busy | What the server is doing right now
? What is the server doing right now, why is it so busy? | high CPU load | many disk accesses | jobs
@ docs/server.md, docs/converter.md, protocol/mcp.md
Normal reasons:

1. **Scanning** new films, fetching posters: after copying.
2. **Checking for damage:** every film is read once completely; with many TB that takes days. It pauses while someone is watching. Off: `"integrityCheck": false`.
3. **Converter:** DVDs, Dolby tracks. It uses a lot of processor, but with low priority. Under "Settings" you can limit the conversion of DVDs to the night; automatic Dolby tracks do not start while someone is watching.
4. **Backup:** once a day.

Look: browser "Sources" and "Jobs"; on the machine `top` and `journalctl -u cinevia-server -n 50`. An assistant on your server answers "What is my server doing right now?".

## nightly | What the server does at night
? Every night at three the server gets slow, is it doing something by itself? | nightly jobs | what runs at 3 am
@ docs/operations.md:122,632, Configuration.swift, Backup.swift
Yes, if these are switched on: the **daily backup at 3:30**, usually short; between 1:00 and 6:00 **text from image subtitles**, if a converter is there; the **converter for DVDs** in the night window you set. There is also a nightly look for updates; nothing is installed. The damage check reads whole films and can run at any hour; it pauses while someone is watching.

Which one is it? Look at "Jobs" and "Server" in the browser, or `journalctl -u cinevia-server --since "03:00"`. Change times under "Settings", or the backup with `"backupDaily": "05:00"` in the configuration.

## failed-jobs | Failed jobs
? Which jobs failed and why? | conversion failed | retry job | Did the converter finish everything last night, or did something get stuck? | ffmpeg exited with code 1: Invalid data found when processing input
@ reference-web #/jobs, protocol/mcp.md:83-106
Browser: page **Jobs** shows each with its reason, "Retry" starts it again. Assistant on your server: "Which jobs failed and why?" (server {{awayServer}} or newer for the single reasons).

Frequent reasons:
- **ffmpeg or tesseract missing** on the converter: `sudo apt update && sudo apt install -y ffmpeg tesseract-ocr tesseract-ocr-deu`, then "Retry".
- **Not enough space:** the converter leaves 20 GB free.
- **Film file unreadable or damaged:** check permissions ([[folder-unreadable]]) or read the disc again.
- **Converter not running:** `systemctl status cinevia-converter`.

**"Invalid data found when processing input"** for one file only: this file is damaged or incomplete, or not what its ending says. Play it in VLC to the end; if it stops there too, copy it again or read the disc again. The other films are not affected.

## settings | Which settings exist
? Which settings exist and what do they do? | configuration.json | options | configuration keys
@ Configuration.swift, docs/server.md, protocol/mcp.md:2376
> {{operationsGuide}}
**In the browser under "Settings", effective at once:** backup (time, folder, number), night window, order and limits of the converter, automatic text from image subtitles, automatic Dolby tracks, TMDB key.

**In `/etc/cinevia/configuration.json`** (Docker: create the file, `chmod 644` it and copy it in with `docker compose cp configuration.json cinevia:/data/configuration.json`), restart afterwards; the most important:

- `sources`: film folders; `name`: name in the app; `port`: 8443
- `sidecars`: small files next to films (true); `integrityCheck`: look for damage (true)
- `ingestAllSeconds`: regular scan (600); `lookup`: Wikidata/TMDB (true)
- `awayPort`, `awayMbits`, `awayCheck`: access from outside
- `mcpPairing`: assistant may see pairing requests (false); `pairingOpen`: allow new devices (true)
- `tls`, `certificate`, `key`: own certificate; `updateChannel`: `""` switches the update check off
- `connectionsPerClient` 32, `connectionsTotal` 512, `logLevel` info

An unknown or misspelled key stops the start; `journalctl -u cinevia-server -n 20` names it. All keys: https://github.com/cinevia-app/cinevia/blob/main/docs/server.md

## converter-elsewhere | Converter on another machine
? How do I run the converter on another machine? | faster conversion | second computer | let my fast Mac do the converting
@ docs/operations.md:914-925
Useful if the server is a Pi and you have a faster Linux machine.

1. On the server: `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name converter --permissions read,play,convert`. Note the token.
2. Fingerprint of the server: `curl -sk https://<server>:8443/api/v2/server`, value `key_fingerprint`.
3. On the other machine: `sudo apt update && sudo apt install -y ffmpeg curl`, unpack the archive, then
   `sudo ./install-server.sh --converter --without-server --server https://<server>:8443 --key <fingerprint>`
4. Put the token into `/etc/cinevia/converter.token`, `sudo chmod 600` it, then `sudo systemctl enable --now cinevia-converter`.

Films travel through the network; faster with a cable, or mount the film folder there and add `--source-mount /mnt/films`. Test: "Jobs" in the browser shows who is working.

**On a Mac?** The converter also runs on macOS, but there is no ready-made package and no guide for it; you would build it from source. We recommend a Linux machine.

## disk-sleep | Does the disk sleep?
? Does the hard disk sleep when nobody is watching? | spin down | standby | hdparm | Can the server sleep at night and wake up by itself?
@ Configuration.swift:39, docs/server.md:51
Cinevia does not control this; the disk's own setting or `hdparm` does. But the server looks through the folders every 10 minutes and for a while reads every film once for damage, which can keep a disk awake. We have not measured whether it sleeps in between.

If you want it to sleep, in `/etc/cinevia/configuration.json`: `"ingestAllSeconds": 86400` (once a day; new films on a local disk are still noticed at once), and put the backup on another drive. Then set the time, for example `sudo hdparm -S 241 /dev/sda` (30 minutes; not every USB case obeys). Starting a film then takes a few seconds longer. Constant starting and stopping wears a disk more than running.

**The whole server asleep at night?** Cinevia has no planned sleep and cannot wake the machine; while it sleeps, the app does not find it, and backup and nightly jobs do not run. If your machine can switch off and on by a timer (many NAS, the Pi 5 with its clock), that is possible at your own risk; we have not tested it.

## monitoring | Monitoring the server
? How do I monitor the server (Prometheus, Home Assistant)? | metrics | Grafana | uptime
@ docs/operations.md:429-508
> {{operationsGuide}}
- **Simple check, no token:** `https://<server>:8443/api/v2/health`, answers 200 with `status` "ok" or "limited" and the reasons. Good for Uptime Kuma and similar.
- **Prometheus:** `/api/v2/metrics` with a token that has only the permission `measure`: `sudo -u cinevia cinevia-server token create --data /var/lib/cinevia --name prometheus --permissions measure`. The guide has a finished scrape configuration and alert rules. The certificate is self-signed: copy `/var/lib/cinevia/tls/certificate.pem` to a place Prometheus can read, give it as `ca_file` and use `<name>.local` as the target, not the IP address; or `insecure_skip_verify: true` as in the guide.
- **Home Assistant:** there is no integration of ours. With its REST sensor you can query the health address (`verify_ssl: false`). We have not tested that.
